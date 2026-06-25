import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Unav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/uhome" className="navbar-brand">🚖 Ucab</Link>
        <div className="navbar-links">
          <Link to="/uhome"       className="nav-link">Home</Link>
          <Link to="/cabs"        className="nav-link">Cabs</Link>
          <Link to="/mybookings"  className="nav-link">My Bookings</Link>
          {user && <span className="nav-user">Hi, {user.name?.split(' ')[0]}</span>}
          <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
        </div>
      </div>
    </nav>
  );
}
