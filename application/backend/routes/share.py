from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from models import User, List
from database import get_db
from pydantic import BaseModel

router = APIRouter()

class ShareRequest(BaseModel):
    list_id: int
    recipient_email: str

@router.post("/api/share")
def share_list(payload: ShareRequest, db: Session = Depends(get_db)):
    recipient = db.query(User).filter(User.email == payload.recipient_email).first()
    if not recipient:
        raise HTTPException(status_code=404, detail="Recipient not found")
    
    shared_list = db.query(List).filter(List.list_id == payload.list_id).first()
    if not shared_list:
        raise HTTPException(status_code=404, detail="List not found")

    #simulate sharing logic
    print(f"List {shared_list.list_id} shared with {recipient.email}")
    
    return {"message": "List shared successfully"}

share_router = router
