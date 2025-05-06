# services/fetch_stores.py
import os
import httpx
from models import Store
from sqlalchemy.orm import Session

#TODO Check stores table in database 

YELP_KEY = os.getenv("YELP_KEY")
YELP_API_URL = "https://api.yelp.com/v3/businesses/search"

async def fetch_and_save_stores(latitude: float, longitude: float, location_id: int, user_id: int, db: Session):
    radius_meters = 5 * 1609

    headers = {"Authorization": f"Bearer {YELP_KEY}"}
    params = {
        "term": "grocery store",
        "latitude": latitude,
        "longitude": longitude,
        "radius": radius_meters,
        "limit": 5,
        "sort_by": "distance"
    }

    async with httpx.AsyncClient() as client:
        response = await client.get(YELP_API_URL, headers=headers, params=params)
        data = response.json()

    businesses = data.get("businesses", [])
    if not businesses:
        return

    max_distance = max(b.get("distance", 1) for b in businesses) or 1

    for b in businesses:
        store_name = b.get("name")
        address = ", ".join(filter(None, [
            b.get("location", {}).get("address1"),
            b.get("location", {}).get("city"),
            b.get("location", {}).get("state"),
            b.get("location", {}).get("zip_code")
        ]))
        rating = b.get("rating", 0)
        distance = b.get("distance", 0)

        #algorithm to rate stores
        # TODO add algo explanation 
        normalized_rating = (rating - 1) / 4
        normalized_distance = distance / max_distance
        score = round((0.7 * normalized_rating) + (0.3 * (1 - normalized_distance)), 4)

        store = Store(
            store_name=store_name,
            location=address,
            store_type="grocery store",
            rating=score,
            user_id=user_id,
            location_id=location_id
        )
        db.add(store)

    db.commit()
