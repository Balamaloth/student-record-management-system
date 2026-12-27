# Student Record Management System

A full-stack student record management application built with **Angular 21, Spring Boot 4, Spring Security, JWT authentication, and PostgreSQL**.

The application provides secure authentication and RESTful APIs for managing student records, including creating, viewing, searching, updating, and deleting student information.

**Repository:** [BalaMaloth/student-record-management-system](https://github.com/Balamaloth/student-record-management-system)

---

## Overview

The Student Record Management System is designed to simplify student data management through a responsive web interface backed by a secure REST API and a relational database.

The application follows a frontend–backend architecture with clear separation of responsibilities:

- **Frontend:** Handles user interaction, forms, validation, and API communication.
- **Backend:** Handles authentication, authorization, business logic, and REST API operations.
- **Database:** Stores user accounts and student records using PostgreSQL.

## Key Features

### Authentication and Security
- JWT-based authentication.
- Secure password hashing.
- Spring Security integration.
- Protected student management endpoints.
- Token-based authorization for API requests.

### Student Management
- Create new student records.
- View and retrieve student information.
- Update existing records.
- Delete student records.
- Search students by name, email, or course.
- Input validation and error handling.
- Duplicate email detection.

### Application Architecture
- Angular component-based frontend.
- Spring Boot layered backend architecture.
- RESTful API communication.
- Spring Data JPA for database operations.
- PostgreSQL relational database.
- Centralized exception handling.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Angular 21, TypeScript, HTML, CSS |
| Backend | Java 17, Spring Boot 4.2.1 |
| Security | Spring Security, JWT |
| Persistence | Spring Data JPA, Hibernate |
| Database | PostgreSQL 16 |
| API | REST, JSON |
| Build Tools | Maven, npm |
| Version Control | Git, GitHub |

## Architecture

```text
                 CLIENT
                    |
                    v
          Angular 21 Application
                    |
             HTTP / REST API
                    |
                    v
          Spring Boot Backend
                    |
          Spring Security + JWT
                    |
                    v
             Service Layer
                    |
                    v
          Spring Data JPA
                    |
                    v
             PostgreSQL
```

## Project Structure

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
│   │   │   │   │   ├── dto/
│   │   │   │   │   ├── entity/
│   │   │   │   │   ├── repository/
│   │   │   │   │   └── service/
│   │   │   │   ├── controller/
│   │   │   │   ├── entity/
│   │   │   │   ├── exception/
│   │   │   │   ├── repository/
│   │   │   │   └── service/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── auth/
│   │       ├── components/
│   │       │   ├── login/
│   │       │   ├── student-form/
│   │       │   └── student-list/
│   │       ├── models/
│   │       └── services/
│   ├── package.json
│   └── angular.json
│
├── database/
│   ├── schema.sql
│   ├── create-user.sql
│   └── remove-admin-role.sql
│
├── documentation/
│   ├── API-DOCUMENTATION.md
│   └── PROJECT-CHANGE-REPORT.md
│
├── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the application:

| Software | Required version |
|---|---|
| Java JDK | 17 or newer |
| Node.js | 22 |
| npm | 11 |
| PostgreSQL | 16 |
| Git | Latest stable version |

Verify your installations:

```bash
java -version
node -v
npm -v
psql --version
git --version
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Balamaloth/student-record-management-system.git

cd student-record-management-system
```

### 2. Database Configuration

Create a PostgreSQL database named:

```sql
CREATE DATABASE student_db;
```

Run the database scripts in the following order.

**Create the database schema:**

```bash
psql -U postgres -d student_db -f database/schema.sql
```

**Apply the user-role configuration:**

```bash
psql -U postgres -d student_db -f database/remove-admin-role.sql
```

**Create a login account if one does not already exist:**

```bash
psql -U postgres -d student_db -v email=you@example.com -v password=YourPassword -f database/create-user.sql
```

Replace the example email and password with your own credentials.

If using pgAdmin, execute the SQL scripts through its Query Tool. Follow the instructions in the SQL files, and never commit real passwords.

### 3. Backend Configuration

Navigate to the backend directory:

```powershell
cd backend
```

Configure the required environment variables in PowerShell:

```powershell
$env:DB_PASSWORD = "your-postgres-password"
```

Generate a secure JWT secret:

```powershell
$b = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
$env:JWT_SECRET = [Convert]::ToBase64String($b)
```

Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend will start at:

```text
http://localhost:8080
```

**Important:** The JWT secret must remain private. Changing it invalidates previously issued tokens. Do not commit database credentials or JWT secrets to GitHub.

### 4. Frontend Configuration

Open another terminal and navigate to the frontend directory:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm ci
```

Start the Angular development server:

```powershell
npm start
```

Open the application:

```text
http://localhost:4200
```

The frontend communicates with the Spring Boot backend through HTTP requests.

## REST API Documentation

**Base URL:**

```text
http://localhost:8080
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Authenticate a user and receive a JWT |

Example request:

```json
{
  "email": "you@example.com",
  "password": "YourPassword"
}
```

### Student Management

All student endpoints require a valid JWT access token.

Include the following HTTP header:

```http
Authorization: Bearer <your-jwt-token>
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students?q=text` | Search student records |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

### Student Request Example

```json
{
  "fullName": "Asha Rao",
  "age": 20,
  "gender": "Female",
  "course": "Java",
  "email": "asha@example.com",
  "phone": "9876543210",
  "marks": 88
}
```

### Validation Rules

- All student fields are required.
- Age must be between 16 and 100.
- Phone number must contain exactly 10 digits.
- Marks must be between 0 and 100.
- Duplicate student email addresses are rejected.

For detailed request and response information, see [`documentation/API-DOCUMENTATION.md`](documentation/API-DOCUMENTATION.md).

## Testing

### Backend Tests

Run from the backend directory:

```powershell
.\mvnw.cmd test
```

The backend tests require a running PostgreSQL database and the required environment variables.

### Frontend Tests

Run from the frontend directory:

```bash
npx ng test --watch=false
```

### Production Build

Build the Angular application:

```bash
npm run build
```

Build the Spring Boot application:

```powershell
.\mvnw.cmd clean package
```

## Configuration and Environment Variables

The backend uses environment variables to avoid hardcoding sensitive configuration.

| Variable | Description |
|---|---|
| `DB_PASSWORD` | PostgreSQL database password |
| `JWT_SECRET` | Secret used for JWT signing |
| `JWT_EXPIRATION` | JWT expiration duration in milliseconds |

A template is available in `.env.example`.

Spring Boot does not automatically load `.env` files. Configure the variables in your environment or hosting platform.

## Security Considerations

- Never commit database passwords or JWT secrets.
- Use HTTPS for production deployments.
- Keep secrets in environment variables or a secure secrets manager.
- Use strong passwords for database and application accounts.
- Restrict database network access.
- Protect API endpoints using authentication and authorization.

## Deployment

The application requires separate hosting for its frontend, backend, and database.

Planned deployment architecture:

| Component | Hosting |
|---|---|
| Angular frontend | Static hosting |
| Spring Boot backend | Java application hosting |
| PostgreSQL | Managed PostgreSQL hosting |

Deployment configuration and production URLs will be added once the deployment is completed and verified.

## Future Improvements

Potential enhancements include:

- Role-based administrative permissions.
- Pagination and advanced filtering.
- Dashboard analytics and student statistics.
- Improved automated integration testing.
- Docker-based application deployment.
- CI/CD pipeline using GitHub Actions.
- Production monitoring and logging.

## Author

**Bala Maloth**

Junior Full Stack Developer

- GitHub: [@Balamaloth](https://github.com/Balamaloth)
- LinkedIn: [Bala Maloth](https://linkedin.com/in/bala-maloth)

## License

This project is currently available as a public GitHub repository. No separate open-source license has been specified yet.

---

**Built with Java, Angular, Spring Boot, and PostgreSQL.**
