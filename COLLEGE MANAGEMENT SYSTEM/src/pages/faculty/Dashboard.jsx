import { Link } from 'react-router-dom';
import { BookUp, ClipboardCheck, FilePenLine, GraduationCap, LibraryBig, Megaphone } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';

export default function FacultyDashboard() {
  return (
    <section className="page">
      <header className="page-head"><h1>Welcome, Faculty</h1><p>Manage classes, attendance, assignments, materials, student performance, and marks.</p></header>
      <div className="metrics">
        <DashboardCard icon={BookUp} label="Assigned Subjects" value="2" />
        <DashboardCard icon={GraduationCap} label="Assigned Classes" value="B.Tech CSE 6A" tone="green" />
        <DashboardCard icon={ClipboardCheck} label="Today's Attendance" value="1 class" tone="amber" />
        <DashboardCard icon={FilePenLine} label="Pending Assignments" value="1" tone="rose" />
        <DashboardCard icon={Megaphone} label="Recent Notices" value="2" />
      </div>
      <div className="quick-grid">
        {[
          ['Mark Attendance', '/faculty/attendance', ClipboardCheck], ['Upload Assignment', '/faculty/assignments', FilePenLine],
          ['Upload Study Material', '/faculty/materials', LibraryBig], ['Enter Marks', '/faculty/marks', FilePenLine],
          ['View Students', '/faculty/students', GraduationCap],
        ].map(([label, to, Icon]) => <Link className="quick-card" key={to} to={to}><Icon size={20} />{label}</Link>)}
      </div>
    </section>
  );
}
