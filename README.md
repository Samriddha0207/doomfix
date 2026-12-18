# DoomFix

DoomFix is a verified AI repository bug auditor. It takes a bug report and a repository, reproduces the failure, identifies the likely root cause, proposes a small patch, and checks the result with tests. It only presents a fix as verified when there is execution evidence.

## Quick start with Docker

Install and start Docker Desktop first. Then open PowerShell in this folder:

```powershell
cd "C:\E Drive\Coding\Hackathons\doomsnight\doomfix"
$env:GEMINI_API_KEY = "your-gemini-key"
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

The frontend runs on port `3000`; the backend API runs on port `8000`. Stop the demo with `Ctrl+C` or:

```powershell
docker compose down
```

The app works without a Gemini key using deterministic demo analysis. Add `GEMINI_API_KEY` to enable Gemini-powered analysis. Never commit the key or put it in frontend code.

## How to use the demo

1. Select a demo scenario, or provide a GitHub repository URL.
2. Describe the bug in the bug report box.
3. Click **Run verified audit**.
4. Review the reproduction, root cause, proposed patch, test output, and verification status.

## Run locally without Docker

### Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
$env:GEMINI_API_KEY="your-key"
.\.venv\Scripts\python.exe -m uvicorn app:app --reload --port 8000
```

### Frontend

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000. Using `npm.cmd` avoids PowerShell execution-policy errors on Windows.

## Technologies

- Next.js, React, TypeScript, and CSS
- Python, FastAPI, and Uvicorn
- Google Gemini API
- Pytest for verification
- Docker and Docker Compose

## Optional features

Docker-backed sandbox execution can be enabled with `DOOMFIX_DOCKER=1`. GitHub pull-request write-back is disabled by default and requires explicit backend configuration. Never enable it or provide a `GITHUB_TOKEN` unless you understand the permissions being granted.
