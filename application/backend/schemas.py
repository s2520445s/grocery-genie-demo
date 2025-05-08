from pydantic import BaseModel, constr
from typing import List, Optional
from pydantic import BaseModel
from typing import List, Optional, Union
from datetime import datetime, date
from enum import Enum

# User-related schemas
class UserCreate(BaseModel):
    firstName: str
    lastName: str
    email: str
    password: str

class StoreCreate(BaseModel):
    store_name: str
    yelp_rating: Optional[float] = None
    internal_rating: Optional[float] = None
    geofence_radius_km: Optional[float] = None
    user_id: int
    location_id: int
    address_id_fk: int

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

class AddressCreate(BaseModel):
    street: str
    city: str
    state: str
    zip_code: str
    user_id: int

    class Config:
        orm_mode = True
        from_attributes = True

class AddressResponse(BaseModel):
    address_id: int
    street: str
    city: str
    state: str
    zip_code: str

    class Config:
        from_attributes = True

# List and item schemas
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
    notification_radius: Optional[int] = None
    notifications_per_day: int = None
    expiry_date: Optional[datetime] = None
    items: List[ListItemCreate]

class PriorityEnum(str, Enum):
    low = 'low'
    medium = 'medium'
    high = 'high'

class ListItemResponse(BaseModel):
    item_id: int
    item_name: str
    quantity: int
    priority: PriorityEnum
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
    creator_user_id: Optional[int] = None
    completed: Optional[bool] = False

    class Config:
        from_attributes = True
        
class ListUpdate(BaseModel):
    list_name: str
    category: Optional[str] = None
    notification_radius: Optional[int] = None
    notifications_per_day: int
    expiry_date: Optional[datetime] = None
    items: List[ListItemCreate]

# Activity log
class ActivityLogCreate(BaseModel):
    user_id: int
    action: str
    details: str
    date: date

class ActivityLogResponse(BaseModel):
    id: int
    user_id: int
    action: str
    details: str
    date: datetime

    class Config:
        from_attributes = True

class AddressCreate(BaseModel):
    street: str
    city: str
    state: str
    zip_code: str
    user_id: int

    class Config:
        orm_mode = True
        from_attributes = True

# Token data (for OAuth2)
class TokenData(BaseModel):
    sub: Optional[str] = None

class RenameListRequest(BaseModel):
    new_name: str


class PromptRequest(BaseModel):
    prompt: str


class StoreOut(BaseModel):
    store_id: int
    store_name: str
    yelp_rating: float
    user_id: int
    location_id: int
    internal_rating: float

    class Config:
        orm_mode = True

class AddressOut(BaseModel):
    address_id: int
    street: str
    city: str
    state: str
    zip_code: str
    user_id: int

    class Config:
        orm_mode = True
