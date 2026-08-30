# Univarix Management System

A full-stack college management system built with React, Django, and MySQL. The frontend is a Vite React app, and the backend is now a Django REST-style API configured for MySQL with a local SQLite fallback for quick testing.

## Features

- Role-based login for Admin, Faculty, and Student users
- Univarix purple and white UI with custom Univarix logo branding
- Admin dashboard with students, faculty, departments, courses, subjects, attendance, timetable, exams, results, fees, notices, events, assignments, materials, and reports
- Student profile module with edit support and profile photo add/change/delete
- 200 seeded student records across only these departments: CSE, CSE-AI, CSE-DS, EE, ME, CE, and PHD
- 200 seeded fee records with varied fee structures and payment statuses
- 42 seeded subjects, with 6 subjects for each department
- Django token login, role checks, CRUD endpoints, CORS support, and seeded demo data

## Demo Logins

| Role | Username | Password |
| --- | --- | --- |
| Admin | supratim | Supratim@123 |
| Faculty | tanuja | Tanuja@123 |
| Student | deep | Deep@123 |

## Run Locally

Install React dependencies:

```bash
npm install
```

Install Django dependencies:

```bash
npm run django:install
```

Create the database tables:

```bash
npm run django:migrate
```

Seed demo data:

```bash
npm run django:seed
```

Start Django in one VS Code terminal:

```bash
npm run api
```

Start React in another VS Code terminal:

```bash
npm run dev
```

Open the Vite URL shown in the React terminal. The frontend uses `VITE_API_BASE_URL` or falls back to `http://127.0.0.1:8000`.

## MySQL Setup

Create a MySQL database, then copy `backend_django/.env.example` to `backend_django/.env` and fill in your database credentials:

```bash
MYSQL_DATABASE=college_management
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_password
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
```

After that, run:

```bash
npm run django:migrate
npm run django:seed
```

If the MySQL variables are not set, Django uses `backend_django/db.sqlite3` so the app can still run immediately on your machine.
