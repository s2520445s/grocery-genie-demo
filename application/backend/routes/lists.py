from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List as TypingList

from dependencies import get_db
from models import List as DBList
from schemas import ListCreate, ListResponse

router = APIRouter(
    prefix="/api/lists",
    tags=["Lists"]
)

# Create a new list
@router.post("/", response_model=ListResponse)
def create_list(list_data: ListCreate, db: Session = Depends(get_db)):
    db_list = DBList(
        list_name=list_data.list_name, 
        user_id=list_data.user_id
    )
    db.add(db_list)
    db.commit()
    db.refresh(db_list)
    return db_list

# Get all lists for a user
@router.get("/user/{user_id}", response_model=TypingList[ListResponse])
def get_user_lists(user_id: int, db: Session = Depends(get_db)):
    user_lists = db.query(DBList).filter(DBList.user_id == user_id).all()
    return user_lists
