import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Unav from '../components/Unav';
import MapPicker from '../components/MapPicker';

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

export default function BookCab() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const [car, setCar] = useState(null);

  const [pickup,       setPickup]       = useState('');
  const [dropoff,      setDropoff]      = useState('');
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropoffCoords,setDropoffCoords]= useState(null);
  const [date,  setDate]  = useState('');
  const [time,  setTime]  = useState('');
  const [distance, setDistance] = useState(null);

  const [mapFor,   setMapFor]   = useState(null); // 'pickup' | 'dropoff'
  const [carLoading, setCarLoading] = useState(true);
  const [booking,    setBooking]    = useState(false);
  const [error,      setError]      = useState('');
  const [success,    setSuccess]    = useState('');

  useEffect(() => {
    api.get(`/cars/${id}`)
      .then(({ data }) => setCar(data))
      .catch(() => setError('Cab not found.'))
      .finally(() => setCarLoading(false));
  }, [id]);

  // Auto-calculate distance whenever both coords are set
  useEffect(() => {
    if (pickupCoords && dropoffCoords) {
      const km = haversineKm(
        pickupCoords[0], pickupCoords[1],
        dropoffCoords[0], dropoffCoords[1]
      );
      setDistance(km);
    } else {
      setDistance(null);
    }
  }, [pickupCoords, dropoffCoords]);

  const handleMapConfirm = (field, address, coords) => {
    if (field === 'pickup') {
      setPickup(address);
      setPickupCoords(coords);
    } else {
      setDropoff(address);
      setDropoffCoords(coords);
    }
  };

  const fare = car && distance ? Math.round(distance * car.pricePerKm * 100) / 100 : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!pickup)   return setError('Please select a pickup location on the map.');
    if (!dropoff)  return setError('Please select a drop-off location on the map.');
    if (!distance) return setError('Could not calculate distance. Please re-select locations.');
    setBooking(true);
    try {
      await api.post('/bookings/book', {
        carId: id, pickup, dropoff,
        distance, date, time,
      });
      setSuccess('Booking confirmed! Redirecting to your rides…');
      setTimeout(() => navigate('/mybookings'), 1600);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  if (carLoading) return <div className="user-layout"><Unav /><div className="loading">Loading cab details…</div></div>;

  return (
    <div className="user-layout">
      <Unav />

      {/* Map Picker Modals */}
      <MapPicker
        isOpen={mapFor === 'pickup'}
        onClose={() => setMapFor(null)}
        onConfirm={(addr, coords) => handleMapConfirm('pickup', addr, coords)}
        title="Select Pickup Location"
        color="#10b981"
      />
      <MapPicker
        isOpen={mapFor === 'dropoff'}
        onClose={() => setMapFor(null)}
        onConfirm={(addr, coords) => handleMapConfirm('dropoff', addr, coords)}
        title="Select Drop-off Location"
        color="#ef4444"
      />

      <div className="container page">
        <button onClick={() => navigate('/cabs')} className="back-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          ← Back to Cabs
        </button>
        <h1 style={{ marginBottom: '.25rem' }}>Book Your Ride</h1>
        <p style={{ color: 'var(--gray)', marginBottom: '1.75rem' }}>Select your locations on the map and confirm your booking</p>

        {error   && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}

        <div className="bookcab-layout">
          {/* Booking Form */}
          <div className="card">
            {/* Car info */}
            {car && (
              <div className="bookcab-car-info">
                <div className="bookcab-car-img">
                  {car.image
                    ? <img src={`/uploads/${car.image.split(/[\\/]/).pop()}`} alt={car.name} />
                    : '🚗'}
                </div>
                <div>
                  <div className="bookcab-car-name">{car.name}</div>
                  <div className="bookcab-car-sub">{car.type} · {car.capacity} seats · ${car.pricePerKm}/km</div>
                  {car.driverName && <div className="bookcab-car-sub">👨‍✈️ {car.driverName}</div>}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Pickup */}
              <div className="form-group">
                <label>📍 Pickup Location</label>
                <div className="map-input-wrap" onClick={() => setMapFor('pickup')}>
                  <input
                    type="text"
                    placeholder="Click to select on map…"
                    value={pickup}
                    readOnly
                    className={`map-input ${pickup ? 'map-input-filled' : ''}`}
                    style={{ cursor: 'pointer' }}
                  />
                  <span className="map-input-icon" style={{ color: '#10b981' }}>🗺️</span>
                  {pickup && (
                    <button type="button" className="map-input-clear"
                      onClick={e => { e.stopPropagation(); setPickup(''); setPickupCoords(null); }}>
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Dropoff */}
              <div className="form-group">
                <label>🏁 Drop-off Location</label>
                <div className="map-input-wrap" onClick={() => setMapFor('dropoff')}>
                  <input
                    type="text"
                    placeholder="Click to select on map…"
                    value={dropoff}
                    readOnly
                    className={`map-input ${dropoff ? 'map-input-filled' : ''}`}
                    style={{ cursor: 'pointer' }}
                  />
                  <span className="map-input-icon" style={{ color: '#ef4444' }}>🗺️</span>
                  {dropoff && (
                    <button type="button" className="map-input-clear"
                      onClick={e => { e.stopPropagation(); setDropoff(''); setDropoffCoords(null); }}>
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Auto-calculated distance */}
              {distance && (
                <div className="distance-pill">
                  📏 Distance: <strong>{distance} km</strong>
                  <span style={{ color: 'var(--gray)', fontSize: '.8rem', marginLeft: '.4rem' }}>(straight-line)</span>
                </div>
              )}

              {/* Date & Time */}
              <div className="grid-2" style={{ marginTop: '.25rem' }}>
                <div className="form-group">
                  <label>📅 Date <span style={{ fontWeight: 400, color: 'var(--gray-light)' }}>(optional)</span></label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="form-group">
                  <label>🕐 Time <span style={{ fontWeight: 400, color: 'var(--gray-light)' }}>(optional)</span></label>
                  <input type="time" value={time} onChange={e => setTime(e.target.value)} />
                </div>
              </div>

              {/* Fare estimate */}
              {fare && (
                <div className="fare-box">
                  <div className="fare-box-label">Estimated Fare</div>
                  <div className="fare-box-amount">${fare}</div>
                  <div className="fare-box-meta">{distance} km × ${car?.pricePerKm}/km</div>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={booking || !pickup || !dropoff}
                style={{ padding: '.85rem', marginTop: '.25rem' }}
              >
                {booking
                  ? 'Confirming…'
                  : !pickup || !dropoff
                    ? 'Select both locations to continue'
                    : `Confirm Booking${fare ? ` — $${fare}` : ''} →`}
              </button>
            </form>
          </div>

          {/* Summary sidebar */}
          <div>
            <div className="card" style={{ marginBottom: '1rem' }}>
              <h3 style={{ marginBottom: '1.1rem' }}>Booking Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', fontSize: '.9rem' }}>
                {[
                  { label: 'Cab',     value: car?.name },
                  { label: 'Type',    value: car?.type },
                  { label: 'Seats',   value: car?.capacity },
                  { label: 'Rate',    value: `$${car?.pricePerKm}/km` },
                  { label: 'Driver',  value: car?.driverName || '—' },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <span style={{ color: 'var(--gray)' }}>{label}</span>
                    <span style={{ fontWeight: 600, textAlign: 'right', maxWidth: '200px' }}>{value}</span>
                  </div>
                ))}

                {pickup && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '.2rem', paddingTop: '.5rem', borderTop: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--gray)', fontSize: '.8rem' }}>PICKUP</span>
                    <span style={{ fontWeight: 600, fontSize: '.88rem', color: '#065f46' }}>📍 {pickup.slice(0, 60)}{pickup.length > 60 ? '…' : ''}</span>
                  </div>
                )}
                {dropoff && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '.2rem' }}>
                    <span style={{ color: 'var(--gray)', fontSize: '.8rem' }}>DROP-OFF</span>
                    <span style={{ fontWeight: 600, fontSize: '.88rem', color: '#991b1b' }}>🏁 {dropoff.slice(0, 60)}{dropoff.length > 60 ? '…' : ''}</span>
                  </div>
                )}

                {fare && (
                  <>
                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '.5rem' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700 }}>Total Fare</span>
                      <span style={{ fontWeight: 900, color: 'var(--yellow)', fontSize: '1.3rem' }}>${fare}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '.85rem' }}>How it works</h3>
              {[
                ['🗺️', 'Click the input fields to open the map'],
                ['📍', 'Tap anywhere to drop a pin & get the address'],
                ['🎯', 'Or use GPS to auto-detect your location'],
                ['✅', 'Confirm booking and your driver is notified'],
              ].map(([icon, text], i) => (
                <div key={i} style={{ display: 'flex', gap: '.75rem', marginBottom: '.6rem', alignItems: 'flex-start' }}>
                  <span style={{
                    background: 'var(--yellow-light)', width: '28px', height: '28px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '.9rem'
                  }}>{icon}</span>
                  <span style={{ fontSize: '.85rem', color: 'var(--dark2)', lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
