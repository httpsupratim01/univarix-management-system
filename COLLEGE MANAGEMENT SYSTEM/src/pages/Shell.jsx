import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function Shell() {
  const { user, notice } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <div className="app-shell">
      <Sidebar role={user.role} open={open} />
      <main className="main">
        <Navbar onMenu={() => setOpen(!open)} />
        {notice && <div className="toast">{notice}</div>}
        <Outlet />
      </main>
    </div>
  );
}
