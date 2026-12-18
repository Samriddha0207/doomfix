# DoomFix

Verified autonomous repository bug auditor for the Doomsnight Tier 3 hackathon.

## Run locally

### Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:GEMINI_API_KEY="your-key"
uvicorn app:app --reload --port 8000
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. The demo works with a deterministic fallback even before a Gemini key is configured; add the key to activate Gemini analysis.

For Docker-backed test isolation, install Docker Desktop and set `$env:DOOMFIX_DOCKER="1"` before starting the backend. Without Docker, DoomFix uses the local virtual environment and clearly reports that execution mode in the evidence.

## Run the complete demo with Docker

From the `doomfix` directory:

```powershell
$env:GEMINI_API_KEY="your-key"
docker compose up --build
```

Open http://localhost:3000. The frontend runs on port 3000 and the API on port 8000. Never commit the API key or place it in frontend environment variables.
For optional GitHub write-back, set `GITHUB_TOKEN` only in the backend environment. The API refuses to publish unverified patches and creates a branch plus pull request only when `/api/github/create-pr` is explicitly called.

The default Compose deployment does not mount the Docker socket. For local sandbox testing, use the explicit override:

```bash
docker compose -f docker-compose.yml -f docker-compose.sandbox.yml up --build
```

GitHub write-back is disabled unless `DOOMFIX_ALLOW_GITHUB_WRITE=1` is explicitly set in the backend environment.
