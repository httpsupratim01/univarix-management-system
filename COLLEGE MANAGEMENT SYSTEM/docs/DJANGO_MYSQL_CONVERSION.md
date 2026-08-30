# React + Django + MySQL Conversion

The project has been converted from PHP API endpoints to a Django backend.

## New Architecture

```text
React frontend
  -> Axios
  -> Django API
  -> MySQL database
```

The old PHP folder is still present as backup, but React now calls Django URLs.

## First-Time Setup

From the main VS Code folder:

```bash
npm run django:install
npm run django:migrate
npm run django:seed
```

Start backend:

```bash
npm run api
```

Start frontend in another terminal:

```bash
npm run dev
```

## MySQL Setup

Install/start MySQL, then create a database:

```sql
CREATE DATABASE college_management_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Set environment variables before running Django:

```bash
export MYSQL_DATABASE=college_management_system
export MYSQL_USER=root
export MYSQL_PASSWORD=your_mysql_password
export MYSQL_HOST=127.0.0.1
export MYSQL_PORT=3306
```

If `MYSQL_DATABASE` is not set, Django uses SQLite for local testing.

## Login Credentials

```text
Admin: supratim / Supratim@123
Faculty: tanuja / Tanuja@123
Student: deep / Deep@123
```

## Django Files

```text
backend_django/manage.py
backend_django/cms/settings.py
backend_django/cms/urls.py
backend_django/college_api/models.py
backend_django/college_api/views.py
backend_django/college_api/management/commands/seed_from_json.py
```

## React API File

```text
src/services/api.js
```

This now uses Django routes like:

```text
/auth/login/
/students/
/subjects/
/reports/students/
```
