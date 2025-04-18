from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from models import User, Location, Store
from database import SessionLocal
import httpx
import os
from dependencies import get_db


router = APIRouter(tags=["Yelp"])

YELP_KEY = os.getenv("YELP_KEY")
YELP_API_URL = "https://api.yelp.com/v3/businesses/search"

@router.get("/nearby-grocery-stores")
async def get_nearby_grocery_stores(location_id: int, radius_miles: int = 5, db: Session = Depends(get_db)):
    # Get the location by ID
    location = db.query(Location).filter(Location.location_id == location_id).first()
    if not location:
        raise HTTPException(status_code=404, detail="Location not found")

    # Use the user_id associated with this location
    user_id = getattr(location, 'user_id', None)
    if not user_id:
        raise HTTPException(status_code=400, detail="Location is not linked to a user")

    radius_meters = radius_miles * 1609  # convert to meters for Yelp

    headers = {"Authorization": f"Bearer {YELP_KEY}"}
    params = {
        "term": "grocery store",
        "latitude": location.latitude,
        "longitude": location.longitude,
        "radius": radius_meters,
        "limit": 10,
        "sort_by": "distance"
    }

    async with httpx.AsyncClient() as client:
        response = await client.get(YELP_API_URL, headers=headers, params=params)
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="Failed to contact Yelp API")
        data = response.json()

    businesses = data.get("businesses", [])
    if not businesses:
        return {"results": []}

    max_distance = max(b.get("distance", 1) for b in businesses) or 1

    results = []
    for b in businesses:
        store_name = b.get("name")
        address = ", ".join(filter(None, [
            b.get("location", {}).get("address1"),
            b.get("location", {}).get("city"),
            b.get("location", {}).get("state"),
            b.get("location", {}).get("zip_code")
        ]))
        rating = b.get("rating", 0)
        distance = b.get("distance", 0)  # in meters

        # Score calculation
        normalized_rating = (rating - 1) / 4  # rating from 1 to 5
        normalized_distance = distance / max_distance

        rating_weight = 0.7
        distance_weight = 0.3
        score = (rating_weight * normalized_rating) + (distance_weight * (1 - normalized_distance))
        score = round(score, 4)

        # Save store to DB with user + location link, use score as "rating"
        store = Store(
            store_name=store_name,
            location=address,
            store_type="grocery store",
            rating=score,
            user_id=user_id,
            location_id=location_id
        )
        db.add(store)

        results.append({
            "name": store_name,
            "address": address,
            "rating": rating,
            "distance_m": round(distance, 2),
            "score": score
        })

    db.commit()

    results.sort(key=lambda x: x["score"], reverse=True)

    return {"results": results}

# Search end point for stores
@router.get("/search-stores")
def search_stores(query: str = "", db: Session = Depends(get_db)):
    # Search for stores by name (case-insensitive), sort by rating desc
    q = db.query(Store)
    if query:
        q = q.filter(Store.store_name.ilike(f"%{query}%"))
    stores = q.order_by(Store.rating.desc()).all()

    return [
        {
            "store_name": s.store_name,
            "address": s.location,
            "rating": s.rating,
            "store_type": s.store_type
        }
        for s in stores
    ]
