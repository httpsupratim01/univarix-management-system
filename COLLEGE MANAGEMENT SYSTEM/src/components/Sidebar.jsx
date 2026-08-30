import { NavLink } from 'react-router-dom';
import { BookOpen, CalendarDays, ClipboardCheck, FileText, GraduationCap, LayoutDashboard, LibraryBig, LogOut, Megaphone, ReceiptText, School, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = {
  Admin: [
    ['Dashboard', '/admin', LayoutDashboard], ['Students', '/admin/students', GraduationCap], ['Faculty', '/admin/faculty', Users],
    ['Departments', '/admin/departments', School], ['Courses', '/admin/courses', BookOpen], ['Subjects', '/admin/subjects', LibraryBig],
    ['Attendance', '/admin/attendance', ClipboardCheck], ['Timetable', '/admin/timetable', CalendarDays], ['Exams', '/admin/exams', FileText],
    ['Results', '/admin/results', FileText], ['Fees', '/admin/fees', ReceiptText], ['Notices', '/admin/notices', Megaphone],
    ['Events', '/admin/events', CalendarDays], ['Reports', '/admin/reports', FileText],
  ],
  Faculty: [
    ['Dashboard', '/faculty', LayoutDashboard], ['Attendance', '/faculty/attendance', ClipboardCheck], ['Assignments', '/faculty/assignments', FileText],
    ['Materials', '/faculty/materials', LibraryBig], ['Students', '/faculty/students', GraduationCap], ['Marks', '/faculty/marks', FileText],
  ],
  Student: [
    ['Dashboard', '/student', LayoutDashboard], ['Profile', '/student/profile', GraduationCap], ['Attendance', '/student/attendance', ClipboardCheck],
    ['Timetable', '/student/timetable', CalendarDays], ['Results', '/student/results', FileText], ['Fees', '/student/fees', ReceiptText],
    ['Assignments', '/student/assignments', FileText], ['Materials', '/student/materials', LibraryBig], ['Notices', '/student/notices', Megaphone],
    ['Events', '/student/events', CalendarDays],
  ],
};

export default function Sidebar({ role, open }) {
  const { logout, user } = useAuth();

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-top">
        <div className="brand">
          <img className="brand-mark" src="/univarix-logo.svg" alt="Univarix" />
          <div><strong>Univarix</strong><span>University management system</span></div>
        </div>
        <div className="sidebar-section-label">Navigation</div>
        <div className="sidebar-links">
          {links[role]?.map(([label, to, Icon]) => (
            <NavLink key={to} to={to} end={to === `/${role.toLowerCase()}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </div>
      </div>
      <div className="sidebar-footer">
        <div className="signed-in">
          <span>{user?.name?.slice(0, 1) || role?.slice(0, 1)}</span>
          <div><strong>{user?.name || role}</strong><small>{role}</small></div>
        </div>
        <button className="sidebar-logout" onClick={logout}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
}
