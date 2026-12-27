# Student Management System

Angular 21 frontend, Spring Boot backend (JWT login), PostgreSQL database.

## Requirements
JDK 17 or newer, Node.js 22, npm 11, PostgreSQL 16.

## 1. Database
Create the database `student_db`, then from the project folder:

    psql -U postgres -d student_db -f database/schema.sql
    psql -U postgres -d student_db -f database/remove-admin-role.sql
    psql -U postgres -d student_db -v email=you@example.com -v password=YourPassword -f database/create-user.sql

In pgAdmin, run the first two files in the Query Tool. For the third, replace `:'email'` and
`:'password'` with quoted values, and do not save the file with your password in it.
Skip the third command if your login already exists.

## 2. Backend (PowerShell)

    cd backend
    $env:DB_PASSWORD = "your-postgres-password"
    $b = New-Object byte[] 32
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
    $env:JWT_SECRET = [Convert]::ToBase64String($b)
    .\mvnw.cmd spring-boot:run

On Linux or macOS use `export` and `./mvnw spring-boot:run`. The API runs on port 8080.
The database URL and user are in `src/main/resources/application.properties`.
A new JWT secret signs everyone out.

## 3. Frontend

    cd frontend
    npx npm@11.6.2 ci
    npm start

Open http://localhost:4200.

## Tests
Frontend: `npx ng test --watch=false`. Backend: `.\mvnw.cmd test` (needs the database and the two variables).
