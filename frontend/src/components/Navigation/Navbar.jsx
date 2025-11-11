import { Link, useNavigate } from 'react-router-dom';
import { Menu, LogOut, User } from 'lucide-react';
import '../../styles/navbar.css';

export default function Navbar({ onMenuToggle, onLogout, user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-toggle" onClick={onMenuToggle}>
          <Menu size={24} />
        </button>
        <Link to="/" className="navbar-brand">
          💰 Billing Platform
        </Link>
      </div>

      <div className="navbar-right">
        <span className="user-email">{user?.email}</span>
        <div className="dropdown">
          <button className="dropdown-toggle">
            <User size={20} />
          </button>
          <div className="dropdown-menu">
            <button onClick={handleLogout} className="dropdown-item">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
