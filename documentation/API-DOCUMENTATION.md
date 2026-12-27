# API (base URL http://localhost:8080)

## POST /api/auth/login
Body `{"email":"you@example.com","password":"..."}`
200 `{"token":"...","email":"...","role":"USER"}`; 401 for wrong credentials; 400 for invalid input.

## Students
All require `Authorization: Bearer <token>`; without a valid token the response is 401.

| Method | Path | Result |
|---|---|---|
| GET | /api/students?q=text | 200 list; q optionally searches name, email, course |
| GET | /api/students/{id} | 200, or 404 |
| POST | /api/students | 201, 400 (validation), 409 (duplicate email) |
| PUT | /api/students/{id} | 200, 400, 404, 409 |
| DELETE | /api/students/{id} | 204, or 404 |

Body for POST and PUT:

    {"fullName":"Asha Rao","age":20,"gender":"Female","course":"Java",
     "email":"asha@example.com","phone":"9876543210","marks":88}

Rules: all fields required, age 16 to 100, phone exactly 10 digits, marks 0 to 100.
