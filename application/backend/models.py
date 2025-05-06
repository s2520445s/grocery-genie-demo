from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey, Boolean, Text, Date
from database import Base
from datetime import datetime, timedelta
from sqlalchemy.orm import relationship


class Location(Base):
    __tablename__ = "locations"

    location_id = Column(Integer, primary_key=True)
    latitude = Column(Float)
    longitude = Column(Float)
    address_id = Column(Integer, ForeignKey("address.address_id"))  # Foreign key to address
    user_id = Column(Integer, ForeignKey("users.user_id"))
    address = relationship("Address", back_populates="locations")

    user = relationship("User", foreign_keys=[user_id])

class Store(Base):
    __tablename__ = "stores"

    stores_id = Column(Integer, primary_key=True, index=True)
    store_name = Column(String)
    location = Column(String)
    store_type = Column(String)
    yelp_rating = Column(Float)
    internal_rating = Column(Float)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    location_id = Column(Integer, ForeignKey("locations.location_id"))


class Address(Base):
    __tablename__ = "address"

    address_id = Column(Integer, primary_key=True)
    street = Column(String)
    city = Column(String)
    state = Column(String)
    zip_code = Column(String)

    locations = relationship("Location", back_populates="address")

    user_id = Column(Integer, ForeignKey("users.user_id"))
    user = relationship("User", back_populates="addresses", foreign_keys=[user_id])


class User(Base):
     __tablename__ = "users"
 
     user_id = Column(Integer, primary_key=True, index=True)
     username = Column(String, index=True)
     email = Column(String, unique=True, index=True)
     password_hash = Column(String)
     account_creation_date = Column(DateTime, default=datetime.utcnow)
     location = Column(Integer)

     activity_logs = relationship("ActivityLog", back_populates="user")
     addresses = relationship("Address", back_populates="user")

class List(Base):
    __tablename__ = "lists"

    list_id = Column(Integer, primary_key=True, index=True)
    list_name = Column(String)
    category = Column(String)
    shared = Column(Boolean, default=False)
    completed = Column(Boolean, default=False)
    notification_radius = Column(Float)
    notifications_per_day = Column(Integer)
    expiry_date = Column(Date)
    created_at = Column(DateTime, default=datetime.utcnow)

    user_id = Column(Integer, ForeignKey("users.user_id"))  # recipient
    creator_user_id = Column(Integer, ForeignKey("users.user_id"), nullable=True)  # original creator

    user = relationship("User", foreign_keys=[user_id])
    creator = relationship("User", foreign_keys=[creator_user_id])
    items = relationship("ListItem", back_populates="list", cascade="all, delete-orphan")


class ListItem(Base):
    __tablename__ = "items"

    item_id = Column(Integer, primary_key=True, index=True)
    item_name = Column(String(100))
    quantity = Column(Integer)
    priority = Column(String(20))
    category = Column(String(50))
    list_id = Column(Integer, ForeignKey("lists.list_id"))

    list = relationship("List", back_populates="items")


class ActivityLog(Base):
    __tablename__ = "activity_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    action = Column(String, nullable=False)
    details = Column(String, nullable=False)
    date = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="activity_logs")
