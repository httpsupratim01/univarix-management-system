# Full-Stack Web Build Guide: Techno India University Management System

Use this guide in VS Code while building the project yourself.

## 1. Run The Project

Backend terminal:

```bash
npm run api
```

Frontend terminal:

```bash
npm run dev
```

Browser:

```text
http://localhost:5173
```

## 2. Main Architecture

```text
React page
  -> Axios service
  -> PHP REST API
  -> database layer
  -> JSON demo store or MongoDB
```

React should never connect directly to MongoDB.

## 3. Build Order For Every Module

Always build in this order:

```text
1. Decide fields
2. Add demo data/database collection
3. Create PHP API
4. Add Axios service call
5. Create React page
6. Add form
7. Add table
8. Add search/filter
9. Add validation
10. Test build
```

## 4. Important Files To Study First

```text
src/pages/Login.jsx
src/context/AuthContext.jsx
src/services/api.js
src/App.jsx
src/components/Sidebar.jsx
src/pages/admin/ManagementPage.jsx
api/config/database.php
api/auth/login.php
api/data/store.json
```

## 5. React API Service Pattern

File:

```text
src/services/api.js
```

Code pattern:

```js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const listRecords = (module) => api.get(`/${module}/read.php`);
export const createRecord = (module, payload) => api.post(`/${module}/create.php`, payload);
export const updateRecord = (module, id, payload) => api.put(`/${module}/update.php?id=${id}`, payload);
export const deleteRecord = (module, id) => api.delete(`/${module}/delete.php?id=${id}`);
```

## 6. PHP API Pattern

For one module like students:

```text
api/students/create.php
api/students/read.php
api/students/update.php
api/students/delete.php
```

Each file can call the generic CRUD handler:

```php
<?php
require_once __DIR__ . '/../config/database.php';
crud_endpoint('students');
```

Read-only for multiple roles:

```php
<?php
require_once __DIR__ . '/../config/database.php';
crud_endpoint('students', ['Admin', 'Faculty', 'Student']);
```

## 7. Authentication Coding Flow

Frontend login:

```js
async function submit(e) {
  e.preventDefault();
  const loggedIn = await signIn(form);
  navigate(`/${loggedIn.role.toLowerCase()}`);
}
```

Auth context:

```js
async function signIn(credentials) {
  const { data } = await loginRequest(credentials);
  localStorage.setItem('cms_token', data.data.token);
  localStorage.setItem('cms_user', JSON.stringify(data.data.user));
  setUser(data.data.user);
  setNotice('Login successful');
  return data.data.user;
}
```

PHP login:

```php
foreach (list_records('users') as $user) {
    if (strtolower($user['email']) === $email &&
        $user['role'] === $role &&
        password_verify($password, $user['password'])) {
        unset($user['password']);
        respond(true, 'Login successful', [
            'user' => $user,
            'token' => token_for($user)
        ]);
    }
}
```

## 8. Students Module Fields

Use these fields:

```js
[
  'studentId',
  'fullName',
  'email',
  'phone',
  'department',
  'course',
  'semester',
  'year',
  'status'
]
```

Student object:

```json
{
  "studentId": "STU1001",
  "fullName": "Aarav Das",
  "email": "student@college.com",
  "phone": "9870000137",
  "department": "CSE",
  "course": "B.Tech CSE Core",
  "semester": 1,
  "year": 2026,
  "status": "Active"
}
```

## 9. Subjects Department Filter

State:

```js
const [selectedDepartment, setSelectedDepartment] = useState('All');
```

Filter:

```js
const filteredRows = selectedDepartment === 'All'
  ? rows
  : rows.filter((subject) => subject.department === selectedDepartment);
```

Dropdown:

```jsx
<select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)}>
  <option value="All">All Departments</option>
  <option value="CSE">CSE Core</option>
  <option value="CSE-AI">CSE AI</option>
  <option value="CSE-DS">CSE Data Science</option>
  <option value="EE">Electrical</option>
  <option value="ME">Mechanical</option>
  <option value="CE">Civil</option>
  <option value="PHD">Doctorate</option>
</select>
```

## 10. Attendance Module Plan

Attendance flow:

```text
Admin/Faculty selects department
Select course
Select semester
Select subject
Students appear
Mark Present/Absent
Save attendance
```

Attendance record:

```json
{
  "attendanceId": "ATT1001",
  "studentId": "STU1001",
  "studentName": "Aarav Das",
  "subject": "Data Structures",
  "date": "2026-08-28",
  "status": "Present",
  "course": "B.Tech CSE Core",
  "semester": 2
}
```

## 11. Fees Module Plan

Fee record:

```json
{
  "feeId": "FEE1001",
  "studentId": "STU1001",
  "studentName": "Aarav Das",
  "course": "B.Tech CSE Core",
  "semester": 1,
  "feeType": "Tuition Fee",
  "totalAmount": 95000,
  "paidAmount": 50000,
  "dueAmount": 45000,
  "paymentStatus": "Partially Paid"
}
```

Calculation:

```js
const dueAmount = totalAmount - paidAmount;
const paymentStatus = dueAmount === 0
  ? 'Paid'
  : paidAmount === 0
    ? 'Pending'
    : 'Partially Paid';
```

## 12. Results Module Plan

Result record:

```json
{
  "studentId": "STU1001",
  "subject": "Data Structures",
  "internalMarks": 25,
  "theoryMarks": 60,
  "practicalMarks": 0,
  "totalMarks": 85,
  "grade": "A",
  "resultStatus": "Pass"
}
```

Grade function:

```js
function getGrade(total) {
  if (total >= 90) return 'A+';
  if (total >= 80) return 'A';
  if (total >= 70) return 'B+';
  if (total >= 60) return 'B';
  if (total >= 50) return 'C';
  if (total >= 40) return 'D';
  return 'F';
}
```

## 13. How To Add A New Module

Example: Library.

Create API files:

```text
api/library/create.php
api/library/read.php
api/library/update.php
api/library/delete.php
```

Add collection key in `api/config/database.php`:

```php
'library' => 'bookId'
```

Add React page:

```jsx
import ManagementPage from './ManagementPage';

export default function Library() {
  return <ManagementPage module="library" title="Library" />;
}
```

Add route in `src/App.jsx`:

```jsx
<Route path="/admin/library" element={<Library />} />
```

Add sidebar link in `src/components/Sidebar.jsx`.

## 14. Monthly Learning Plan

Month 1:

```text
React basics, PHP basics, login flow, route flow
```

Month 2:

```text
Students, departments, courses, subjects CRUD
```

Month 3:

```text
Attendance and timetable
```

Month 4:

```text
Exams, results, fees
```

Month 5:

```text
Assignments, materials, notices, events
```

Month 6:

```text
Reports, dashboard charts, exports
```

Month 7:

```text
Security, validation, permissions, file uploads
```

Month 8:

```text
Testing, deployment, documentation, polishing
```

## 15. Testing Checklist

After every change:

```bash
npm run build
```

Test manually:

```text
Login works
Admin pages open
Add works
Edit works
Delete works
Search works
Filter works
Mobile screen works
API does not show errors
```

## 16. Your Next Coding Task

Build Students module properly:

```text
1. Add department dropdown
2. Add course dropdown
3. Add semester dropdown
4. Add student details modal
5. Add PHP validation
6. Test 200 students
7. Run npm run build
```
