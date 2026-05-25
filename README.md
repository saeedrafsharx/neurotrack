# NeuroTrack 🧠

A full-stack research paper tracker built with **FastAPI** + **React**.
Track papers, add notes, tag by topic, star favorites.

## Tech Stack
- **Backend:** FastAPI, SQLAlchemy, SQLite, Pydantic
- **Frontend:** React 18, Vite, Axios

## Run Locally

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install fastapi uvicorn sqlalchemy pydantic
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Features
- Add / delete research papers
- Star important papers
- Track reading status (unread / reading / done)
- Tag papers by topic
- Add notes per paper