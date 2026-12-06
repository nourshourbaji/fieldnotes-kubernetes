# Fieldnotes – simple signup / login / logout

React (Vite) + Node/Express + PostgreSQL.
Pages: Sign up (/signup), Log in (/login), Welcome (/welcome, only when logged in). Logout button on the Welcome page.

## 1. Database (Windows)
    docker run --name fieldnotes-db -e POSTGRES_PASSWORD=secret -e POSTGRES_DB=fieldnotes -p 5432:5432 -d postgres:16
(or install PostgreSQL for Windows and create a database named `fieldnotes`)

## 2. Backend (PowerShell)
    cd backend
    copy .env.example .env
    npm install
    npm start        # http://localhost:5000

## 3. Frontend (second PowerShell window)
    cd frontend
    npm install
    npm run dev      # http://localhost:5173

## API
POST /api/auth/signup | POST /api/auth/login | POST /api/auth/logout | GET /api/auth/me | GET /api/health
