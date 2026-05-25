# backend/schemas.py
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class PaperBase(BaseModel):
    title:   str
    authors: Optional[str] = ""
    year:    Optional[int] = None
    journal: Optional[str] = ""
    tags:    Optional[str] = ""
    notes:   Optional[str] = ""
    status:  Optional[str] = "unread"
    starred: Optional[bool] = False

class PaperCreate(PaperBase):
    pass

class PaperUpdate(PaperBase):
    pass

class Paper(PaperBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
        