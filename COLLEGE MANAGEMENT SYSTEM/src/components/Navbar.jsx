import { Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onMenu }) {
  const { user } = useAuth();
  return (
    <nav className="navbar">
      <button className="icon-button mobile-only" onClick={onMenu} title="Menu"><Menu size={19} /></button>
      <div>
        <strong>Univarix Portal</strong>
        <span>{user?.role} dashboard and operations</span>
      </div>
      <div className="nav-chip"><img src="/univarix-logo.svg" alt="" /> Univarix Secure</div>
    </nav>
  );
}
