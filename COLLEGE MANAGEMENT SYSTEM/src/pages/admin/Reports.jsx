import { useEffect, useState } from 'react';
import { getReport } from '../../services/api';
import Loading from '../../components/Loading';
import { currency } from '../../utils/helpers';

export default function Reports() {
  const [reports, setReports] = useState(null);
  useEffect(() => {
    Promise.all(['students', 'attendance', 'results', 'fees'].map((name) => getReport(name).then((res) => [name, res.data.data])))
      .then((entries) => setReports(Object.fromEntries(entries)));
  }, []);
  if (!reports) return <Loading />;
  return (
    <section className="page">
      <header className="page-head"><h1>Reports</h1><p>Operational summaries for students, attendance, results, and fee collection.</p></header>
      <div className="report-grid">
        <article className="panel"><h2>Students</h2><strong>{reports.students.total}</strong><pre>{JSON.stringify(reports.students.byDepartment, null, 2)}</pre></article>
        <article className="panel"><h2>Attendance</h2><strong>{reports.attendance.percentage}%</strong><p>{reports.attendance.present} present out of {reports.attendance.totalClasses}</p></article>
        <article className="panel"><h2>Results</h2><strong>{reports.results.passPercentage}% pass</strong><pre>{JSON.stringify(reports.results.grades, null, 2)}</pre></article>
        <article className="panel"><h2>Fees</h2><strong>{currency(reports.fees.collectedFees)}</strong><p>{currency(reports.fees.pendingFees)} pending</p></article>
      </div>
    </section>
  );
}
