import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Shell from './pages/Shell';
import AdminDashboard from './pages/admin/Dashboard';
import Students from './pages/admin/Students';
import Faculty from './pages/admin/Faculty';
import Departments from './pages/admin/Departments';
import Courses from './pages/admin/Courses';
import Subjects from './pages/admin/Subjects';
import AdminAttendance from './pages/admin/Attendance';
import AdminTimetable from './pages/admin/Timetable';
import Exams from './pages/admin/Exams';
import AdminResults from './pages/admin/Results';
import AdminFees from './pages/admin/Fees';
import AdminNotices from './pages/admin/Notices';
import AdminEvents from './pages/admin/Events';
import Reports from './pages/admin/Reports';
import FacultyDashboard from './pages/faculty/Dashboard';
import FacultyAttendance from './pages/faculty/Attendance';
import FacultyAssignments from './pages/faculty/Assignments';
import FacultyMaterials from './pages/faculty/Materials';
import FacultyStudents from './pages/faculty/Students';
import FacultyMarks from './pages/faculty/Marks';
import StudentDashboard from './pages/student/Dashboard';
import Profile from './pages/student/Profile';
import StudentAttendance from './pages/student/Attendance';
import StudentTimetable from './pages/student/Timetable';
import StudentResults from './pages/student/Results';
import StudentFees from './pages/student/Fees';
import StudentAssignments from './pages/student/Assignments';
import StudentMaterials from './pages/student/Materials';
import StudentNotices from './pages/student/Notices';
import StudentEvents from './pages/student/Events';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route element={<ProtectedRoute roles={['Admin']}><Shell /></ProtectedRoute>}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<Students />} />
        <Route path="/admin/faculty" element={<Faculty />} />
        <Route path="/admin/departments" element={<Departments />} />
        <Route path="/admin/courses" element={<Courses />} />
        <Route path="/admin/subjects" element={<Subjects />} />
        <Route path="/admin/attendance" element={<AdminAttendance />} />
        <Route path="/admin/timetable" element={<AdminTimetable />} />
        <Route path="/admin/exams" element={<Exams />} />
        <Route path="/admin/results" element={<AdminResults />} />
        <Route path="/admin/fees" element={<AdminFees />} />
        <Route path="/admin/notices" element={<AdminNotices />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/reports" element={<Reports />} />
      </Route>
      <Route element={<ProtectedRoute roles={['Faculty']}><Shell /></ProtectedRoute>}>
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/faculty/attendance" element={<FacultyAttendance />} />
        <Route path="/faculty/assignments" element={<FacultyAssignments />} />
        <Route path="/faculty/materials" element={<FacultyMaterials />} />
        <Route path="/faculty/students" element={<FacultyStudents />} />
        <Route path="/faculty/marks" element={<FacultyMarks />} />
      </Route>
      <Route element={<ProtectedRoute roles={['Student']}><Shell /></ProtectedRoute>}>
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<Profile />} />
        <Route path="/student/attendance" element={<StudentAttendance />} />
        <Route path="/student/timetable" element={<StudentTimetable />} />
        <Route path="/student/results" element={<StudentResults />} />
        <Route path="/student/fees" element={<StudentFees />} />
        <Route path="/student/assignments" element={<StudentAssignments />} />
        <Route path="/student/materials" element={<StudentMaterials />} />
        <Route path="/student/notices" element={<StudentNotices />} />
        <Route path="/student/events" element={<StudentEvents />} />
      </Route>
    </Routes>
  );
}
