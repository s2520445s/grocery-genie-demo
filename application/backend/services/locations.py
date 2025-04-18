from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from models import Location, Address
from dependencies import get_db
from services.geocode import geocode_address  
from services.fetch_stores import fetch_and_save_stores
import asyncio

router = APIRouter(tags=["Locations"])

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
