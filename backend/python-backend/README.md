# Music Therapy Backend

This is the FastAPI backend for the Personalized Music Intervention System.

## Architecture
- **Framework:** FastAPI
- **Database:** MySQL + SQLAlchemy ORM
- **External Integration:** Spotify Web API (via Spotipy)

## Setup Requirements
1. Python 3.11+
2. MySQL 8.0+
3. Spotify Developer Credentials

## Quick Start
1. Create a virtual environment: `python3 -m venv venv`
2. Activate it: `source venv/bin/activate` 
3. Install dependencies: `pip install -r requirements.txt`
4. Setup your `.env` file (copy from `.env.example`)
5. Run the server: `uvicorn app.main:app --reload --host 0.0.0.0 --port 8080`

Visit `http://localhost:8080/docs` to view the auto-generated API documentation.
