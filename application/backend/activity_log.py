from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import ActivityLog

activity_log_router = APIRouter()

@activity_log_router.get("/api/activity_log/{user_id}")
def get_activity_log(user_id: int, db: Session = Depends(get_db)):
    return db.query(ActivityLog).filter(ActivityLog.user_id == user_id).all()
