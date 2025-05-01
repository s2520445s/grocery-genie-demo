from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from models import List as DBList, ListItem as DBListItem
from schemas import ListCreate, ListResponse, ListItemResponse
from database import get_db

router = APIRouter()

@router.post("/api/lists/", response_model=ListResponse)
def create_list(list_data: ListCreate, db: Session = Depends(get_db)):
    # 1. Create the list
    new_list = DBList(
        list_name=list_data.list_name,
        category=list_data.category,
        user_id=list_data.user_id,
        shared=list_data.shared,
        notification_radius=list_data.notification_radius,
        notifications_per_day=list_data.notifications_per_day
    )
    db.add(new_list)
    db.commit()
    db.refresh(new_list)

    # 2. Create all list items linked to the new list
    list_items = []
    for item in list_data.items:
        new_item = DBListItem(
            item_name=item.item_name,
            quantity=item.quantity,
            priority=item.priority,
            list_id=new_list.list_id
        )
        db.add(new_item)
        list_items.append(new_item)
    db.commit()

    # 3. Refresh and return full response
    db.refresh(new_list)
    return ListResponse(
        list_id=new_list.list_id,
        list_name=new_list.list_name,
        category=new_list.category,
        shared=new_list.shared,
        created_at=new_list.created_at,
        notification_radius=new_list.notification_radius,
        notifications_per_day=new_list.notifications_per_day,
        items=[
            ListItemResponse(
                item_id=item.item_id,
                item_name=item.item_name,
                quantity=item.quantity,
                priority=item.priority
            )
            for item in list_items
        ]
    )
