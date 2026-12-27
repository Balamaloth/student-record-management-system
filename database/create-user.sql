-- Creates a login with a BCrypt password hash. Run with psql:
--   psql -U postgres -d student_db -v email=you@example.com -v password=YourPassword -f database/create-user.sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO app_users (email, password, role, created_at)
VALUES (lower(:'email'), crypt(:'password', gen_salt('bf', 10)), 'USER', CURRENT_TIMESTAMP);
