# CampusProfile

CampusProfile is a student registration and profile management web application. Students can register, create a profile, and view their dashboard. It is built with React on the frontend and a Node.js and Express API on the backend, with MongoDB for data storage.

## Features

- Student registration form with validation
- Student profile and dashboard views
- Responsive layout for desktop and mobile screens
- REST API for creating and retrieving student records
- Password hashing with bcrypt and authentication with JWT

## Tech Stack

- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT, bcrypt

## Project Structure

- `FrontEnd/` - React frontend application
- `Backend/` - Express backend server, organised into Config, Middleware, Models, controllers and routes

## Getting Started

### Backend

```bash
cd Backend
npm install
npm run dev
```

Create a `.env` file in the `Backend` folder with your MongoDB connection string and JWT secret before starting the server.

### Frontend

```bash
cd FrontEnd
npm install
npm run dev
```

## API Endpoints

- `POST /api/createstudentprofile` - create a new student account
- `GET /api/students` - retrieve all registered students

## Author

Built by [Oladipo Bukayomi Paul](https://github.com/hollops), Computer Science student at Ladoke Akintola University of Technology (LAUTECH), Nigeria.
