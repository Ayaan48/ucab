import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import Unav from '../components/Unav';
import ScrollReveal from '../components/ScrollReveal';

export default function Uhome() {
  const { user }          = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    api.get('/bookings/mybookings')
      .then(({ data }) => setBookings(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const total     = bookings.length;
  const completed = bookings.filter((b) => b.status === 'completed').length;
  const active    = bookings.filter((b) => ['pending','confirmed','started'].includes(b.status)).length;
  const spent     = bookings.filter((b) => b.status === 'completed').reduce((s, b) => s + b.fare, 0);

  return (
    <div className="user-layout">
      <Unav />
      <div className="container page">
        {/* Header */}
        <div className="uhome-header">
          <div>
            <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p>Ready for your next ride?</p>
          </div>
          <Link to="/cabs" className="btn btn-primary">+ Book a Cab</Link>
        </div>

        {/* Stats */}
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          {[
            { icon: '🚗', value: total,                  label: 'Total Rides' },
            { icon: '✅', value: completed,               label: 'Completed' },
            { icon: '⏳', value: active,                  label: 'Active' },
            { icon: '💰', value: `$${spent.toFixed(2)}`, label: 'Total Spent' },
          ].map(({ icon, value, label }, i) => (
            <ScrollReveal key={label} direction="up" delay={i * 80} duration={550}>
              <div className="card stat-card">
                <div className="stat-icon">{icon}</div>
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Quick actions */}
        <div className="quick-actions">
          <Link to="/cabs"       className="quick-action-btn"><span className="qa-icon">🚖</span>Book a Cab</Link>
          <Link to="/mybookings" className="quick-action-btn"><span className="qa-icon">📋</span>My Bookings</Link>
        </div>

        {/* Recent bookings */}
        <div className="section-header">
          <h2>Recent Bookings</h2>
          <Link to="/mybookings">View All</Link>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : bookings.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-icon">🚖</div>
            <p>No rides yet. Book your first cab!</p>
            <Link to="/cabs" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse Cabs</Link>
          </div>
        ) : (
          <div className="booking-row">
            {bookings.slice(0, 4).map((b, i) => (
              <ScrollReveal key={b._id} direction="left" delay={i * 80} duration={550}>
              <div className="booking-item-card">
                <div className="bic-top">
                  <div className="bic-car">
                    <span className="bic-car-icon">🚗</span>
                    <div>
                      <div className="bic-car-name">{b.car?.name || 'Cab'}</div>
                      <div className="bic-car-type">{b.car?.type}</div>
                    </div>
                  </div>
                  <span className={`badge badge-${b.status}`}>{b.status}</span>
                </div>
                <div className="bic-route">
                  <div className="bic-route-line"><span className="dot-green">●</span> {b.pickup}</div>
                  <div className="bic-route-line"><span className="dot-red">●</span> {b.dropoff}</div>
                </div>
                <div className="bic-footer">
                  <span>{b.distance} km</span>
                  <span className="bic-fare">${b.fare}</span>
                  <span>{new Date(b.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
