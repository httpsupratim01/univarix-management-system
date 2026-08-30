import { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, CalendarCheck, Eye, EyeOff, GraduationCap, LockKeyhole, ShieldCheck, Sparkles, UserRoundCheck, UsersRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const roleMeta = {
  Admin: {
    icon: ShieldCheck,
    email: 'supratim',
    password: 'Supratim@123',
    title: 'Admin Console',
    text: 'Manage students, faculty, fees, exams, notices, and reports.',
  },
  Faculty: {
    icon: UsersRound,
    email: 'tanuja',
    password: 'Tanuja@123',
    title: 'Faculty Desk',
    text: 'Mark attendance, upload assignments, study materials, and results.',
  },
  Student: {
    icon: GraduationCap,
    email: 'deep',
    password: 'Deep@123',
    title: 'Student Portal',
    text: 'View attendance, timetable, fees, results, assignments, and notices.',
  },
};

export default function Login() {
  const { user, signIn, setNotice } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: roleMeta.Admin.email, password: roleMeta.Admin.password, role: 'Admin' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const selectedRole = useMemo(() => roleMeta[form.role], [form.role]);

  if (user) return <Navigate to={`/${user.role.toLowerCase()}`} replace />;

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const loggedIn = await signIn(form);
      navigate(`/${loggedIn.role.toLowerCase()}`);
    } catch (err) {
      const message = err.response?.data?.message || 'API error';
      setError(message);
      setNotice(message);
    } finally {
      setLoading(false);
    }
  }

  function useDemo(role) {
    const credentials = roleMeta[role];
    setForm({ email: credentials.email, password: credentials.password, role });
    setError('');
  }

  return (
    <main className="login-page enhanced-login">
      <section className="login-visual">
        <div className="hero-logo-row">
          <img className="hero-logo" src="/univarix-logo.svg" alt="Univarix" />
          <div className="hero-kicker"><Sparkles size={16} /> Smart Campus ERP</div>
        </div>
        <h1>Univarix</h1>
        <p>One secure command center for academics, attendance, examinations, fees, notices, events, and student services.</p>
        <div className="hero-feature-grid">
          <div><BookOpenCheck size={22} /><strong>Academic Control</strong><span>Courses, subjects, timetable, and materials</span></div>
          <div><CalendarCheck size={22} /><strong>Live Operations</strong><span>Attendance, exams, fees, and notices</span></div>
          <div><LockKeyhole size={22} /><strong>Role Security</strong><span>Protected Admin, Faculty, and Student areas</span></div>
        </div>
        <div className="login-stats">
          <span><strong>24/7</strong> Portal Access</span>
          <span><strong>3</strong> Role Workspaces</span>
          <span><strong>15+</strong> Core Modules</span>
        </div>
      </section>

      <section className="login-panel-wrap">
        <form className="login-card enhanced-card" onSubmit={submit}>
          <div className="login-card-head">
            <span className="login-badge"><img src="/univarix-logo.svg" alt="" /> Univarix Portal</span>
            <span className="status-pill"><span></span> API Ready</span>
          </div>
          <h2>Welcome back</h2>
          <p className="login-subtitle">Choose your workspace and continue to the Univarix management dashboard.</p>

          <div className="role-picker" aria-label="Select role">
            {Object.entries(roleMeta).map(([role, meta]) => {
              const Icon = meta.icon;
              return (
                <button type="button" className={form.role === role ? 'role-card active' : 'role-card'} key={role} onClick={() => useDemo(role)}>
                  <Icon size={20} />
                  <span>{role}</span>
                </button>
              );
            })}
          </div>

          <div className="selected-role-summary">
            <selectedRole.icon size={20} />
            <div><strong>{selectedRole.title}</strong><span>{selectedRole.text}</span></div>
          </div>

          <label>Email or username<input value={form.email} autoComplete="username" onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Password
            <div className="password-field">
              <input type={showPassword ? 'text' : 'password'} value={form.password} autoComplete="current-password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} title={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          <label>Role<select value={form.role} onChange={(e) => useDemo(e.target.value)}>
            <option>Admin</option><option>Faculty</option><option>Student</option>
          </select></label>
          {error && <p className="error login-error">{error}</p>}
          <button className="primary login-submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'} <ArrowRight size={18} /></button>

          <div className="login-footer-note">
            <UserRoundCheck size={17} /> Demo credentials fill automatically when a role is selected.
          </div>
        </form>
      </section>
    </main>
  );
}
