# PrimeTrade Dashboard Project

A full-stack web application built with **React.js**, **TailwindCSS**, and **Node.js/Express**, featuring JWT-based authentication, user profile management, and a notes dashboard with CRUD functionality.

---

## Table of Contents

- [Features](#features)  
- [Tech Stack](#tech-stack)  
- [Setup Instructions](#setup-instructions)  
- [Folder Structure](#folder-structure)  
- [API Endpoints](#api-endpoints)  
- [Future Improvements](#future-improvements)  

---

## Features

### Frontend
- React.js + Vite for fast and modern development.
- TailwindCSS for responsive UI.
- Protected routes (dashboard only accessible after login).
- Forms with validation (login, register, profile update, note CRUD).
- Notes dashboard with search, sorting, and CRUD operations.
- Edit user profile with name and password update.
- Logout functionality with JWT token removal.

### Backend
- Node.js + Express API server.
- MongoDB with Mongoose for data storage.
- JWT-based authentication middleware.
- Password hashing using `bcryptjs`.
- CRUD operations for notes.
- User profile fetch and update endpoints.
- CORS enabled for frontend-backend integration.

### Security & Scalability
- Passwords are hashed and never stored in plain text.
- JWT authentication to protect private routes.
- Modular code structure for easy scalability.
- Error handling and validation included.

---

## Tech Stack

**Frontend:**  
React.js, Vite, TailwindCSS, React Router, React Hot Toast, Lucide Icons

**Backend:**  
Node.js, Express.js, MongoDB, Mongoose, bcryptjs, JSON Web Token, CORS

**Dev Tools:**  
VSCode, Postman, Git, GitHub, npm

---

## Setup Instructions

### Backend
1. Navigate to backend folder:
cd backend
Install dependencies:


npm install
Create a .env file with:
PORT=5000
MONGO_URI=<your-mongodb-uri>
JWT_SECRET=<your-secret-key>
CLIENT_URL=http://localhost:5173

Run the server:
npm run dev
Frontend
Navigate to frontend folder:

cd frontend
Install dependencies:
npm install
Run the development server:


npm run dev
Open browser at http://localhost:5173


API Endpoints
Auth
POST /api/auth/register – Register a new user

POST /api/auth/login – Login user

User
GET /api/user/profile – Get current user profile (protected)

PUT /api/user/profile – Update user profile (protected)

Notes
GET /api/notes – Fetch all notes (protected)

POST /api/notes – Create a new note (protected)

PUT /api/notes/:id – Update a note by ID (protected)

DELETE /api/notes/:id – Delete a note by ID (protected)

Future Improvements
Add rich-text editor for notes.

Add user avatar/profile picture.

Implement dark/light theme toggle.

Add real-time collaboration on notes.

Deploy full-stack app on Vercel/Render.