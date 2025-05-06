from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from models import User, List, ListItem, ActivityLog
from database import get_db
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class ShareRequest(BaseModel):
    list_id: int
    recipient_email: str

@router.post("/api/share")
def share_list(payload: ShareRequest, db: Session = Depends(get_db)):
    recipient = db.query(User).filter(User.email == payload.recipient_email).first()
    if not recipient:
        raise HTTPException(status_code=404, detail="Recipient not found")
    
    original_list = db.query(List).filter(List.list_id == payload.list_id).first()
    if not original_list:
        raise HTTPException(status_code=404, detail="Original list not found")
    
    # Create a duplicated list for the recipient
    new_list = List(
        list_name=original_list.list_name,
        category=original_list.category,
        user_id=recipient.user_id,
        creator_user_id=original_list.user_id,  # track original creator
        shared=True,
        notification_radius=original_list.notification_radius,
        notifications_per_day=original_list.notifications_per_day,
        expiry_date=original_list.expiry_date
    )
    db.add(new_list)
    db.commit()
    db.refresh(new_list)

    # Copy list items
    original_items = db.query(ListItem).filter(ListItem.list_id == original_list.list_id).all()
    for item in original_items:
        new_item = ListItem(
            item_name=item.item_name,
            quantity=item.quantity,
            priority=item.priority,
            category=item.category,
            list_id=new_list.list_id
        )
        db.add(new_item)

    # Log the share activity
    activity = ActivityLog(
        user_id=original_list.user_id,
        action="share",
        details=f"Shared list '{original_list.list_name}' with {recipient.email}",
        date=datetime.utcnow()
    )
    db.add(activity)
    db.commit()

    return {"message": f"List '{original_list.list_name}' shared successfully with {recipient.email}"}


share_router = router