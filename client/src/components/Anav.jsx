import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/admin/home',     icon: '🏠', label: 'Dashboard' },
  { to: '/admin/users',    icon: '👥', label: 'Users' },
  { to: '/admin/bookings', icon: '📋', label: 'Bookings' },
  { to: '/admin/cabs',     icon: '🚗', label: 'Cabs' },
  { to: '/admin/cabs/add', icon: '➕', label: 'Add Cab' },
];

export default function Anav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className="anav">
      <div className="anav-brand">🚖 Ucab Admin</div>
      <nav className="anav-links">
        {links.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `anav-link${isActive ? ' active' : ''}`}
          >
            <span className="anav-icon">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="anav-footer">
        {user && <p style={{ color: '#9ca3af', fontSize: '.8rem', marginBottom: '.5rem' }}>{user.name}</p>}
        <button onClick={handleLogout} className="btn btn-outline btn-sm btn-block">Logout</button>
      </div>
    </aside>
  );
}
