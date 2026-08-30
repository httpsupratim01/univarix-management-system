import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CalendarDays, ClipboardCheck, FileText, Megaphone, ReceiptText, UserRound } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';
import Loading from '../../components/Loading';
import { listRecords } from '../../services/api';
import { currency } from '../../utils/helpers';

export default function StudentDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => {
    Promise.all(['attendance', 'fees', 'exams', 'assignments', 'results', 'notices', 'events'].map((m) => listRecords(m).then((r) => [m, r.data.data])))
      .then((entries) => setData(Object.fromEntries(entries)));
  }, []);
  if (!data) return <Loading />;
  const present = data.attendance.filter((r) => r.status === 'Present').length;
  const attendance = data.attendance.length ? Math.round((present / data.attendance.length) * 100) : 0;
  const due = data.fees.reduce((sum, fee) => sum + Number(fee.dueAmount || 0), 0);
  return (
    <section className="page">
      <header className="page-head"><h1>Welcome, Student</h1><p>Your academic snapshot for attendance, fees, exams, assignments, notices, and events.</p></header>
      <div className="metrics">
        <DashboardCard icon={ClipboardCheck} label="Attendance" value={`${attendance}%`} tone={attendance < 75 ? 'rose' : 'green'} />
        <DashboardCard icon={BookOpen} label="Current Semester" value="6" />
        <DashboardCard icon={ReceiptText} label="Pending Fees" value={currency(due)} tone="amber" />
        <DashboardCard icon={CalendarDays} label="Upcoming Exams" value={data.exams.length} />
        <DashboardCard icon={FileText} label="Assignments" value={data.assignments.length} />
        <DashboardCard icon={Megaphone} label="Latest Notices" value={data.notices.length} tone="rose" />
      </div>
      {attendance < 75 && <div className="warning">Attendance is below the configured minimum percentage.</div>}
      <div className="quick-grid">
        {[
          ['My Profile', '/student/profile', UserRound], ['Attendance', '/student/attendance', ClipboardCheck], ['Timetable', '/student/timetable', CalendarDays],
          ['Results', '/student/results', FileText], ['Fees', '/student/fees', ReceiptText], ['Assignments', '/student/assignments', FileText],
          ['Study Materials', '/student/materials', BookOpen], ['Notices', '/student/notices', Megaphone],
        ].map(([label, to, Icon]) => <Link className="quick-card" key={to} to={to}><Icon size={20} />{label}</Link>)}
      </div>
    </section>
  );
}
