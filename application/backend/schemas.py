from pydantic import BaseModel
from datetime import datetime, timedelta
import jwt
from typing import Optional

class UserCreate(BaseModel):
    firstName: str
    lastName: str
    email: str
    password: str

class UserAddressAdd(BaseModel):
    street: str
    city: str
    state: str
    zip_code: str

class UserSignIn(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    userid: int
    username: str
    email: str
    account_creation_date: datetime
    
    class Config:
        from_attributes = True

class SignInResponse(BaseModel):
    token: str
    user: UserResponse

class LocationResponse(BaseModel):
    location_id: int
    address: str
    latitude: float
    longitude: float

    class Config:
        orm_mode = True


class ListCreate(BaseModel):
    list_name: str
    user_id: int
    category: Optional[str] = None


class ListResponse(BaseModel):
    list_id: int
    list_name: str
    category: Optional[str] = None  
    created_at: datetime            

    class Config:
        from_attributes = True

class ShareRequest(BaseModel):
    list_id: int
    recipient_email: str