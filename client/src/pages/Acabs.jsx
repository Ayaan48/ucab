import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from '../components/Anav';

export default function Acabs() {
  const [cars, setCars]       = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate              = useNavigate();

  useEffect(() => {
    api.get('/cars/all')
      .then(({ data }) => setCars(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this cab? This cannot be undone.')) return;
    try {
      await api.delete(`/cars/${id}`);
      setCars(cars.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete cab');
    }
  };

  const toggleAvailability = async (car) => {
    try {
      const { data } = await api.put(`/cars/${car._id}`, { available: !car.available });
      setCars(cars.map((c) => c._id === car._id ? data : c));
    } catch (err) {
      alert('Failed to update availability');
    }
  };

  return (
    <div className="admin-layout">
      <Anav />
      <main className="admin-main">
        <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1>Cabs ({cars.length})</h1>
            <p>Manage all cabs in the fleet</p>
          </div>
          <Link to="/admin/cabs/add" className="btn btn-primary">+ Add New Cab</Link>
        </div>

        {loading ? (
          <div className="loading">Loading cabs...</div>
        ) : cars.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-icon">🚗</div>
            <p>No cabs added yet.</p>
            <Link to="/admin/cabs/add" className="btn btn-primary" style={{ marginTop: '1rem' }}>Add First Cab</Link>
          </div>
        ) : (
          <div className="acab-grid">
            {cars.map((car) => (
              <div className="card acab-card" key={car._id} style={{ padding: 0 }}>
                <div className="acab-img">
                  {car.image
                    ? <img src={`/uploads/${car.image.split('/').pop()}`} alt={car.name} />
                    : '🚗'
                  }
                </div>
                <div className="acab-body">
                  <div className="acab-name">{car.name} <span className="cab-type-tag">{car.type}</span></div>
                  <div className="acab-meta">
                    {car.model && `${car.model} · `}{car.capacity} seats · ${car.pricePerKm}/km
                    {car.plateNumber && ` · ${car.plateNumber}`}
                  </div>
                  {car.driverName && <div className="acab-meta">👨‍✈️ {car.driverName} · {car.driverPhone}</div>}
                  <div style={{ marginTop: '.5rem' }}>
                    <span
                      style={{ display: 'inline-block', padding: '.15rem .6rem', borderRadius: '9999px', fontSize: '.72rem', fontWeight: 700, background: car.available ? '#d1fae5' : '#fee2e2', color: car.available ? '#065f46' : '#991b1b', cursor: 'pointer' }}
                      onClick={() => toggleAvailability(car)}
                      title="Click to toggle"
                    >
                      {car.available ? '✓ Available' : '✗ Unavailable'}
                    </span>
                  </div>
                </div>
                <div className="acab-actions">
                  <button onClick={() => navigate(`/admin/cabs/edit/${car._id}`)} className="btn btn-dark btn-sm">Edit</button>
                  <button onClick={() => handleDelete(car._id)}                   className="btn btn-red btn-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
