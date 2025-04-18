import httpx
import os
from dotenv import load_dotenv
from models import Address, Location
from fastapi import HTTPException
from sqlalchemy.orm import Session

load_dotenv()
OPENCAGE_KEY = os.getenv("OPENCAGE_KEY")

async def geocode_address(address: str):
    url = "https://api.opencagedata.com/geocode/v1/json"
    params = {
        "q": address,
        "key": OPENCAGE_KEY,
        "limit": 1
    }
    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)
        data = response.json()

        if data["results"]:
            coords = data["results"][0]["geometry"]
            return coords["lat"], coords["lng"]
        return None, None


async def create_location_from_address(db: Session, address: Address):
    full_address = f"{address.street}, {address.city}, {address.state}, {address.zip_code}"
    lat, lng = await geocode_address(full_address)
    
    if lat is None or lng is None:
        raise HTTPException(status_code=400, detail="Could not geocode address")

    location = Location(
        latitude=lat,
        longitude=lng,
        address_id=address.address_id
    )
    db.add(location)
    db.commit()
    db.refresh(location)
    return location