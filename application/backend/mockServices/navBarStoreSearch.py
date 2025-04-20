from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

# schema for sample data 
class Store(BaseModel):
    storeName: str
    distance: float
    rating: float

@router.get("/api/storeSearch")
def store_search():
    sample_stores = [
        {"storeName": "Trader Joes", "distance": 0.0, "rating": 4.0},
        {"storeName": "H-Mart", "distance": 0.0, "rating": 3.6},
        {"storeName": "Safeway", "distance": 0.0, "rating": 3.4},
        {"storeName": "Adronicos", "distance": 0.0, "rating": 3.2},
        {"storeName": "Lucky's", "distance": 0.0, "rating": 2.8},
        {"storeName": "Bi-rite Market", "distance": 0.0, "rating": 4.3},
        {"storeName": "Luke's Local", "distance": 0.0, "rating": 3.6},
        {"storeName": "Casa Guadalupe Supermarket", "distance": 0.0, "rating": 3.7}
    ]
    return sample_stores