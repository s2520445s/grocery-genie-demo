# services/fetch_stores.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import Store
from schemas import StoreOut

router = APIRouter(tags=["Stores"])

# db fetch function
def fetch_stores_from_db(user_id: int, address_id: int, db: Session) -> List[Store]:
    try:
        return db.query(Store).filter_by(user_id=user_id, address_id_fk=address_id).all()
    except Exception as e:
        print(f"Error fetching stores from DB: {e}")
        return []

# fastAPI route 
@router.get("/user_stores", response_model=List[StoreOut])
def get_user_stores(user_id: int, address_id: int, db: Session = Depends(get_db)):
    """
    Get all stores for a given user and address.
    """
    stores = fetch_stores_from_db(user_id, address_id, db)
    if not stores:
        raise HTTPException(status_code=404, detail="No stores found for this user and address.")
    return stores