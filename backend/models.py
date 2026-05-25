# backend/models.py
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from sqlalchemy.sql import func
from database import Base

class Paper(Base):
    __tablename__ = "papers"

    id        = Column(Integer, primary_key=True, index=True)
    title     = Column(String(300), nullable=False)
    authors   = Column(String(300))
    year      = Column(Integer)
    journal   = Column(String(200))
    tags      = Column(String(200), default="")
    notes     = Column(Text, default="")
    status    = Column(String(20), default="unread")
    starred   = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    