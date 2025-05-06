from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import ActivityLog
from schemas import ActivityLogCreate

activity_log_router = APIRouter()

@activity_log_router.get("/api/activity_log/{user_id}")
def get_activity_log(user_id: int, db: Session = Depends(get_db)):
    return db.query(ActivityLog).filter(ActivityLog.user_id == user_id).all()

@activity_log_router.post("/api/activity_log")
def log_activity(log: ActivityLogCreate, db: Session = Depends(get_db)):
    new_log = ActivityLog(
        user_id=log.user_id,
        action=log.action,
        details=log.details,
        date=log.date
    )
    db.add(new_log)
    db.commit()
    db.refresh(new_log)
    return {"message": "Activity logged"}

