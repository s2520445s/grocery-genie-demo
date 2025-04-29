from pydantic import BaseModel
from datetime import datetime, timedelta
import jwt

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
    category: str

class ListResponse(BaseModel):
    list_id: int
    list_name: str
    category: str
    created_at: str
