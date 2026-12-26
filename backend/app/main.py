from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from typing import List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from .data import PORTFOLIO_DATA
from .models import AskRequest, AskResponse, ContactRequest, ContactResponse, HealthResponse

BASE_DIR = Path(__file__).resolve().parent.parent
MESSAGES_FILE = BASE_DIR / "messages.jsonl"
FRONTEND_DIST = BASE_DIR.parent / "frontend" / "dist"

app = FastAPI(
    title="Harshith B — Aero White Portfolio API",
    description="FastAPI backend powering Harshith B's AI Engineer & Motorsports-inspired portfolio.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    return HealthResponse(
        status="ok",
        service="harshith-portfolio-api",
        version="1.0.0",
        timestamp=datetime.now(timezone.utc).isoformat(),
        has_phone_exposed=False,
        contact_channel=PORTFOLIO_DATA["profile"]["email"],
    )


@app.get("/api/portfolio")
async def get_portfolio():
    return PORTFOLIO_DATA


@app.get("/api/projects")
async def get_projects():
    return {"projects": PORTFOLIO_DATA["projects"]}


@app.get("/api/projects/{project_id}")
async def get_project(project_id: str):
    for project in PORTFOLIO_DATA["projects"]:
        if project["id"] == project_id:
            return project
    raise HTTPException(status_code=404, detail="Project sector not found.")


@app.post("/api/contact", response_model=ContactResponse)
async def submit_contact(payload: ContactRequest) -> ContactResponse:
    ts = datetime.now(timezone.utc).isoformat()
    record = {
        "timestamp": ts,
        "name": payload.name.strip(),
        "email": str(payload.email),
        "subject": payload.subject.strip(),
        "message": payload.message.strip(),
    }
    try:
        with MESSAGES_FILE.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(record, ensure_ascii=False) + "\n")
    except OSError as exc:
        raise HTTPException(status_code=500, detail=f"Failed to persist message: {exc}") from exc

    return ContactResponse(
        status="received",
        message=(
            f"Message logged for Harshith ({PORTFOLIO_DATA['profile']['email']}). "
            "Thanks for reaching out!"
        ),
        timestamp=ts,
    )


def _answer_question(question: str) -> AskResponse:
    q = question.lower().strip()
    topics: List[str] = []
    parts: List[str] = []

    if any(k in q for k in ("rag", "gemini", "pdf", "pgvector", "celery", "multimodal", "langchain")):
        topics.append("Multimodal GenAI RAG")
        parts.append(
            "Harshith built a Multimodal GenAI RAG Platform using FastAPI, Google Gemini API, "
            "LangChain, PostgreSQL (pgvector), Redis, Celery, PyMuPDF, Docker, and JWT. It handles "
            "1,000+ page PDFs — extracting text, charts, and diagrams for async semantic Q&A."
        )

    if any(k in q for k in ("icr", "ocr", "rpa", "playwright", "banking", "rapidocr")):
        topics.append("ICR & RPA")
        parts.append(
            "His ICR — Intelligent Capture & RPA platform (Python, Django, RapidOCR, OpenCV, "
            "PyMuPDF, Playwright, PostgreSQL, Pydantic) automates banking document processing with "
            "human-in-the-loop approvals, RBAC, audit logging, and Playwright portal automation."
        )

    if any(k in q for k in ("route", "routing", "logistics", "fleet", "haversine", "order")):
        topics.append("Order Routing API")
        parts.append(
            "The Order Routing API (Django + DRF) automates driver/truck allocation using the "
            "Haversine formula, capacity/license constraints, weighted scoring, atomic DB transactions, "
            "idempotent intake, and automated API tests."
        )

    if any(k in q for k in ("experience", "intern", "work", "techtheos", "samsung", "gesture", "job")):
        topics.append("Experience")
        parts.append(
            "Harshith is currently an AI Engineer Intern at TECHTHEOS TECHNOLOGIES (Dec 2026 – Present), "
            "working on Python AI/ML apps, LLMs, prompt engineering, and document automation. Previously "
            "he interned at Samsung Innovation Campus Bengaluru (2023), building a real-time Gesture "
            "Recognition System with Python, OpenCV, and MediaPipe."
        )

    if any(k in q for k in ("skill", "stack", "tech", "python", "fastapi", "django", "agent", "mcp", "langgraph", "docker", "aws")):
        topics.append("Skills")
        parts.append(
            "Core stack: Python, FastAPI, Django (DWF & DRF), PostgreSQL/pgvector, SQLAlchemy, "
            "Java, JavaScript, Docker, Redis/Celery, AWS Fundamentals. AI focus: Generative AI, LLMs, "
            "RAG, LangChain, LangGraph, Agentic AI, MCP, OCR, and Computer Vision."
        )

    if any(k in q for k in ("education", "college", "degree", "gpa", "cert", "recursive", "pentagon")):
        topics.append("Education & Certs")
        parts.append(
            "B.E. in Computer Science from Don Bosco Institute Of Technology, Bengaluru (2020–2024, "
            "GPA 7.97/10). Certifications: Python Full Stack With Gen AI (Recursive Coders, Aug–Nov 2026) "
            "and Java Full Stack Development (Pentagon Space)."
        )

    if any(k in q for k in ("kart", "bike", "ride", "riding", "f1", "formula", "motogp", "motor", "hobby", "hobbies", "race")):
        topics.append("Paddock / Motorsports")
        parts.append(
            "Off the keyboard, Harshith is into go-karting, bike riding, Formula 1, and MotoGP — "
            "drawn to race strategy, telemetry precision, aero efficiency, and clean cornering lines."
        )

    if any(k in q for k in ("contact", "email", "gmail", "reach", "hire", "github", "linkedin", "phone", "number")):
        topics.append("Contact")
        parts.append(
            "You can reach Harshith strictly via email at harshithb238@gmail.com (no phone number is "
            "shared publicly), or connect on GitHub and LinkedIn from the header and footer links."
        )

    if not parts:
        topics = ["Overview"]
        parts.append(
            "Harshith B is an AI Engineer and Python Full-Stack Developer based in Bengaluru. "
            "He builds GenAI/RAG systems (FastAPI, Gemini, LangChain, pgvector), OCR/RPA automation "
            "(Django, RapidOCR, Playwright), and backend routing engines — and follows F1, MotoGP, "
            "go-karting, and bike riding off-track."
        )

    return AskResponse(
        answer=" ".join(parts),
        matched_topics=topics,
        suggested_followups=[
            "Tell me about the Multimodal RAG platform",
            "What is his current internship?",
            "Why motorsports & AI?",
            "How can I contact Harshith?",
        ],
    )


@app.post("/api/ask", response_model=AskResponse)
async def ask_portfolio(payload: AskRequest) -> AskResponse:
    return _answer_question(payload.question)


# Optional production static serving when frontend/dist exists
if FRONTEND_DIST.exists():
    assets_dir = FRONTEND_DIST / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        candidate = (FRONTEND_DIST / full_path).resolve()
        if (
            full_path
            and candidate.is_file()
            and str(candidate).startswith(str(FRONTEND_DIST.resolve()))
        ):
            return FileResponse(str(candidate))
        index_file = FRONTEND_DIST / "index.html"
        if index_file.exists():
            return FileResponse(str(index_file))
        raise HTTPException(status_code=404, detail="Frontend build not found.")
