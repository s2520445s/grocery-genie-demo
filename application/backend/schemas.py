from pydantic import BaseModel, constr
from typing import List, Optional
from datetime import datetime, date
from typing import Optional, List, Union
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

class ListItemCreate(BaseModel):
    item_name: str
    quantity: Union[int, str]
    priority: str 
    category: Optional[str] = None

class ListCreate(BaseModel):
    list_name: str
    category: Optional[str] = None
    user_id: int
    shared: Optional[bool] = False
    notification_radius: Optional[int]
    notifications_per_day: int  
    expiry_date: Optional[datetime]
    items: List[ListItemCreate]

class ListItemResponse(BaseModel):
    item_id: int
    item_name: str
    quantity: int
    priority: str
    category: Optional[str] = None

    class Config:
        from_attributes = True


class ListResponse(BaseModel):
    list_id: int
    list_name: str
    category: Optional[str]
    shared: Optional[bool]
    created_at: datetime
    notification_radius: Optional[int]
    notifications_per_day: Optional[int]
    expiry_date: Optional[datetime]
    items: List[ListItemResponse]

    class Config:
        from_attributes = True



#new 

class ActivityCreate(BaseModel):
    user_id: int
    action: str
    details: str
    date: date

class ActivityResponse(ActivityCreate):
    id: int

    class Config:
        orm_mode = True

class AddressCreate(BaseModel):
    street: str
    city: str
    state: str
    zip_code: str

    class Config:
        orm_mode = True