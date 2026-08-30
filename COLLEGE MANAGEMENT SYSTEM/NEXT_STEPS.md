# What To Do Next In VS Code

## 1. Start The Project

Open VS Code terminal:

```bash
npm run api
```

Open a second terminal:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## 2. First Thing To Study

Study these files first:

```text
src/pages/Login.jsx
src/context/AuthContext.jsx
src/services/api.js
api/auth/login.php
api/config/database.php
```

Understand how login works.

## 3. First Coding Task

Improve the Students module.

Do this:

```text
1. Open src/pages/admin/ManagementPage.jsx
2. Find the students schema
3. Add more fields to student form
4. Test add student
5. Test edit student
6. Test delete student
7. Run npm run build
```

## 4. Second Coding Task

Improve the Subjects page.

Do this:

```text
1. Open src/pages/admin/Subjects.jsx
2. Add course filter
3. Add semester filter
4. Test department filter
5. Run npm run build
```

## 5. Third Coding Task

Improve attendance.

Do this:

```text
1. Faculty selects department
2. Faculty selects course
3. Faculty selects semester
4. Faculty selects subject
5. Students appear automatically
6. Faculty marks present/absent
7. Save attendance
```

## 6. Rule For Every Change

After every major change, run:

```bash
npm run build
```

If build passes, continue.
