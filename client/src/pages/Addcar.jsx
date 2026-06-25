import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from '../components/Anav';

const emptyForm = { name: '', model: '', type: 'Mini', pricePerKm: '', capacity: '', plateNumber: '', driverName: '', driverPhone: '', description: '' };

export default function Addcar() {
  const navigate          = useNavigate();
  const [form, setForm]   = useState(emptyForm);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);
      await api.post('/cars', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSuccess('Cab added successfully!');
      setForm(emptyForm);
      setImage(null);
      setTimeout(() => navigate('/admin/cabs'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add cab');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-layout">
      <Anav />
      <main className="admin-main">
        <a onClick={() => navigate('/admin/cabs')} className="back-link" style={{ cursor: 'pointer' }}>← Back to Cabs</a>
        <div className="admin-page-header">
          <h1>Add New Cab</h1>
          <p>Fill in the details to add a new cab to the fleet</p>
        </div>

        <div className="card">
          {error   && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Car Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Toyota Yaris" required />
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
                <input type="number" name="pricePerKm" value={form.pricePerKm} onChange={handleChange} placeholder="e.g. 1.5" min="0.1" step="0.1" required />
              </div>
              <div className="form-group">
                <label>Capacity (seats) *</label>
                <input type="number" name="capacity" value={form.capacity} onChange={handleChange} placeholder="e.g. 4" min="1" required />
              </div>
              <div className="form-group">
                <label>Plate Number</label>
                <input type="text" name="plateNumber" value={form.plateNumber} onChange={handleChange} placeholder="e.g. ABC-123" />
              </div>
              <div className="form-group">
                <label>Driver Name</label>
                <input type="text" name="driverName" value={form.driverName} onChange={handleChange} placeholder="Driver's full name" />
              </div>
              <div className="form-group">
                <label>Driver Phone</label>
                <input type="text" name="driverPhone" value={form.driverPhone} onChange={handleChange} placeholder="+1 234 567 8900" />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <input type="text" name="description" value={form.description} onChange={handleChange} placeholder="Optional cab description" />
            </div>

            <div className="form-group">
              <label>Car Image</label>
              <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
              {image && <p style={{ fontSize: '.82rem', color: 'var(--gray)', marginTop: '.3rem' }}>Selected: {image.name}</p>}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '.5rem' }}>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Adding Cab...' : '+ Add Cab'}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/cabs')}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
