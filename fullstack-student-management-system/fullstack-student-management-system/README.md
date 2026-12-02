# Full Stack Student Management System (React.js + Node.js + Express.js + MySQL)

A complete end-to-end **Student Management System** integrating a **React.js (Vite)** frontend with a **Node.js / Express.js** REST API and **MySQL** relational database. Supports full CRUD operations, live search, department filtering, form validation, and error handling.

## Project Structure
```text
fullstack-student-management-system/
├── backend/                  # Node.js + Express + MySQL REST API
│   ├── server.js
│   ├── db.js
│   ├── schema.sql
│   ├── .env.example
│   └── package.json
└── frontend/                 # React.js (Vite) Single Page Application
    ├── src/
    │   ├── components/
    │   │   ├── StudentForm.jsx
    │   │   ├── StudentList.jsx
    │   │   └── StudentCard.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## How to Run Locally

### 1. Start the Backend (Port 5000)
1. Ensure your local MySQL server is running.
2. Open a terminal in `backend/`:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```
   *(Update `DB_PASSWORD` in `backend/.env` with your local MySQL password.)*
3. Start the Express server:
   ```bash
   npm start
   ```
   The backend automatically creates `student_management_db` and the `students` table on startup.

### 2. Start the Frontend (Port 5173)
1. Open a second terminal in `frontend/`:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Open `http://localhost:5173` in your browser. All API calls (`/api/students`) proxy seamlessly to `http://localhost:5000`.
