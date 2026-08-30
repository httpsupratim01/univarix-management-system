import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BookOpen, CalendarCheck, ClipboardCheck, GraduationCap, LibraryBig, ReceiptText, School, Users } from 'lucide-react';
import DashboardCard from '../../components/DashboardCard';
import Loading from '../../components/Loading';
import { getDashboard } from '../../services/api';
import { currency } from '../../utils/helpers';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { getDashboard().then((res) => setData(res.data.data)); }, []);
  if (!data) return <Loading />;
  const s = data.stats;
  return (
    <section className="page">
      <header className="page-head"><h1>Admin Dashboard</h1><p>Live institutional overview with admissions, attendance, examination, and fee indicators.</p></header>
      <div className="metrics">
        <DashboardCard icon={GraduationCap} label="Total Students" value={s.totalStudents} />
        <DashboardCard icon={Users} label="Total Faculty" value={s.totalFaculty} tone="green" />
        <DashboardCard icon={School} label="Departments" value={s.totalDepartments} tone="amber" />
        <DashboardCard icon={BookOpen} label="Courses" value={s.totalCourses} tone="rose" />
        <DashboardCard icon={LibraryBig} label="Subjects" value={s.totalSubjects} />
        <DashboardCard icon={ClipboardCheck} label="Today's Attendance" value={`${s.todaysAttendance}%`} tone="green" />
        <DashboardCard icon={ReceiptText} label="Pending Fees" value={currency(s.pendingFees)} tone="amber" />
        <DashboardCard icon={CalendarCheck} label="Upcoming Exams" value={s.upcomingExams} tone="rose" />
      </div>
      <div className="dashboard-grid">
        <article className="panel"><h2>Monthly Admissions</h2><ResponsiveContainer height={240}><LineChart data={data.charts.enrollment}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line dataKey="students" stroke="#6d28d9" strokeWidth={3} /></LineChart></ResponsiveContainer></article>
        <article className="panel"><h2>Department Students</h2><ResponsiveContainer height={240}><BarChart data={data.charts.departments}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="students" fill="#7c3aed" /></BarChart></ResponsiveContainer></article>
        <article className="panel"><h2>Fee Collection</h2><ResponsiveContainer height={240}><PieChart><Pie data={data.charts.fees} dataKey="value" nameKey="name" outerRadius={90}>{data.charts.fees.map((_, i) => <Cell key={i} fill={['#8b5cf6', '#c084fc'][i]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></article>
        <article className="panel activity"><h2>Recent Activity</h2>{data.activity.map((item) => <p key={item}>{item}</p>)}</article>
      </div>
    </section>
  );
}
