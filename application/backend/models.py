from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey, Boolean, Date
from database import Base
from datetime import datetime, UTC
from sqlalchemy.orm import relationship


class Location(Base):
    __tablename__ = "location"

    location_id = Column(Integer, primary_key=True)
    latitude = Column(Float)
    longitude = Column(Float)
    address_id = Column(Integer, ForeignKey("address.address_id"))
    user_id = Column(Integer, ForeignKey("users.user_id"))
    address = relationship("Address", back_populates="location")

    user = relationship("User", foreign_keys=[user_id])

class Store(Base):
    __tablename__ = "stores"

    store_id = Column(Integer, primary_key=True, index=True)
    store_name = Column(String, nullable=False)
    yelp_rating = Column(Float, nullable=True)
    internal_rating = Column(Float, nullable=True)
    geofence_radius_km = Column(Float, nullable=True)

    user_id = Column(Integer, ForeignKey("users.user_id"), nullable=False)
    location_id = Column(Integer, ForeignKey("location.location_id"), nullable=False, unique=True)
    address_id_fk = Column(Integer, ForeignKey("address.address_id"), nullable=False)



class Address(Base):
    __tablename__ = "address"

    address_id = Column(Integer, primary_key=True)
    street = Column(String)
    city = Column(String)
    state = Column(String)
    zip_code = Column(String)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    
    user = relationship("User", back_populates="address")
    location = relationship("Location", back_populates="address", uselist=False)


class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    username = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    account_creation_date = Column(DateTime, default=lambda: datetime.now(UTC))
    location = Column(Integer)
    address = relationship("Address", back_populates="user")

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
    created_at = Column(DateTime, default=lambda: datetime.now(UTC))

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
    date = Column(DateTime, default=lambda: datetime.now(UTC), nullable=False)

    user = relationship("User", back_populates="activity_logs")
