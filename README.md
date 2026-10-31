# Jeevan A E — Full-Stack Portfolio Platform

A production-grade, modularized portfolio application featuring a clean folder structure separating **Frontend**, **Backend**, and **Database** (SQLite merged into backend), complete with Jeevan's profile photo, smooth scrolling animations, interactive system architecture visualizer, and project showcase.

---

## 📁 Folder Structure

```text
portfolio-project/
├── frontend/                  # Modern responsive frontend (HTML, Tailwind CSS, JS Modules)
│   ├── index.html             # Main entry point & Landing page
│   ├── assets/
│   │   └── photo.png          # Jeevan A E profile photo
│   ├── css/
│   │   └── style.css          # Design system, glassmorphism, themes & scroll animations
│   └── js/
│       ├── app.js             # Application orchestrator & scroll intersection observer
│       ├── projects-data.js   # Project items, category filtering & interactive modal
│       ├── hero-3d.js         # Three.js particle background animation
│       └── flow-canvas.js     # Architecture node network visualizer & signal bursts
├── backend/                   # FastAPI Python backend & REST API services
│   ├── main.py                # FastAPI application, auto-seeding, static file serving & API routes
│   ├── database.py            # SQLAlchemy database connection session (SQLite)
│   ├── models.py              # SQLAlchemy ORM models (Projects, Contact Messages)
│   ├── schemas.py             # Pydantic validation models
│   ├── requirements.txt       # Python dependencies
│   └── Dockerfile             # Container definition for backend service
├── docker-compose.yml         # Container orchestration
└── README.md                  # Project documentation
```

---

## 🚀 Getting Started in VS Code

### 1. Open in VS Code
Open the `portfolio-project` folder in VS Code:
```bash
code .
```

### 2. Running Locally with Docker Compose (Recommended)
```bash
docker-compose up --build
```
- **App & API**: `http://localhost:8000`

### 3. Running Backend & Frontend Separately
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
