# 4-8 Month Build Roadmap: Techno India University Management System

This roadmap is for building the project by yourself in VS Code with proper coding habits.

## Daily VS Code Workflow

Open the project folder:

```bash
cd "/Users/supratimdutta/Documents/Codex/College Management System"
code .
```

Run backend:

```bash
npm run api
```

Run frontend in another terminal:

```bash
npm run dev
```

Check build:

```bash
npm run build
```

Seed demo data:

```bash
npm run seed
```

## Month 1: Foundations

Goal: Understand and stabilize the project.

Learn:
- HTML, CSS, JavaScript basics
- React components, props, state, hooks
- React Router
- Axios API calls
- PHP basics
- JSON request/response
- MongoDB collections

Tasks:
- Understand `src/App.jsx`
- Understand `src/context/AuthContext.jsx`
- Understand `src/services/api.js`
- Understand `api/auth/login.php`
- Add comments in your notebook explaining login flow
- Make small UI changes safely
- Practice build after every change

You should be able to explain:

```text
Login page -> Axios -> PHP login API -> token -> dashboard route
```

## Month 2: Authentication And Layout

Goal: Make login, logout, protected routes, and layout production-like.

Frontend tasks:
- Improve login validation
- Add loading states
- Add error messages
- Make sidebar mobile-friendly
- Improve navbar and route protection
- Add role-based menu permissions

Backend tasks:
- Strengthen token validation
- Add better error handling
- Add required field validation
- Add user profile update API
- Add password change API

Files to focus on:

```text
src/pages/Login.jsx
src/context/AuthContext.jsx
src/components/ProtectedRoute.jsx
src/components/Sidebar.jsx
api/auth/login.php
api/auth/profile.php
api/config/database.php
```

## Month 3: Admin Core Modules

Goal: Build proper CRUD for college master data.

Modules:
- Departments
- Courses
- Subjects
- Faculty
- Students

Frontend tasks:
- Improve forms with proper select dropdowns
- Department dropdown in students/faculty/subjects
- Course dropdown filtered by department
- Better search and filters
- Pagination controls
- View details page for students and faculty

Backend tasks:
- Add validation per module
- Prevent duplicate student IDs
- Prevent duplicate subject codes
- Add delete safety checks

Important files:

```text
src/pages/admin/ManagementPage.jsx
src/pages/admin/Subjects.jsx
api/students
api/faculty
api/departments
api/courses
api/subjects
```

## Month 4: Attendance And Timetable

Goal: Build realistic academic operations.

Attendance tasks:
- Faculty selects department
- Select course
- Select semester
- Select subject
- Select date
- Show students automatically
- Mark present/absent
- Mark all present
- Save attendance
- Show attendance percentage
- Show low attendance warning

Timetable tasks:
- Admin creates timetable
- Student sees own timetable
- Faculty sees assigned timetable
- Add day/time/room filters

Backend tasks:
- Create attendance save API
- Prevent duplicate attendance for same date/subject
- Calculate attendance percentage server-side

## Month 5: Exams, Results, And Fees

Goal: Build the high-value college modules.

Exams:
- Create exam schedule
- Publish exam timetable
- Filter by course/semester

Results:
- Faculty enters marks
- Auto-calculate total
- Auto-calculate grade
- Auto-calculate pass/fail
- Student views semester-wise results

Fees:
- Create student fee structure
- Track paid/due amount
- Payment history
- Receipt page
- Print receipt

Backend tasks:
- Add marks validation
- Add fee calculations server-side
- Add receipt endpoint

## Month 6: Student And Faculty Portals

Goal: Make it useful for real users.

Student portal:
- Profile
- Attendance
- Timetable
- Results
- Fees
- Assignments
- Study materials
- Notices
- Events

Faculty portal:
- Assigned subjects
- Assigned classes
- Mark attendance
- Upload assignments
- Upload materials
- Enter marks
- View students

Frontend tasks:
- Replace generic pages with customized dashboards
- Add cards, progress bars, status labels
- Improve mobile layout

## Month 7: Reports, Uploads, And Admin Tools

Goal: Add management-level features.

Reports:
- Student reports
- Attendance reports
- Result reports
- Fee reports
- Department filters
- Date filters
- Export CSV/PDF

Uploads:
- Assignment files
- Study materials
- Notice attachments
- Event images

Admin tools:
- Manage users
- Reset passwords
- Activity logs
- System settings

## Month 8: Production Quality

Goal: Make it ready for real deployment.

Security:
- Move secrets to `.env`
- Use real JWT or secure sessions
- Add password reset flow
- Add rate limiting
- Add role checks on every API
- Sanitize all input

Testing:
- Test every login role
- Test every form
- Test mobile screens
- Test invalid data
- Test API errors

Deployment:
- Use real MongoDB
- Configure Apache/Nginx for PHP
- Build React using `npm run build`
- Serve frontend build
- Configure backups
- Add admin documentation

## Best Coding Order

Build in this order:

```text
1. Database collections
2. PHP API
3. Axios service
4. React page
5. Form validation
6. Table/search/filter
7. Role permissions
8. Testing
9. UI polish
```

Do not start with UI only. Always connect UI to API.

## Weekly Routine

Every week:
- Pick 1 module
- Build backend first
- Test API with curl/Postman
- Build React page
- Test with real data
- Fix responsive layout
- Write what you completed

## What To Learn Next

Priority list:

```text
1. JavaScript ES6
2. React hooks
3. React Router
4. Axios
5. PHP arrays and JSON
6. REST API design
7. MongoDB CRUD
8. Authentication and authorization
9. Form validation
10. Deployment
```

## Final Target

By the end, you should have:

- Clean React frontend
- PHP REST API
- MongoDB database
- Role-based login
- Admin portal
- Faculty portal
- Student portal
- Reports
- Uploads
- Production deployment guide

Build slowly, test often, and keep the code understandable.
