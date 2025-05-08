import os
from datetime import date, datetime, timedelta
import jwt
import asyncio

from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException, APIRouter, status, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from passlib.context import CryptContext
import openai

from routes.lists import router as list_router
from routes.share import share_router
from typing import List
from models import User, List as ListModel, ListItem, Address, ActivityLog
from schemas import (
    SignInResponse, UserCreate, UserResponse, UserSignIn,
    ListCreate, ListResponse, AddressCreate, AddressResponse, PromptRequest
)
from activity_log import activity_log_router
from dependencies import get_db
from services.geocode_services.geocode import geocode_address
from services.navBarStoreSearch import router as store_search_router
from services.geocode_services.postStores import router as postStores 
from services.locations import router as location_router
from services.addresses import router as address_router
from mockServices.navBarStoreSearch import router as nav_bar_router
from database import Base, SessionLocal
from geofence import router as geofence_router
from services.fetch_stores import router as get_stores

app = FastAPI()

app.include_router(postStores)
app.include_router(store_search_router)
app.include_router(address_router)
app.include_router(nav_bar_router)
app.include_router(share_router)
app.include_router(list_router)
app.include_router(list_router, prefix="/api")
app.include_router(geofence_router)
app.include_router(activity_log_router, prefix="/api")
app.include_router(get_stores)


#frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

load_dotenv()
SECRET_KEY = os.getenv("SECRET_KEY")
if not isinstance(SECRET_KEY, str) or not SECRET_KEY:
    raise ValueError("SECRET_KEY must be a string")
ALGORITHM = "HS256"

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# access token creator
def create_access_token(data: dict, expires_delta: timedelta = timedelta(hours=1)):
    to_encode = data.copy()
    expire = datetime.utcnow() + expires_delta
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# auth: current user from token
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid token payload")
        user = db.query(User).filter(User.email == email).first()
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Token verification failed")

# Signup route
@app.post("/api/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = pwd_context.hash(user.password)
    username = f"{user.firstName} {user.lastName}"

    new_user = User(
        username=username,
        email=user.email,
        password_hash=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created successfully", "user_id": new_user.user_id}

# Signin route
@app.post("/api/signin")
def signin(user: UserSignIn, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()

    if not db_user or not pwd_context.verify(user.password, db_user.password_hash):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    access_token = create_access_token(data={"sub": db_user.email})

    user_response = UserResponse(
        userid=db_user.user_id,
        username=db_user.username,
        email=db_user.email,
        account_creation_date=db_user.account_creation_date
    )

    return SignInResponse(token=access_token, user=user_response)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/api/address")
def create_address(address_data: AddressCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    print("This is the second app.post")
    new_address = Address(
        street=address_data.street,
        city=address_data.city,
        state=address_data.state,
        zip_code=address_data.zip_code,
        user_id=current_user.user_id  
    )
    db.add(new_address)
    db.commit()
    db.refresh(new_address)
    return {"message": "Address added", "address_id": new_address.address_id}

@app.get("/api/address/{user_id}", response_model=List[AddressResponse])
def get_addresses(user_id: int, db: Session = Depends(get_db)):
    addresses = db.query(Address).filter(Address.user_id == user_id).all()
    if not addresses:
        raise HTTPException(status_code=404, detail="No addresses found for this user")
    return addresses

@app.post("/api/lists", response_model=ListResponse)
def create_list(list_data: ListCreate, db: Session = Depends(get_db)):
    new_list = ListModel(
        list_name=list_data.list_name,
        category=list_data.category,
        user_id=list_data.user_id,
        shared=list_data.shared,
        notification_radius=list_data.notification_radius,
        notifications_per_day=list_data.notifications_per_day,
        expiry_date=list_data.expiry_date
    )
    db.add(new_list)
    db.commit()
    db.refresh(new_list)

    for item in list_data.items:
        db_item = ListItem(
            list_id=new_list.list_id,
            item_name=item.item_name,
            quantity=item.quantity,
            priority=item.priority,
            category=item.category
        )
        db.add(db_item)

    db.commit()
    log_user_action(db, user_id=list_data.user_id, action="Created List", details=f'"{list_data.list_name}"')
    return new_list


@app.get("/api/lists/user/{user_id}", response_model=list[ListResponse])
def get_user_lists(user_id: int, db: Session = Depends(get_db)):
    return db.query(ListModel).filter(ListModel.user_id == user_id).all()



# new
@app.delete("/api/lists/{list_id}")
def delete_list(list_id: int, db: Session = Depends(get_db)):
    db_list = db.query(ListModel).filter(ListModel.list_id == list_id).first()
    if not db_list:
        raise HTTPException(status_code=404, detail="List not found")
    
    user_id = db_list.user_id
    list_name = db_list.list_name
    db.delete(db_list)
    db.commit()

    log_user_action(db, user_id=user_id, action="Deleted List", details=f'"{list_name}"')
    return {"message": "List deleted"}

def log_user_action(db: Session, user_id: int, action: str, details: str):
    log = ActivityLog(
        user_id=user_id,
        action=action,
        details=details,
        date=date.today()
    )
    db.add(log)
    db.commit()



openAiApiKey = os.getenv("OPEN_AI_API_KEY")
if not openAiApiKey:
    raise ValueError("OpenAI API key is missing or invalid.")

@app.post("/api/generate-ai-list")
async def ai_chat_from_gpt(request: PromptRequest):
    system_prompt = (
        "You are a baking assistant. Always return a list of ingredients or steps based on the user's prompt.\n"
        "- Only respond with bullet points using hyphens (-).\n"
        "- Use whole numbers (integers) for all quantities (e.g., 1, 2, 3).\n"
        "- Do NOT include units like 1.5, ¾, or 2.25 — always round to nearest integer.\n"
        "- Do NOT explain anything — just return the list."
    )

    wrapped_user_prompt = f'The user said: "{request.prompt}".\nRespond with a list only.'

    client = openai.OpenAI(api_key=openAiApiKey)
    
    try:
        response = client.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": wrapped_user_prompt}
            ],
            max_tokens=300,
            temperature=0.3,
        )
        
        # Extract the content from the response
        ai_response = response.choices[0].message.content
        
        # Return a proper JSON response
        print("Ai_response: " + ai_response)
        return ai_response
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))