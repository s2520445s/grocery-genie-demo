#dont use
from pydantic import BaseModel, constr
from datetime import datetime

class UserCreate(BaseModel):
    firstName: str
    lastName: str
    email: str
    password: str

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

class AddressCreate(BaseModel):
    street: constr(strip_whitespace=True, min_length=3)
    city: constr(strip_whitespace=True, min_length=2)
    state: constr(strip_whitespace=True, min_length=2)
    zip_code: constr(regex=r'^\d{5}$')