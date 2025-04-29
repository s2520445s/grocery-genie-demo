from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey
from datetime import datetime, timedelta
from database import Base
from sqlalchemy.orm import relationship
import jwt


class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    username = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    account_creation_date = Column(DateTime, default=datetime.utcnow)
    location = Column(Integer)


class Location(Base):
    __tablename__ = "locations"

    location_id = Column(Integer, primary_key=True)
    latitude = Column(Float)
    longitude = Column(Float)
    address_id = Column(Integer, ForeignKey("Address.address_id"))
    user_id = Column(Integer, ForeignKey("users.user_id"))
    address = relationship("Address", back_populates="locations")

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
    location_id = Column(Integer, ForeignKey("locations.location_id"))
    locations = relationship("Location", back_populates="address")

    class List(Base):
    __tablename__ = "lists"

    list_id = Column(Integer, primary_key=True, index=True)
    list_name = Column(String(100), nullable=False)
    category = Column(String(50))
    creator_user_id = Column(Integer, ForeignKey("users.user_id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)
    user = relationship("User", backref="lists")
