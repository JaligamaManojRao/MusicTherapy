# Personalized Music Intervention for Chronic Disease Management using Kansya Thali

A healthcare system with a rule-based anxiety-scoring engine that:
1. Collects real-time physiological data from IoT sensors.
2. Analyzes anxiety levels using a multi-parameter scoring algorithm.
3. Recommends personalized therapeutic music via the Spotify Web API.
4. Suggests Kansya Thali (traditional foot massage) therapy when indicated by patient history or active stress parameters.
5. Provides a Mobile Frontend App for patient therapy progression.
6. Stores all physiological records and sessions in a highly structured MySQL database.

## 🎓 Academic Project Info
**Team**: Om Gohel (A2-31), Manoj Rao Jaligama (A2-33), Heramb Ghanekar (A2-39)
**Guide**: Prof. Swati Shinde
**Institution**: K.J. Somaiya Institute of Technology, Mumbai
**Course**: Semester VII (Major Project A) - Academic Year 2025-26

## 🏗️ System Architecture
- **Frontend App**: React Native (Expo SDK 54, React Navigation)
- **Backend API**: Python 3.9+ with FastAPI (Uvicorn, Pydantic, SQLAlchemy)
- **Database**: MySQL 8.0+
- **Recommendation Engine**: Rules-based Vital Scoring + Content-based filtering via Spotify API 

## 📋 Table of Contents & Guidelines
Check out the provided sub-documents for a step-by-step setup and demo procedures:
1. **[Setup & Installation Guide](./SETUP_GUIDE.md)**: Detailed commands for starting on Mac.
2. **[API Documentation](./API_DOCUMENTATION.md)**: Explore the different custom-made router endpoints.
3. **Postman collection**: import `postman/MusicTherapy.postman_collection.json` and `postman/MusicTherapy.local.postman_environment.json`, then run the folders top to bottom (IDs are passed between requests automatically).
4. **[Functional Testing Guide](./TESTING_GUIDE.md)**: Use as a presentation script to demonstrate real-time workflow safely.

## 🚀 Key Technical Highlights
- **Scalable ORM Setup**: Utilized SQLAlchemy 2.0 with Cascading logic across 8 unique relational tables.
- **RESTful Compliance**: Integrated Pydantic data schemas correctly, throwing exact HTTP validations automatically.
- **Native UI/UX Excellence**: Built fully dynamic screens on React Native complete with Pull-to-Refresh hooks, linear gradients, and clean icon tracking.
- **Advanced Mock Logic**: Seamless simulated mock vitals algorithm that maps directly into the backend anxiety engine and translates flawlessly through the mobile UI interface without relying heavily on embedded external sensors for basic presentation scopes.
