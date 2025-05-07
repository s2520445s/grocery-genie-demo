from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from models import Location, Address
from dependencies import get_db
from services.geocode_services.geocode import geocode_address  
#from services.fetch_stores import fetch_and_save_stores
import asyncio

router = APIRouter(tags=["Locations"])

from models import Store
from sqlalchemy import and_
import math

# Helper: Haversine formula for radius filtering (in SQL, but here for fallback)
def haversine(lat1, lon1, lat2, lon2):
    R = 6371  # Earth radius in km
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi/2)**2 + math.cos(phi1)*math.cos(phi2)*math.sin(dlambda/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

# 1. Fetch all stores with coordinates
@router.get("/all-stores-with-coords")
def all_stores_with_coords(db: Session = Depends(get_db)):
    stores = db.query(Store, Location).join(Location, Store.location_id == Location.location_id).all()
    return [
        {
            "store_id": s.Store.stores_id,
            "store_name": s.Store.store_name,
            "address": s.Store.location,
            "latitude": s.Location.latitude,
            "longitude": s.Location.longitude
        } for s in stores if s.Location.latitude and s.Location.longitude
    ]

# 2. Batch geocode all addresses missing coordinates
@router.post("/batch-geocode-missing")
async def batch_geocode_missing(db: Session = Depends(get_db)):
    from services.geocode import geocode_address
    from models import Address, Location
    updated = 0
    addresses = db.query(Address).all()
    for addr in addresses:
        loc = db.query(Location).filter(Location.address_id == addr.address_id).first()
        if not loc or not loc.latitude or not loc.longitude:
            full_addr = f"{addr.street}, {addr.city}, {addr.state}, {addr.zip_code}"
            lat, lng = await geocode_address(full_addr)
            if lat and lng:
                if not loc:
                    loc = Location(latitude=lat, longitude=lng, address_id=addr.address_id)
                    db.add(loc)
                else:
                    loc.latitude = lat
                    loc.longitude = lng
                updated += 1
    db.commit()
    return {"updated": updated}

# 3. Geofencing: stores within radius (km)
@router.get("/stores-in-radius")
def stores_in_radius(lat: float, lon: float, radius_km: float = 5, db: Session = Depends(get_db)):
    stores = db.query(Store, Location).join(Location, Store.location_id == Location.location_id).all()
    result = []
    for s in stores:
        if s.Location.latitude and s.Location.longitude:
            dist = haversine(lat, lon, s.Location.latitude, s.Location.longitude)
            if dist <= radius_km:
                result.append({
                    "store_id": s.Store.stores_id,
                    "store_name": s.Store.store_name,
                    "address": s.Store.location,
                    "latitude": s.Location.latitude,
                    "longitude": s.Location.longitude,
                    "distance_km": dist
                })
    return sorted(result, key=lambda x: x["distance_km"])

# will need to be called when a user enters a new address 
@router.post("/add-location")
async def add_location(user_id: int, address_id: int, db: Session = Depends(get_db)):
    address = db.query(Address).filter(Address.address_id == address_id).first()
    if not address:
        raise HTTPException(status_code=404, detail="Address not found")

    full_address = f"{address.street}, {address.city}, {address.state}, {address.zip_code}"
    lat, lng = await geocode_address(full_address)
    if not lat or not lng:
        raise HTTPException(status_code=400, detail="Geocoding failed")

    location = Location(latitude=lat, longitude=lng, address_id=address_id, user_id=user_id)
    db.add(location)
    db.commit()
    db.refresh(location)

    # Call store fetcher in background
    asyncio.create_task(fetch_and_save_stores(lat, lng, location.location_id, user_id, db))

    return {"location_id": location.location_id, "status": "Location added and store fetch started"}
