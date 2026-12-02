# Testing Guide

Follow these testing steps to ensure everything in the project is fully functional before your presentation. 

### Part 1: Backend Verification
1. Ensure the MySQL database has the sample data.
2. Start the FastAPI backend.
3. Open Postman or your Browser and navigate to `http://localhost:8080/docs`.
4. Try the `GET /api/patients` endpoint -> Should return 4 patients.
5. Try the `GET /api/music/search?query=calm` -> Should return 10 real Spotify results. If getting a 500 status, ensure your Spotify client ID and Secret in `.env` are accurate.

### Part 2: Algorithm Verification
1. Locate the `POST /api/patients/physiological-data` endpoint in Swagger. Let's spoof high anxiety vitals. Provide:
```json
{
  "patient_id": "P001",
  "heart_rate": 115,
  "systolic_bp": 155,
  "diastolic_bp": 98,
  "gsr_value": 11.2,
  "body_temperature": 37.1
}
```
2. Navigate to `POST /api/therapy/start?patient_id=P001`. Execute this.
3. Validate Output: Does it correctly flag `anxiety_level` as `HIGH`? Does it say `foot_massage_recommended: true`? Does it return a list of therapeutic tracks?

### Part 3: Frontend (React Native Verification)
1. Load the app via Expo Go.
2. The initial Dashboard screen should display `Rajesh Kumar` (P001). 
3. Tap **Enter Vitals**. Enter normal vitals (HR: 75, BP: 120/80). Hit save. It should navigate back to Dashboard.
4. Tap **Start Therapy Session**. Since vitals are normal and Rajesh has foot issues configured in DB, anxiety might be `LOW` but Kansya Thali will still be recommended! Verify this UI reflects perfectly.
5. Scroll horizontally on the Session screen to ensure music recommendations rendered properly from the API.
6. Verify the Library and History tabs. They should list items properly.
