import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Unav from '../components/Unav';

export default function Mybookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('all');
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    api.get('/bookings/mybookings')
      .then(({ data }) => setBookings(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    setCancelling(id);
    try {
      await api.delete(`/bookings/${id}`);
      setBookings(bookings.map((b) => b._id === id ? { ...b, status: 'cancelled' } : b));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancelling(null);
    }
  };

  const statuses = ['all', 'pending', 'confirmed', 'started', 'completed', 'cancelled'];
  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);
  const totalSpent = bookings.filter((b) => b.status === 'completed').reduce((s, b) => s + b.fare, 0);

  return (
    <div className="user-layout">
      <Unav />
      <div className="container page">
        <div className="uhome-header">
          <div>
            <h1>My Bookings</h1>
            <p>Total spent: <strong style={{ color: 'var(--yellow)' }}>${totalSpent.toFixed(2)}</strong></p>
          </div>
          <Link to="/cabs" className="btn btn-primary">+ Book New Ride</Link>
        </div>

        <div className="filter-tabs">
          {statuses.map((s) => (
            <button key={s} className={`filter-tab${filter === s ? ' active' : ''}`} onClick={() => setFilter(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading">Loading your bookings...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state card">
            <div className="empty-icon">🚖</div>
            <p>No {filter !== 'all' ? filter : ''} bookings found.</p>
          </div>
        ) : (
          <div className="booking-row">
            {filtered.map((b) => (
              <div className="booking-item-card" key={b._id} style={{ cursor: 'default' }}>
                <div className="bic-top">
                  <div className="bic-car">
                    <span className="bic-car-icon">🚗</span>
                    <div>
                      <div className="bic-car-name">{b.car?.name || 'Unknown Cab'}</div>
                      <div className="bic-car-type">{b.car?.type} {b.car?.driverName && `· ${b.car.driverName}`}</div>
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
                  {b.date && <span>{b.date} {b.time}</span>}
                  <span className="bic-fare">${b.fare}</span>
                  <span>{new Date(b.createdAt).toLocaleDateString()}</span>
                  {['pending', 'confirmed'].includes(b.status) && (
                    <button
                      onClick={() => handleCancel(b._id)}
                      className="btn btn-red btn-sm"
                      disabled={cancelling === b._id}
                    >
                      {cancelling === b._id ? 'Cancelling...' : 'Cancel'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
