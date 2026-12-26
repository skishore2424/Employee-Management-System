# Mini Employee Management System
React + Express + MySQL

## Requirements
Node.js 18 or newer, MySQL 8 (or MariaDB).

## 1. Database
From the backend folder, run:

    mysql -u root -p -e "source schema.sql"

Or open backend/schema.sql in MySQL Workbench and run it.

## 2. Backend (terminal 1)
Edit backend/.env and set DB_PASSWORD (do not commit this file to Git).

    cd backend
    npm install
    npm start

## 3. Frontend (terminal 2)

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

## Notes
- One attendance record per employee per date: UNIQUE KEY (employee_id, attendance_date).
- Deleting an employee also deletes their attendance records.
- Age must be 18 to 100.
- There is no login, so use it on your own computer only.
