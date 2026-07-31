<<<<<<< HEAD
# CampusProfile

=======
>>>>>>> 743d4d2c9b00149c5846d2c47e2be755bc513f59
CampusProfile is a student registration and profile management web application built with React on the frontend and Express on the backend.

## Features
- Student registration form
- Student profile/dashboard views
- Responsive layout for desktop and mobile screens
- Backend API for creating and retrieving student records

## Tech Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express
- Styling: Custom CSS

## Project Structure
- `FrontEnd/` – React frontend application
- `Backend/` – Express backend server and API routes

## Getting Started

### Frontend
```bash
cd FrontEnd
npm install
npm run dev
```

### Backend
```bash
cd Backend
npm install
node server.js
```

## API Endpoints
- `POST /api/createstudentprofile` – create a new student account
- `GET /api/students` – retrieve all registered students

## Notes
- The current backend stores data in memory.
- Data will reset when the server restarts.

## Author
CampusProfile Project
