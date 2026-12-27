# Change report (27 December 2026)

Source: `intern-P/student-management-github-upload` (the most recently edited copy, including its
uncommitted changes). The original archive and the GitHub repository were not modified.

## Already present in your uncommitted work (kept, not my changes)
ADMIN removed from `Role`, `AdminBootstrap.java` deleted, admin checks removed from the Angular
app, and database password and JWT secret read from environment variables.

## Problems found and fixed

| File | Problem (root cause) | Change | Tested |
|---|---|---|---|
| frontend/src/main.ts, app/root.ts (new), app/app.ts | Login page could not display: dashboard was the root component and there was no router outlet | New root with `<router-outlet>`; dashboard selector renamed to app-dashboard | Yes, unit test |
| frontend/src/app/auth/auth.interceptor.ts | Expired token left the user on a broken dashboard | 401 signs out and opens login | Yes, unit test |
| frontend/src/app/services/student.ts | Failed save showed no message | Error toast, including duplicate email | Duplicate case tested |
| frontend/src/app/*.spec.ts (4 files) | Tests were outdated; student-form.spec.ts held a copy of the component | Rewritten | 6 of 6 pass |
| backend/.../auth/config/SecurityConfig.java | No 401 entry point for requests without a token; /error was protected | Return 401; permit /error | **No** |
| backend/.../config/CorsConfig.java | Duplicated the CORS rules in SecurityConfig | Removed | **No** |
| backend/pom.xml | Unused OAuth2 resource server dependency | Removed | **No** |
| database/ (new) | No setup scripts; no way to create a login after AdminBootstrap was removed | schema, role migration, create-user | Yes, PostgreSQL 16 |
| README.md, documentation/, .env.example, .gitignore | Missing | Added | Run steps not tested end to end |
| backend/HELP.md, frontend/README.md | Generated boilerplate | Removed from package | Not applicable |

Layout: `backend/` and `frontend/` keep their paths. No dependency was added or upgraded.

## Test results
* Angular tests: 6 passed. Production build: succeeded.
* SQL scripts: ran on PostgreSQL 16, including a second run of schema.sql.
* Backend build and tests: **not run** (Maven Central was not reachable).
* Frontend to backend to database integration: **not run**.

## Remaining limitations
* The backend changes must be compiled and tested on your machine.
* "Added this month" on the dashboard stays 0 because students have no createdAt column.
* API URL and allowed CORS origins are fixed to localhost.
* No self-registration; logins are created with the SQL script.
* The only backend test is a context-load test.
