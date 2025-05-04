import os
from datetime import datetime, timedelta
import jwt
import asyncio

from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException, APIRouter
from fastapi.middleware.cors import CORSMiddleware
#from routes.lists import router as list_router
from routes.share import share_router
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from models import ActivityLog
from schemas import ActivityCreate

from models import User, List, ListItem, Address  
from dependencies import get_db
from database import SessionLocal
from schemas import (
    SignInResponse, UserCreate, UserResponse, UserSignIn,
    ListCreate, ListResponse, AddressCreate
)


from services.geocode import geocode_address
from services.navBarStoreSearch import router as store_search_router
from services.yelp import router as yelp_router
from services.locations import router as location_router
from services.addresses import router as address_router
from mockServices.navBarStoreSearch import router as nav_bar_router

app = FastAPI()

# API endpoints includes
#app.include_router(location_router)
#app.include_router(yelp_router)

app.include_router(store_search_router)
app.include_router(address_router)
app.include_router(nav_bar_router)
#app.include_router(list_router)
#app.include_router(list_router, prefix="/api/lists") 
app.include_router(share_router)

# TODO change 'allow_origins=*' to the port where our frontend is being hosted 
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

def create_access_token(data: dict, expires_delta: timedelta = timedelta(hours=1)):
    to_encode = data.copy()
    expire = datetime.utcnow() + expires_delta
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

@app.post("/api/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = pwd_context.hash(user.password)
    username = f"{user.firstName} {user.lastName}"

    # Create the user
    new_user = User(
        username=username,
        email=user.email,
        password_hash=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)


    # new_location.user_id = new_user.user_id
    # db.commit()

    return {"message": "User created successfully", "user_id": new_user.user_id}


@app.post("/api/signin")
def signin(user: UserSignIn, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()


    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    if not pwd_context.verify(user.password, db_user.password_hash):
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


@app.post("/api/lists", response_model=ListResponse)
def create_list(list_data: ListCreate, db: Session = Depends(get_db)):
    new_list = List(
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
    return new_list


@app.get("/api/lists/user/{user_id}", response_model=list[ListResponse])
def get_user_lists(user_id: int, db: Session = Depends(get_db)):
    return db.query(List).filter(List.user_id == user_id).all()



# new
@app.delete("/api/lists/{list_id}")
def delete_list(list_id: int, db: Session = Depends(get_db)):
    db_list = db.query(List).filter(List.list_id == list_id).first()
    if not db_list:
        raise HTTPException(status_code=404, detail="List not found")
    db.delete(db_list)
    db.commit()
    return {"message": "List deleted"}

from fastapi import status

@app.post("/api/address", status_code=status.HTTP_201_CREATED)
def post_address(address: AddressCreate, db: Session = Depends(get_db)):
    try:
        new_address = Address(**address.dict())
        db.add(new_address)
        db.commit()
        db.refresh(new_address)
        return {
            "message": "Address saved successfully",
            "id": new_address.address_id
        }
    except ValueError as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(e)
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )


