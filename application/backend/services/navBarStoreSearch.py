from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from opencage.geocoder import OpenCageGeocode
import requests
import json
router = APIRouter()

load_dotenv()
OPENCAGE_KEY = os.getenv("OPENCAGE_KEY")
YELP_KEY = os.getenv("YELP_KEY")
geocoder = OpenCageGeocode(OPENCAGE_KEY)

@router.get("/api/geocodeNotLoggedIn")
async def geocode_not_logged_in(zip_code: str):
    # Append 'US' to the zip code 
    # TODO Change in production to allow user to select any Country
    query = f"{zip_code.strip()}, US"
    results = geocoder.geocode(query)
    if not results:
        return {"error": "No results found."}
    
    lat = results[0]['geometry']['lat']
    lng = results[0]['geometry']['lng']
    country_code = results[0]['components']['country_code']
    timezone = results[0]['annotations']['timezone']['name']

    print(f"{lat};{lng};{country_code};{timezone}")

    return {
        "latitude": lat,
        "longitude": lng,
    }

@router.get("/api/storeSearchNotLoggedIn")
async def store_search(longitude: float, latitude: float):
    print("Using Yelp API Key:", YELP_KEY)
    url = "https://api.yelp.com/v3/businesses/search"
    
    headers = {
        "Authorization": f"Bearer {YELP_KEY}"
    }
    
    params = {
        "latitude": latitude,
        "longitude": longitude,
        "categories": "grocery",
        "sort_by": "distance",
        "limit": 10
    }
    
    try:
        response = requests.get(url, headers=headers, params=params)
        response.raise_for_status()  # Raise an exception for bad status codes
        
        data = response.json()
        stores = []
        
        for business in data.get("businesses", []):
            store = {
                "name": business.get("name"),
                "address": " ".join(business.get("location", {}).get("display_address", [])),
                "rating": business.get("rating")
            }
            stores.append(store)
            
        return {"stores": stores}
        
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Error fetching data from Yelp: {str(e)}")
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Error parsing Yelp response")


