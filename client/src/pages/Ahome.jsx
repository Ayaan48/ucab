import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Anav from '../components/Anav';

export default function Ahome() {
  const [stats, setStats]       = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([api.get('/admin/stats'), api.get('/admin/bookings')])
      .then(([s, b]) => { setStats(s.data); setBookings(b.data.slice(0, 6)); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-layout">
      <Anav />
      <main className="admin-main">
        <div className="admin-page-header">
          <h1>Admin Dashboard</h1>
          <p>Overview of Ucab operations</p>
        </div>

        {loading ? (
          <div className="loading">Loading dashboard...</div>
        ) : (
          <>
            {/* Stats */}
            <div className="stats-row">
              {[
                { icon: '👥', value: stats?.totalUsers,       label: 'Total Users' },
                { icon: '🚗', value: stats?.totalBookings,    label: 'Total Bookings' },
                { icon: '✅', value: stats?.completedBookings,label: 'Completed' },
                { icon: '💰', value: `$${(stats?.revenue || 0).toFixed(2)}`, label: 'Revenue' },
              ].map(({ icon, value, label }) => (
                <div className="card stat-card" key={label}>
                  <div className="stat-icon">{icon}</div>
                  <div className="stat-value">{value}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>

            {/* Quick links */}
            <div className="grid-3" style={{ marginBottom: '2rem' }}>
              {[
                { to: '/admin/users',    icon: '👥', label: 'Manage Users',   desc: 'View and manage all registered users' },
                { to: '/admin/cabs',     icon: '🚗', label: 'Manage Cabs',    desc: 'Add, edit, or remove cabs' },
                { to: '/admin/bookings', icon: '📋', label: 'All Bookings',   desc: 'Monitor and update all ride bookings' },
              ].map(({ to, icon, label, desc }) => (
                <Link to={to} key={to} className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'block', transition: 'all .2s' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '.5rem' }}>{icon}</div>
                  <h3>{label}</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '.88rem', marginTop: '.25rem' }}>{desc}</p>
                </Link>
              ))}
            </div>

            {/* Recent bookings */}
            <div className="card">
              <div className="section-header">
                <h2>Recent Bookings</h2>
                <Link to="/admin/bookings" style={{ color: 'var(--yellow)', textDecoration: 'none', fontSize: '.88rem', fontWeight: 600 }}>View All</Link>
              </div>
              <div className="admin-list">
                {bookings.length === 0 ? (
                  <p style={{ color: 'var(--gray)', padding: '1rem 0', fontSize: '.9rem' }}>No bookings yet.</p>
                ) : bookings.map((b) => (
                  <div className="admin-list-item" key={b._id}>
                    <div>
                      <div className="ali-title">{b.user?.name} → {b.car?.name}</div>
                      <div className="ali-sub">{b.pickup} to {b.dropoff} · {b.distance}km</div>
                    </div>
                    <div style={{ display: 'flex', gap: '.75rem', alignItems: 'center' }}>
                      <span className="ali-amount">${b.fare}</span>
                      <span className={`badge badge-${b.status}`}>{b.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
