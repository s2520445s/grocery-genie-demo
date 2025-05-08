from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from dependencies import get_db
from models import Address
from pydantic import BaseModel
from schemas import AddressOut
from typing import List

router = APIRouter(tags=["Addresses"])

class AddressCreate(BaseModel):
    street: str
    city: str
    state: str
    zip_code: str
    user_id: int

    class Config:
        orm_mode = True
        from_attributes = True

@router.post("/api/address")
def create_address(address: AddressCreate, db: Session = Depends(get_db)):
    # Normalize input for matching
    print("This one is router.post")
    user_id = address.user_id
    street = address.street.strip()
    city = address.city.strip()
    state = address.state.strip().upper()
    zip_code = address.zip_code.strip()

    # Check if this address already exists
    existing_address = db.query(Address).filter(
        Address.street == street,
        Address.city == city,
        Address.state == state,
        Address.zip_code == zip_code
    ).first()

    if existing_address:
        return {
            "message": "Address already exists",
            "address_id": existing_address.address_id
        }

    # If not, create a new one
    new_address = Address(
        street=street,
        city=city,
        state=state,
        zip_code=zip_code,
        user_id=user_id
    )
    db.add(new_address)
    db.commit()
    db.refresh(new_address)

    return {
        "message": "Address saved successfully",
        "address_id": new_address.address_id
    }
# fetch User Addresses
@router.get("/api/get_addresses", response_model=List[AddressOut])
def get_user_addresses(user_id: int, db: Session = Depends(get_db)):
    """
    Fetch all addresses for a given user ID.
    """
    addresses = db.query(Address).filter(Address.user_id == user_id).all()
    if not addresses:
        raise HTTPException(status_code=404, detail="No addresses found for this user.")
    return addresses

@router.delete("/api/address/{address_id}")
def delete_address(address_id: int, db: Session = Depends(get_db)):
    """
    Delete an address by its ID.
    """
    address = db.query(Address).filter(Address.address_id == address_id).first()
    if not address:
        raise HTTPException(status_code=404, detail="Address not found")

    db.delete(address)
    db.commit()
    return {"message": "Address deleted successfully"}