# Student Management System

A full-stack Student Management System built with **Angular, Spring Boot, Spring Security, JWT Authentication, and PostgreSQL**. The application provides secure authentication and CRUD operations for managing student records through a responsive web interface.

**Live Application:** https://student-record-management-system-sand.vercel.app/

**Backend API:** https://student-record-management-system-2ug5.onrender.com

**Repository:** https://github.com/Balamaloth/student-record-management-system

---

## 1. Project Overview

The Student Management System is a full-stack web application designed to manage student information through a centralized database.

The application follows a client-server architecture:

- Angular provides the frontend user interface.
- Spring Boot exposes REST APIs and handles business logic.
- Spring Security manages authentication and authorization.
- JWT provides stateless authentication.
- PostgreSQL stores user accounts and student records.
- Render hosts the backend and PostgreSQL database.
- Vercel hosts the Angular frontend.

### Core Features

- User authentication with email and password.
- JWT-based session management.
- Protected student management endpoints.
- Add new student records.
- View student records.
- Update existing student records.
- Delete student records.
- Duplicate email validation.
- Dashboard and activity notifications.
- Centralized cloud database.
- Responsive frontend interface.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 21 |
| Language | TypeScript |
| Styling | CSS / HTML |
| Backend | Java 17 |
| Framework | Spring Boot 4.2.1 |
| Security | Spring Security |
| Authentication | JWT |
| Database | PostgreSQL 16 |
| ORM | Spring Data JPA / Hibernate |
| Build Tool | Maven |
| Frontend Build | Angular CLI / npm |
| Version Control | Git |
| Source Hosting | GitHub |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Render PostgreSQL |

## 3. System Architecture

```text
                 USER
                   |
                   v
          Angular Frontend
                Vercel
                   |
              HTTPS / REST
                   |
                   v
          Spring Boot Backend
                Render
                   |
          Spring Security + JWT
                   |
                   v
             Spring Data JPA
                   |
                   v
             PostgreSQL
                Render
                   |
                   v
          app_users / students
```

All users connect to the same deployed backend and PostgreSQL database. Successfully saved records are shared across authorized users.

## 4. Repository Structure

```text
student-record-management-system/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/studentapp/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── config/
│   │   │   │   │   ├── controller/
│   │   │   │   │   ├── service/
│   │   │   │   │   └── ...
│   │   │   │   └── ...
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── Dockerfile
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── auth/
│   │       ├── components/
│   │       ├── models/
│   │       ├── services/
│   │       ├── app.routes.ts
│   │       └── ...
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
│
├── database/
│
├── documentation/
│
├── .env.example
├── .gitignore
└── README.md
```

*Note: The tree illustrates the main project organization; individual files may differ as the project evolves.*

## 5. Prerequisites

Install the following tools before running the project locally:

- Java Development Kit (JDK) 17
- Node.js and npm
- Angular CLI
- PostgreSQL 16
- pgAdmin 4
- Git
- Visual Studio Code or IntelliJ IDEA

Verify installations:

```bash
java -version
node -v
npm -v
git --version
```

Verify Maven through the project wrapper:

```bash
cd backend
./mvnw -version
```

On Windows PowerShell:

```powershell
.\mvnw.cmd -version
```

## 6. Clone the Repository

```bash
git clone https://github.com/Balamaloth/student-record-management-system.git

cd student-record-management-system
```

## 7. Database Configuration

The application uses PostgreSQL as its persistent data store.

### Create a local database

Open pgAdmin or PostgreSQL Query Tool and execute:

```sql
CREATE DATABASE student_db;
```

The backend uses Hibernate schema management to create/update the required application tables.

The deployed Render database contains:

```text
student_db_dire
    |
    └── public
         |
         ├── app_users
         └── students
```

### Database configuration

The backend uses environment variables instead of hardcoding database credentials.

```properties
spring.application.name=student-management-system

spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

app.jwt.secret=${JWT_SECRET}
app.jwt.expiration=${JWT_EXPIRATION:86400000}
```

For a local PostgreSQL installation, configure:

```text
DB_URL=jdbc:postgresql://localhost:5432/student_db
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_secure_secret
JWT_EXPIRATION=86400000
```

Never commit actual database credentials or JWT secrets to GitHub.

## 8. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

### Build the backend

Windows:

```powershell
.\mvnw.cmd clean package
```

Linux / macOS:

```bash
./mvnw clean package
```

### Run the backend

Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Linux / macOS:

```bash
./mvnw spring-boot:run
```

Backend local URL:

```text
http://localhost:8080
```

The backend exposes REST API endpoints. The root URL does not provide a frontend page.

## 9. Frontend Setup

Open a new terminal.

Navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the Angular development server:

```bash
npm start
```

If the start script is not configured:

```bash
npx ng serve
```

Frontend local URL:

```text
http://localhost:4200
```

### Production build

```bash
npm run build
```

The production build output is generated under:

```text
frontend/dist/student-management-ui/
```

## 10. API Configuration

The Angular application communicates with the deployed Spring Boot backend.

Production backend:

```text
https://student-record-management-system-2ug5.onrender.com
```

Authentication API:

```text
POST /api/auth/login
```

Student API routes:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Retrieve students |
| POST | `/api/students` | Create student |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |

Protected API requests use the JWT authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The login response contains the authentication token and user information.

## 11. Security Configuration

The backend uses Spring Security and JWT authentication.

Security implementation includes:

- Stateless authentication.
- Password hashing using BCrypt.
- JWT-based authorization.
- Protected student endpoints.
- Public authentication endpoint.
- CORS configuration for frontend communication.
- Unauthorized request handling.

The backend CORS configuration allows the production Vercel frontend and configured local development origins.

Production frontend origin:

```text
https://student-record-management-system-sand.vercel.app
```

Do not expose passwords, JWT secrets, or database URLs in public repositories.

## 12. Deployment Configuration

### Frontend — Vercel

Repository:

```text
Balamaloth/student-record-management-system
```

Configuration:

| Setting | Value |
|---|---|
| Framework | Angular |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist/student-management-ui` |
| Install Command | `npm install` |
| Branch | `main` |

Production URL:

https://student-record-management-system-sand.vercel.app/

### Backend — Render

Configuration:

| Setting | Value |
|---|---|
| Service Type | Web Service |
| Repository | GitHub |
| Branch | `main` |
| Runtime | Docker |
| Root Directory | `backend/` |
| Dockerfile | `Dockerfile` |
| Port | `8080` |

Backend URL:

https://student-record-management-system-2ug5.onrender.com

### Backend environment variables

Configure these in Render → Backend Service → Environment:

```text
DB_URL
DB_USERNAME
DB_PASSWORD
JWT_SECRET
JWT_EXPIRATION
```

Example non-secret values:

```text
DB_URL=jdbc:postgresql://YOUR_INTERNAL_HOST:5432/student_db_dire
DB_USERNAME=YOUR_DATABASE_USERNAME
JWT_EXPIRATION=86400000
```

Use the actual internal database connection details from Render. Never publish the actual password or JWT secret.

### PostgreSQL — Render

Database configuration:

| Setting | Value |
|---|---|
| Database | `student_db_dire` |
| PostgreSQL Version | 16 |
| Region | Oregon (US West) |
| Port | `5432` |

The backend and database communicate through Render's internal network.

## 13. Database Verification Using pgAdmin

To inspect student records:

1. Open pgAdmin.
2. Connect to the Render PostgreSQL server.
3. Expand `Databases`.
4. Open `student_db_dire`.
5. Expand `Schemas → public → Tables`.
6. Right-click `students`.
7. Select `View/Edit Data → All Rows`.

Alternatively, execute:

```sql
SELECT *
FROM students
ORDER BY id DESC;
```

To inspect registered users:

```sql
SELECT id, email, role, created_at
FROM app_users
ORDER BY id DESC;
```

Do not select or expose the password column.

## 14. Git Commands and Deployment Workflow

Check the current branch and working tree:

```bash
git status
```

Add changes:

```bash
git add .
```

Commit:

```bash
git commit -m "describe your changes"
```

Push to GitHub:

```bash
git push origin main
```

The configured hosting services automatically deploy changes from the `main` branch.

Recent deployment milestones:

```text
0c5a3d7 - fix: allow Vercel frontend through CORS
4d34239 - fix: connect frontend to deployed backend
```

After pushing changes:

1. Verify the Render backend deployment.
2. Verify the Vercel frontend deployment.
3. Test authentication.
4. Test student CRUD operations.
5. Verify database records using pgAdmin.

## 15. Testing

Run backend tests:

```bash
cd backend
```

Windows:

```powershell
.\mvnw.cmd test
```

Linux / macOS:

```bash
./mvnw test
```

Run frontend tests:

```bash
cd frontend
npm test
```

Create a production frontend build:

```bash
npm run build
```

## 16. Troubleshooting

| Problem | Possible solution |
|---|---|
| Cannot connect to backend | Verify backend deployment and frontend API URL |
| Invalid email or password | Verify that the account exists and password is correct |
| CORS error | Verify allowed frontend origins in SecurityConfig |
| Database connection failure | Check Render database credentials and connection URL |
| No tables visible in pgAdmin | Refresh Tables and verify the selected database |
| Unauthorized API request | Check JWT token and authentication status |
| Vercel 404 | Verify deployment status and project output directory |
| Slow first backend request | Check whether the Render free service is waking from inactivity |

## 17. Demo Login Credentials

The following are sample credentials for demonstration only. They must correspond to an account actually created in the deployed database.

```text
Email: bala@gmail.com
Password: root
```

**Security:** Do not use `root` as a production password. If these are the actual credentials of a live account, change the password before sharing the README publicly.

## 18. Important Security Practices

- Store secrets in environment variables.
- Never commit `.env` files containing credentials.
- Use BCrypt for password storage.
- Use HTTPS for production communication.
- Protect all student management endpoints.
- Validate incoming API requests.
- Restrict database access to trusted services.
- Avoid publishing personal student information.
- Use strong passwords for application accounts.
- Rotate exposed database credentials.

## 19. Future Improvements

Potential enhancements:

- Role-based administrator and staff permissions.
- Student search, sorting, and pagination.
- Export student records to Excel and PDF.
- Student profile management.
- Audit logging.
- Improved automated integration tests.
- Password reset functionality.
- Centralized application monitoring.

## 20. Author

**Balakrishna Maloth**

Junior Full Stack Developer

- GitHub: https://github.com/Balamaloth
- LinkedIn: https://linkedin.com/in/bala-maloth

---

**Project:** Student Management System  
**Architecture:** Angular + Spring Boot + PostgreSQL  
**Deployment:** Vercel + Render  
**Repository:** GitHub

