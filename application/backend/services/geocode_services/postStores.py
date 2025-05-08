import os
import httpx
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from opencage.geocoder import OpenCageGeocode
from database import get_db  
from models import Store, Address, Location
from schemas import StoreCreate 
from dotenv import load_dotenv

load_dotenv()
#tags=["Post"]
router = APIRouter(tags=["Post"])
OPENCAGE_KEY = os.getenv("OPENCAGE_KEY")
YELP_KEY = os.getenv("YELP_KEY")
geocoder = OpenCageGeocode(OPENCAGE_KEY)
YELP_API_URL = "https://api.yelp.com/v3/businesses/search"

# internal rating function
def calculate_internal_rating(rating, distance, max_distance):
    normalized_rating = (rating - 1) / 4
    normalized_distance = distance / max_distance
    score = (0.7 * normalized_rating) + (0.3 * (1 - normalized_distance))
    return round(score, 4)


@router.post("/api/PostUserStores")
async def post_user_stores(user_id: int, address_id: int, db: Session = Depends(get_db)):
    
    # get  zipcode from the address table
    address = db.query(Address).filter(Address.address_id == address_id).first()
    if not address:
        raise HTTPException(status_code=404, detail="Address not found")
    
    zipcode = address.zip_code
    zipcode = f"{zipcode.strip()}, US"

    # openCage to geocode zipcode -> lat/lng
    geo_result = geocoder.geocode(zipcode)
    if not geo_result:
        raise HTTPException(status_code=404, detail="Failed to geocode ZIP")
    
    lat = geo_result[0]['geometry']['lat']
    lng = geo_result[0]['geometry']['lng']

    # Optional: store or update location entry in DB ?
    location = Location(latitude=lat, longitude=lng, address_id=address_id)
    db.add(location)
    db.commit()
    db.refresh(location)

    # yelp API to find grocery stores
    headers = {"Authorization": f"Bearer {YELP_KEY}"}
    params = {
        "term": "grocery",
        "latitude": lat,
        "longitude": lng,
        "radius": 5000,
        "limit": 5,
        "sort_by": "distance"
    }

    async with httpx.AsyncClient() as client:
        yelp_response = await client.get(YELP_API_URL, headers=headers, params=params)
        if yelp_response.status_code != 200:
            raise HTTPException(status_code=500, detail="Yelp API failed")
        businesses = yelp_response.json().get("businesses", [])

    if not businesses:
        raise HTTPException(status_code=404, detail="No stores found")

    max_distance = max(b["distance"] for b in businesses)

    # Insert each store into the database
    inserted_stores = 0  # Initialize counter
    for b in businesses:
        name = b["name"]
        rating = b.get("rating", 0)
        distance = b["distance"]
        coordinates = b["coordinates"]  # individual lat/lng

        internal_rating = calculate_internal_rating(rating, distance, max_distance)

        # Create a unique location per store
        store_location = Location(
            latitude=coordinates["latitude"],
            longitude=coordinates["longitude"],
            user_id=user_id,
            address_id=address_id
        )
        db.add(store_location)
        db.commit()
        db.refresh(store_location)

        # Check for duplicate location_id (likely unnecessary now since location is new)
        existing = db.query(Store).filter_by(location_id=store_location.location_id).first()
        if existing:
            continue  # skip

        new_store = Store(
            store_name=name,
            yelp_rating=rating,
            internal_rating=internal_rating,
            user_id=user_id,
            location_id=store_location.location_id,
            address_id_fk=address_id,
            geofence_radius_km=None
        )
        db.add(new_store)
        inserted_stores += 1
    
    db.commit()
    store_names = [b["name"] for b in businesses]
    return {
        "message": f"Successfully added {inserted_stores} stores",
        "stores": store_names}