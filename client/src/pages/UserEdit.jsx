import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Anav from '../components/Anav';

export default function UserEdit() {
  const { id }            = useParams();
  const navigate          = useNavigate();
  const [form, setForm]   = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api.get(`/admin/users/${id}`)
      .then(({ data }) => setForm({ name: data.name, email: data.email, phone: data.phone || '' }))
      .catch(() => setError('User not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await api.put(`/admin/users/${id}`, form);
      setSuccess('User updated successfully!');
      setTimeout(() => navigate('/admin/users'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-layout">
      <Anav />
      <main className="admin-main">
        <a onClick={() => navigate('/admin/users')} className="back-link" style={{ cursor: 'pointer' }}>← Back to Users</a>
        <div className="admin-page-header">
          <h1>Edit User</h1>
          <p>Update user account details</p>
        </div>

        <div className="card" style={{ maxWidth: '560px' }}>
          {loading ? (
            <div className="loading">Loading user...</div>
          ) : (
            <>
              {error   && <div className="alert alert-error">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '.5rem' }}>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/users')}>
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
