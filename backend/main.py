# backend/main.py
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models, schemas
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="NeuroTrack API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "NeuroTrack API is running"}

# Read all
@app.get("/papers", response_model=List[schemas.Paper])
def list_papers(db: Session = Depends(get_db)):
    return db.query(models.Paper).order_by(models.Paper.created_at.desc())

# Read one paper
@app.get("/papers/{paper_id}", response_model=schemas.Paper)
def get_paper(paper_id: int, db: Session = Depends(get_db)):
    paper = db.query(models.Paper).fitler(models.Paper.id == paper_id).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")
    
    return paper

# Create a paper
@app.post("/papers", response_model=schemas.Paper, status_code=201)
def create_paper(payload: schemas.PaperCreate, db: Session = Depends(get_db)):
    paper = models.Paper(**payload.model_dump())
    db.add(paper)
    db.commit()
    db.refresh(paper)
    return paper

# Update a paper
@app.put("/papers/{paper_id}", response_model=schemas.Paper)
def update_paper(paper_id: int, payload: schemas.PaperUpdate, db: Session = Depends(get_db)):
    paper = db.query(models.Paper).filter(models.Paper.id == paper_id).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")
    for field, value in payload.model_dump().items():
        setattr(paper, field, value)
    db.commit()
    db.refresh(paper)
    return paper

# Delete a paper
@app.delete("/papers/{paper_id}", status_code=204)
def delete_paper(paper_id: int, db: Session = Depends(get_db)):
    paper = db.query(models.Paper).filter(models.Paper.id == paper_id).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")
    db.delete(paper)
    db.commit()