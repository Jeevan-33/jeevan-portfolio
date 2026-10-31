from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from typing import List
import os

from database import engine, Base, get_db
from models import ProjectModel, ContactMessageModel
from schemas import ProjectResponse, ContactCreate, ContactResponse

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Jeevan A E Portfolio Backend",
    description="FastAPI backend serving portfolio projects and contact messages.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Seed initial projects on startup if empty
def seed_initial_data():
    db = SessionLocal = next(get_db())
    count = db.query(ProjectModel).count()
    if count == 0:
        initial_projects = [
            {
                "project_id": "jobmatcher-io",
                "title": "JobMatcher.io — AI Resume & Job Matching Platform",
                "category": "web",
                "repo_name": "JobMatcher.io",
                "description": "Deployed production platform that parses PDF resumes and matches them against 90+ live job postings using TF-IDF + cosine similarity (35%) and skill overlap (65%). Includes skill-gap learning plans (exportable PDFs) and salary benchmarks.",
                "tags_str": "FastAPI,React 19,PostgreSQL,Docker,scikit-learn,Render",
                "highlights_str": "Full-stack 3-service Docker Compose architecture live on Render;JWT authentication with FastAPI, SQLAlchemy 2.0 & Alembic migrations;Skill-gap analysis with exportable PDF learning paths and BLS salary metrics",
                "github_url": "https://github.com/Jeevan-33"
            },
            {
                "project_id": "dept-tracker",
                "title": "DSCE Department Project Tracker",
                "category": "web",
                "repo_name": "Department-Project-Tracker",
                "description": "Active departmental platform at Dayananda Sagar College of Engineering (AIML Dept) managing academic project lifecycles, reviews, marks, bulk Excel team imports, GitHub README analysis, and AI chatbot queries.",
                "tags_str": "React,FastAPI,Supabase,PostgreSQL,AI Chatbot",
                "highlights_str": "Role-based workflow (HOD, Admin, Coordinator, Guide, Evaluator, Student);Automated GitHub repo analysis and evaluation rubric entry;In active daily use across DSCE AIML batches replacing manual spreadsheets",
                "github_url": "https://github.com/Jeevan-33"
            },
            {
                "project_id": "sih-autonomous",
                "title": "Smart India Hackathon 2026 — Autonomous Vehicle Stack",
                "category": "systems",
                "repo_name": "SIH-2026-Autonomous-Stack",
                "description": "Vehicle dynamics and trajectory tracking control stack for autonomous vehicles (PS-37). Built locked-parameter bicycle kinematics model and NMPC trajectory tracking in MATLAB/Simulink.",
                "tags_str": "MATLAB,Simulink,NMPC Control,Vehicle Kinematics,Git",
                "highlights_str": "Locked-parameter bicycle model modeling wheelbase, turning radius & steering limits;Closed-loop NMPC control integration supplying ego-trajectories downstream;Shared data contract integration across 6-member team perception pipeline",
                "github_url": "https://github.com/Jeevan-33"
            },
            {
                "project_id": "bev-occupancy",
                "title": "BEV 2D Occupancy Mapping — CV Pipeline",
                "category": "ai",
                "repo_name": "BEV-2D-Occupancy-Mapping",
                "description": "Camera-to-bird's-eye-view perception pipeline featuring low-light enhancement, U-Net binary segmentation trained on nuScenes dataset, and homographic BEV warping generating 64x64 occupancy grids.",
                "tags_str": "PyTorch,OpenCV,nuScenes SDK,U-Net,Streamlit",
                "highlights_str": "Generated 404 ground-truth masks across 8 object classes from nuScenes 3D boxes;Achieved 0.578 segmentation IoU and 0.588 BEV IoU on validation set;Interactive Streamlit deployment with real-time inspection controls",
                "github_url": "https://github.com/Jeevan-33"
            },
            {
                "project_id": "local-rag-assistant",
                "title": "Local RAG Study Assistant",
                "category": "ai",
                "repo_name": "local-rag-assistant",
                "description": "100% offline study assistant indexing personal PDFs and notes into a local vector store, allowing context-cited Q&A via Ollama local LLMs without external API keys.",
                "tags_str": "Python,Ollama,RAG,Vector Index,Flask",
                "highlights_str": "Private offline document embedding with zero data leakage;Context citation links pointing directly to PDF page sources;Zero subscription cost utilizing lightweight local LLM inference",
                "github_url": "https://github.com/Jeevan-33/local-rag-assistant"
            },
            {
                "project_id": "data-integration-short",
                "title": "Data Integration Remotion Video Pipeline",
                "category": "systems",
                "repo_name": "data-integration-short",
                "description": "Automated 60s Remotion video generation pipeline using RobustVideoMatting (ONNX) for face preservation, Edge-TTS for voiceovers, and dynamic synced captions.",
                "tags_str": "Remotion,RobustVideoMatting,Edge-TTS,TypeScript,ONNX",
                "highlights_str": "Presenter face preservation guarantee with high-precision alpha matte extraction;Automated Edge-TTS audio sync with dynamic caption timing;Custom synthesized sound effects and video composite layers",
                "github_url": "https://github.com/Jeevan-33/data-integration-short"
            },
            {
                "project_id": "orbital-foundry",
                "title": "Orbital Foundry — Predictive Maintenance Platform",
                "category": "ai",
                "repo_name": "Orbital-Foundry",
                "description": "Real-time machinery anomaly detection and predictive telemetry system utilizing Z-score analysis, Isolation Forest algorithms, and health trend scoring.",
                "tags_str": "FastAPI,React,scikit-learn,Isolation Forest,Pandas",
                "highlights_str": "Industrial telemetry anomaly detection with early failure alerts;FastAPI REST endpoints serving live anomaly scores;Interactive React dashboard visualizing sensor drift",
                "github_url": "https://github.com/Jeevan-33"
            },
            {
                "project_id": "growguide",
                "title": "GrowGuide — AI Crop Advisory Platform",
                "category": "ai",
                "repo_name": "GrowGuide-AI",
                "description": "Hackathon project delivering intelligent crop recommendations and market price forecasting for farmers using ML predictive models.",
                "tags_str": "React,FastAPI,scikit-learn,Pandas,Tailwind",
                "highlights_str": "Soil and weather parameter ML classification model;Price trend forecasting across regional markets;Clean accessible interface tailored for rapid mobile lookups",
                "github_url": "https://github.com/Jeevan-33"
            },
            {
                "project_id": "wellness-planner",
                "title": "Constraint-First Wellness Planner",
                "category": "web",
                "repo_name": "wellness-planner",
                "description": "Constraint-aware activity planning engine ensuring zero schedule collisions and optimized daily health routines.",
                "tags_str": "React,FastAPI,LangGraph,JWT,Tailwind",
                "highlights_str": "Rule-validated scheduling engine resolving overlapping conflicts;LangGraph simulation endpoint for personalized activity adjustments;Full-stack REST API with JWT security",
                "github_url": "https://github.com/Jeevan-33/wellness-planner"
            },
            {
                "project_id": "jeevos",
                "title": "JeevOS Desktop & Web OS",
                "category": "web",
                "repo_name": "JeevOS",
                "description": "Simulated web desktop operating system with window management controls, integrated terminal simulator, and text editor.",
                "tags_str": "JavaScript,HTML5 Canvas,Web Components,CSS3",
                "highlights_str": "Window management controls (minimize, maximize, drag, stack depth);Custom web terminal emulator supporting local shell commands;Responsive glassmorphism desktop environment",
                "github_url": "https://github.com/Jeevan-33/JeevOS"
            },
            {
                "project_id": "lan-chat",
                "title": "Lan-Chat Real-Time Application",
                "category": "web",
                "repo_name": "Lan-Chat",
                "description": "Real-time local network messaging application built with Python Flask and Flask-SocketIO featuring sub-10ms latency.",
                "tags_str": "Python,Flask,SocketIO,WebSockets,Tailwind",
                "highlights_str": "Sub-10ms LAN latency WebSocket broadcast communication;Multi-room chat support and dynamic online user lists;Dark mode interface optimized for team dev sessions",
                "github_url": "https://github.com/Jeevan-33/Lan-Chat"
            }
        ]
        for p in initial_projects:
            db.add(ProjectModel(**p))
        db.commit()

seed_initial_data()

def format_project(p):
    return {
        "id": p.id,
        "project_id": p.project_id,
        "title": p.title,
        "category": p.category,
        "repo_name": p.repo_name,
        "description": p.description,
        "tags": [t.strip() for t in p.tags_str.split(",") if t.strip()],
        "highlights": [h.strip() for h in p.highlights_str.split(";") if h.strip()],
        "github_url": p.github_url,
        "created_at": p.created_at
    }

@app.get("/api/health", tags=["Health"])
def health_check():
    return {"status": "healthy", "owner": "Jeevan A E", "institution": "DSCE Bengaluru"}

@app.get("/api/projects", response_model=List[ProjectResponse], tags=["Projects"])
def get_projects(category: str = None, db: Session = Depends(get_db)):
    query = db.query(ProjectModel)
    if category and category != "all":
        query = query.filter(ProjectModel.category == category)
    projects = query.all()
    return [format_project(p) for p in projects]

@app.post("/api/contact", response_model=ContactResponse, status_code=status.HTTP_201_CREATED, tags=["Contact"])
def submit_contact(payload: ContactCreate, db: Session = Depends(get_db)):
    new_message = ContactMessageModel(
        name=payload.name,
        email=payload.email,
        message=payload.message
    )
    db.add(new_message)
    db.commit()
    db.refresh(new_message)
    return new_message

# Mount static frontend directory
frontend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../frontend"))
if os.path.exists(frontend_path):
    app.mount("/", StaticFiles(directory=frontend_path, html=True), name="frontend")
