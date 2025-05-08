from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from sqlalchemy import Boolean
import sys
import os

# Add the parent directory to the Python path
# sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from models import List as DBList, ListItem as DBListItem, ActivityLog
from schemas import ListCreate, ListResponse, ListItemResponse, RenameListRequest, ActivityLogCreate, ListUpdate
from database import get_db
from datetime import date
from typing import List as TypingList

router = APIRouter()

# log activity 
def log_user_action(db, user_id: int, action: str, details: str):
    log = ActivityLog(
        user_id=user_id,
        action=action,
        details=details,
        date=date.today()
    )
    db.add(log)
    db.commit()

#create list
@router.post("/api/lists/", response_model=ListResponse)
def create_list(list_data: ListCreate, db: Session = Depends(get_db)):
    new_list = DBList(
        list_name=list_data.list_name,
        category=list_data.category,
        user_id=list_data.user_id,
        creator_user_id=list_data.user_id,
        shared=list_data.shared,
        notification_radius=list_data.notification_radius,
        notifications_per_day=list_data.notifications_per_day,
        expiry_date=list_data.expiry_date
    )

    db.add(new_list)
    db.commit()
    db.refresh(new_list)

    list_items = []
    for item in list_data.items:
        new_item = DBListItem(
            item_name=item.item_name,
            quantity=item.quantity,
            priority=item.priority,
            category=item.category,
            list_id=new_list.list_id
        )
        db.add(new_item)
        list_items.append(new_item)
    db.commit()

    log_user_action(db, user_id=list_data.user_id, action="Created List", details=f"List '{list_data.list_name}' was created.")

    return ListResponse(
        list_id=new_list.list_id,
        list_name=new_list.list_name,
        category=new_list.category,
        shared=new_list.shared,
        created_at=new_list.created_at,
        notification_radius=new_list.notification_radius,
        notifications_per_day=new_list.notifications_per_day,
        expiry_date=new_list.expiry_date,
        creator_user_id=new_list.creator_user_id,
        completed=new_list.completed,
        items=[
            ListItemResponse(
                item_id=item.item_id,
                item_name=item.item_name,
                quantity=item.quantity,
                priority=item.priority,
                category=item.category
            )
            for item in list_items
        ]
    )

#get user lists
@router.get("/api/lists/user/{user_id}", response_model=TypingList[ListResponse])
def get_user_lists(user_id: int, db: Session = Depends(get_db)):
    user_lists = db.query(DBList).filter(DBList.user_id == user_id).all()

    result = []
    for lst in user_lists:
        items = db.query(DBListItem).filter(DBListItem.list_id == lst.list_id).all()
        result.append(ListResponse(
            list_id=lst.list_id,
            list_name=lst.list_name,
            category=lst.category,
            shared=lst.shared,
            created_at=lst.created_at,
            notification_radius=lst.notification_radius,
            notifications_per_day=lst.notifications_per_day,
            expiry_date=lst.expiry_date,
            creator_user_id=lst.creator_user_id,
            completed=lst.completed,
            items=[
                ListItemResponse(
                    item_id=i.item_id,
                    item_name=i.item_name,
                    quantity=i.quantity,
                    priority=i.priority,
                    category=i.category
                ) for i in items
            ]
        ))
    return result

#delete list
@router.delete("/api/lists/{list_id}")
def delete_list(list_id: int, db: Session = Depends(get_db)):
    db_list = db.query(DBList).filter(DBList.list_id == list_id).first()
    if not db_list:
        raise HTTPException(status_code=404, detail="List not found")

    list_name = db_list.list_name
    user_id = db_list.user_id

    db.delete(db_list)
    db.commit()

    log_user_action(db, user_id=user_id, action="Deleted List", details=f"List '{list_name}' was deleted.")

    return {"message": f"List '{list_name}' deleted successfully"}

@router.put("/api/lists/{list_id}")
def update_list(list_id: int, updated_list: ListUpdate, db: Session = Depends(get_db)):
    db_list = db.query(DBList).filter(DBList.list_id == list_id).first()

    if not db_list:
        raise HTTPException(status_code=404, detail="List not found")

    db_list.list_name = updated_list.list_name
    db_list.category = updated_list.category
    db_list.notification_radius = updated_list.notification_radius
    db_list.notifications_per_day = updated_list.notifications_per_day
    db_list.expiry_date = updated_list.expiry_date

    # Delete existing items
    db.query(DBListItem).filter(DBListItem.list_id == list_id).delete()

    # Add new items
    for item in updated_list.items:
        db_item = DBListItem(
            item_name=item.item_name,
            quantity=int(item.quantity),
            priority=item.priority,
            category=item.category,
            list_id=list_id
        )
        db.add(db_item)

    db.commit()
    return {"message": "List updated successfully"}

#count completed lists
@router.get("/lists/completed/count/{user_id}", response_model=int)
def get_completed_list_count(user_id: int, db: Session = Depends(get_db)):
    count = db.query(DBList).filter(DBList.user_id == user_id, DBList.completed == True).count()
    return count

#count shared lists
@router.get("/lists/shared/count/{user_id}", response_model=int)
def get_shared_list_count(user_id: int, db: Session = Depends(get_db)):
    count = db.query(DBList).filter(DBList.user_id == user_id, DBList.shared == True, DBList.completed == False).count()
    return count 

 #mark list as completed    
@router.patch("/api/lists/{list_id}/complete")
def mark_list_completed(list_id: int, db: Session = Depends(get_db)):
    list_obj = db.query(DBList).filter(DBList.list_id == list_id).first()
    if not list_obj:
        raise HTTPException(status_code=404, detail="List not found")
    if list_obj.completed:
        return{"message": "List already marked as completed"}
    
    list_obj.completed = True
    db.commit()

    log_user_action(
        db=db,
        user_id=list_obj.user_id,
        action="Completed List",
        details=f"'{list_obj.list_name}' marked as completed."
    )

    return {"message": "List marked as completed"}

#rename list
@router.put("/api/lists/{list_id}/rename")
def rename_list(list_id: int, request: RenameListRequest, db: Session = Depends(get_db)):
    list_obj = db.query(DBList).filter(DBList.list_id == list_id).first()
    if not list_obj:
        raise HTTPException(status_code=404, detail="List not found")

    old_name = list_obj.list_name
    list_obj.list_name = request.new_name
    db.commit()

    log_user_action(
        db=db,
        user_id=list_obj.user_id,
        action="Renamed List",
        details=f"'{old_name}' → '{request.new_name}'")
    
    return {"message": "List renamed successfully"}

#log activity 
@router.post("/activity_log/{user_id}")
def log_activity(user_id: int, log: ActivityLogCreate, db: Session = Depends(get_db)):
    new_log = ActivityLog(user_id=user_id, **log.dict())
    db.add(new_log)
    db.commit()
    return new_log

#get activity log 
@router.get("/api/activity_log/{user_id}")
def get_activity_log(user_id: int, db: Session = Depends(get_db)):
    logs = db.query(ActivityLog).filter(ActivityLog.user_id == user_id).order_by(ActivityLog.date.desc()).all()
    return [
        {
            "date": log.date.isoformat(),
            "action": log.action,
            "details": log.details
        }
        for log in logs
    ]