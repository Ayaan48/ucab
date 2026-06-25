import { useEffect, useState } from 'react';
import api from '../api/axios';
import Anav from '../components/Anav';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('all');

  useEffect(() => {
    api.get('/admin/bookings')
      .then(({ data }) => setBookings(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/admin/bookings/${id}`, { status });
      setBookings(bookings.map((b) => b._id === id ? { ...b, status } : b));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const statuses = ['all', 'pending', 'confirmed', 'started', 'completed', 'cancelled'];
  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);
  const totalRevenue = bookings.filter((b) => b.status === 'completed').reduce((s, b) => s + b.fare, 0);

  return (
    <div className="admin-layout">
      <Anav />
      <main className="admin-main">
        <div className="admin-page-header">
          <h1>All Bookings ({bookings.length})</h1>
          <p>Total revenue: <strong style={{ color: 'var(--yellow)' }}>${totalRevenue.toFixed(2)}</strong></p>
        </div>

        <div className="card">
          <div className="filter-tabs" style={{ marginBottom: '1rem' }}>
            {statuses.map((s) => (
              <button key={s} className={`filter-tab${filter === s ? ' active' : ''}`} onClick={() => setFilter(s)}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading">Loading bookings...</div>
          ) : filtered.length === 0 ? (
            <div className="empty-state"><p>No {filter !== 'all' ? filter : ''} bookings.</p></div>
          ) : (
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User</th>
                    <th>Cab</th>
                    <th>Pickup</th>
                    <th>Drop-off</th>
                    <th>Distance</th>
                    <th>Fare</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b, i) => (
                    <tr key={b._id}>
                      <td>{i + 1}</td>
                      <td style={{ fontWeight: 600 }}>{b.user?.name}<br /><span style={{ color: 'var(--gray-light)', fontSize: '.78rem' }}>{b.user?.email}</span></td>
                      <td>{b.car?.name}<br /><span style={{ color: 'var(--gray-light)', fontSize: '.78rem' }}>{b.car?.type}</span></td>
                      <td style={{ maxWidth: '130px', fontSize: '.85rem' }}>{b.pickup}</td>
                      <td style={{ maxWidth: '130px', fontSize: '.85rem' }}>{b.dropoff}</td>
                      <td>{b.distance} km</td>
                      <td style={{ fontWeight: 700, color: 'var(--yellow)' }}>${b.fare}</td>
                      <td style={{ fontSize: '.8rem' }}>{new Date(b.createdAt).toLocaleDateString()}</td>
                      <td>
                        <select
                          className="status-select"
                          value={b.status}
                          onChange={(e) => handleStatusChange(b._id, e.target.value)}
                        >
                          {['pending','confirmed','started','completed','cancelled'].map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
