<<<<<<< HEAD
# Harshith B — Aero White Portfolio
=======
# Harshith B —
>>>>>>> 83bc3710ecb56a94b43a48c04fdacb8e8878988f

An **AI Engineer × Motorsports** full-stack portfolio built with **FastAPI**, **React (Vite)**, **Tailwind CSS**, and **Framer Motion**.

## Highlights
- **Pure Aero White aesthetic** with architectural drafting hairlines, editorial serif/mono typography, and restrained racing-red (`#E10600`) telemetry accents.
- **Seamless 4-side faded portrait** — cream background and corner mark cleanly removed and feathered on all four edges so there is zero visible box.
- **Interactive Track Sectors (`S1`–`S3`)** for flagship projects (*Multimodal GenAI RAG Platform*, *ICR — Intelligent Capture & RPA*, and *Order Routing API*) with expandable pipeline blueprints.
- **The Paddock (Off-Track)** interactive circuit & telemetry wave switcher connecting **Go-Karting**, **Bike Riding**, **Formula 1**, and **MotoGP** to engineering craft.
- **Pit Wall AI Terminal** (`POST /api/ask`) to interactively query Harshith's resume.
- **Privacy-first contact** — Gmail (`harshithb238@gmail.com`) only, **no phone number** exposed anywhere.

## Project Structure
- `backend/` — FastAPI app (`app/main.py`, `app/data.py`, `app/models.py`)
- `frontend/` — React + Vite + Tailwind CSS + Framer Motion UI

## Run Locally

### 1. Run Backend (FastAPI)
```powershell
cd backend
uvicorn app.main:app --reload --port 8000
```
Interactive API docs: http://127.0.0.1:8000/docs

### 2. Run Frontend (Vite + React)
In a second terminal:
```powershell
cd frontend
npm run dev
```
Open: http://localhost:5173

### 3. Single-Server Production Mode
After building the frontend (`cd frontend && npm run build`), FastAPI automatically serves the compiled SPA directly at http://127.0.0.1:8000.
