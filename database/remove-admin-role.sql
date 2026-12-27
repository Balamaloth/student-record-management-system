-- For an existing database: the backend now knows only the USER role.
-- A row still marked ADMIN would fail to load, so convert it before starting the app.
UPDATE app_users SET role = 'USER' WHERE role <> 'USER';
