import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from '../components/Anav';

const emptyForm = { name: '', model: '', type: 'Mini', pricePerKm: '', capacity: '', plateNumber: '', driverName: '', driverPhone: '', description: '', available: true };

export default function Acabedit() {
  const { id }              = useParams();
  const navigate            = useNavigate();
  const [form, setForm]     = useState(emptyForm);
  const [image, setImage]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api.get(`/cars/${id}`)
      .then(({ data }) => setForm({
        name: data.name, model: data.model || '', type: data.type,
        pricePerKm: data.pricePerKm, capacity: data.capacity,
        plateNumber: data.plateNumber || '', driverName: data.driverName || '',
        driverPhone: data.driverPhone || '', description: data.description || '',
        available: data.available,
      }))
      .catch(() => setError('Car not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);
      await api.put(`/cars/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSuccess('Cab updated successfully!');
      setTimeout(() => navigate('/admin/cabs'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update cab');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-layout">
      <Anav />
      <main className="admin-main">
        <a onClick={() => navigate('/admin/cabs')} className="back-link" style={{ cursor: 'pointer' }}>← Back to Cabs</a>
        <div className="admin-page-header">
          <h1>Edit Cab</h1>
          <p>Update cab details and availability</p>
        </div>

        <div className="card">
          {loading ? (
            <div className="loading">Loading cab details...</div>
          ) : (
            <>
              {error   && <div className="alert alert-error">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Car Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Model / Year</label>
                    <input type="text" name="model" value={form.model} onChange={handleChange} placeholder="e.g. 2023" />
                  </div>
                  <div className="form-group">
                    <label>Type *</label>
                    <select name="type" value={form.type} onChange={handleChange}>
                      {['Mini', 'Sedan', 'SUV', 'Premium'].map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Price per KM ($) *</label>
                    <input type="number" name="pricePerKm" value={form.pricePerKm} onChange={handleChange} min="0.1" step="0.1" required />
                  </div>
                  <div className="form-group">
                    <label>Capacity (seats) *</label>
                    <input type="number" name="capacity" value={form.capacity} onChange={handleChange} min="1" required />
                  </div>
                  <div className="form-group">
                    <label>Plate Number</label>
                    <input type="text" name="plateNumber" value={form.plateNumber} onChange={handleChange} placeholder="e.g. ABC-123" />
                  </div>
                  <div className="form-group">
                    <label>Driver Name</label>
                    <input type="text" name="driverName" value={form.driverName} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Driver Phone</label>
                    <input type="text" name="driverPhone" value={form.driverPhone} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <input type="text" name="description" value={form.description} onChange={handleChange} placeholder="Optional description" />
                </div>
                <div className="form-group">
                  <label>Car Image (leave blank to keep current)</label>
                  <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                  <input type="checkbox" name="available" id="available" checked={form.available} onChange={handleChange} style={{ width: 'auto' }} />
                  <label htmlFor="available" style={{ margin: 0 }}>Available for booking</label>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '.5rem' }}>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/cabs')}>
                    Cancel
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
