# Complete Setup Guide (Mac Focus)

This document provides a step-by-step guide to installing and running the entire project directly on your macOS machine.

## Prerequisites Ensure

1. Homebrew installed (`brew -v`). 
2. Node.js installed (`node -v`). 
3. Python 3.9–3.12 installed (the pinned packages do not support 3.13+) (`python3 --version`). 
4. MySQL installed (`mysql --version`).

## 1. Database Setup

1. Start service: `brew services start mysql`
2. Enter Database CLI: `mysql -u root`
3. If password was set, use `mysql -u root -p`
4. Copy the entire contents of `database/schema.sql` and run it.
5. Copy the entire contents of `database/sample_data.sql` and run it.
6. Verify: `SHOW DATABASES;` `USE music_therapy_db;` `SELECT * FROM patients;`

## 2. API Setup (Backend)

1. Open a new terminal. Navigate to `backend/python-backend`.
2. Create environment: `python3 -m venv venv`
3. Activate environment: `source venv/bin/activate`
4. Install requirements: `pip install -r requirements.txt`
5. Rename `.env.example` to `.env`.
6. Go to [Spotify Developers portal](https://developer.spotify.com/dashboard), create an App, and copy the Client ID and Client Secret into the `.env` file. Add your database password if applicable.
7. Start Backend Server: `uvicorn app.main:app --reload --host 0.0.0.0 --port 8080`

## 3. Mobile App Setup (Frontend)

1. Open a new terminal.
2. No IP configuration is needed: the app automatically uses the address of the Mac running `expo start`. (To override, run `EXPO_PUBLIC_API_URL=http://<your-ip>:8080/api npx expo start`.)
3. Make sure the backend is running with `--host 0.0.0.0` and your phone is on the same Wi-Fi.
4. Navigate to `mobile/MusicTherapyApp` via terminal.
5. Run `npm install`
6. Run `npx expo start`
7. Download **Expo Go** on your physical iPhone/Android. Make sure you are on the same Wi-Fi. Scan the QR code showing in the terminal.

## Run Order Recap

- Window 1: `mysql` (runs in background via brew)
- Window 2: Fast API (`uvicorn app.main:app --host 0.0.0.0 --port 8080`)
- Window 3: Expo (`npx expo start`)
