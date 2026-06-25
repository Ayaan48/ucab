import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Unav from '../components/Unav';
import ScrollReveal from '../components/ScrollReveal';

export default function Cabs() {
  const [cars, setCars]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [filter, setFilter]   = useState('All');

  useEffect(() => {
    api.get('/cars')
      .then(({ data }) => setCars(data))
      .catch(() => setError('Failed to load cabs. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const types    = ['All', 'Mini', 'Sedan', 'SUV', 'Premium'];
  const filtered = filter === 'All' ? cars : cars.filter((c) => c.type === filter);

  return (
    <div className="user-layout">
      <Unav />
      <div className="container page">
        <h1 style={{ marginBottom: '.25rem' }}>Available Cabs</h1>
        <p style={{ color: 'var(--gray)', marginBottom: '1.5rem' }}>Select a cab to book your ride</p>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Filter tabs */}
        <div className="filter-tabs">
          {types.map((t) => (
            <button key={t} className={`filter-tab${filter === t ? ' active' : ''}`} onClick={() => setFilter(t)}>
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading">Loading available cabs...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🚗</div>
            <p>No {filter !== 'All' ? filter : ''} cabs available right now.</p>
          </div>
        ) : (
          <div className="cabs-grid">
            {filtered.map((car, i) => (
              <ScrollReveal key={car._id} direction="up" delay={i * 80} duration={600}>
              <div className="cab-card">
                <div className="cab-img">
                  {car.image
                    ? <img src={`/uploads/${car.image.split('/').pop()}`} alt={car.name} />
                    : <span className="cab-img-icon">🚗</span>
                  }
                </div>
                <div className="cab-body">
                  <div className="cab-name">{car.name}</div>
                  <span className="cab-type-tag">{car.type}</span>
                  <div className="cab-meta">
                    <span>👥 {car.capacity} seats</span>
                    <span>📋 {car.plateNumber || 'N/A'}</span>
                  </div>
                  {car.driverName && (
                    <div className="cab-driver">👨‍✈️ {car.driverName} · {car.driverPhone}</div>
                  )}
                </div>
                <div className="cab-footer">
                  <span className="cab-price">${car.pricePerKm}/km</span>
                  <Link to={`/bookcab/${car._id}`} className="btn btn-primary btn-sm">Book Now</Link>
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
