# geofence.py
from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from math import radians, sin, cos, sqrt, atan2

router = APIRouter()

class LocationInput(BaseModel):
    user_id: int
    latitude: float
    longitude: float

# Dummy data for demonstration
mock_reminders = [
    {
        "id": 1,
        "user_id": 123,
        "title": "Buy Milk",
        "message": "You're near the grocery store!",
        "address_lat": 28.6139,
        "address_lon": 77.2090,
        "radius": 300
    }
]


def haversine(lat1, lon1, lat2, lon2):
    R = 6371e3  # Earth radius in meters
    φ1 = radians(lat1)
    φ2 = radians(lat2)
    Δφ = radians(lat2 - lat1)
    Δλ = radians(lon2 - lon1)
    a = sin(Δφ / 2)**2 + cos(φ1) * cos(φ2) * sin(Δλ / 2)**2
    c = 2 * atan2(sqrt(a), sqrt(1 - a))
    return R * c

@router.post("/location-check/")
def location_check(location: LocationInput):
    user_reminders = [r for r in mock_reminders if r["user_id"] == location.user_id]
    triggered = []

    for reminder in user_reminders:
        distance = haversine(location.latitude, location.longitude, reminder["address_lat"], reminder["address_lon"])
        if distance <= reminder["radius"]:
            triggered.append({
                "id": reminder["id"],
                "title": reminder["title"],
                "message": reminder["message"]
            })

    return {"triggered_reminders": triggered}
