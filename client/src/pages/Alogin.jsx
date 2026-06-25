import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Alogin() {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser }         = useAuth();
  const navigate              = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/admin/login', form);
      loginUser(data);
      navigate('/admin/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-center">
        <div className="auth-card">
          <p className="auth-logo">🚖 Ucab</p>
          <h2 className="auth-title">Admin Portal</h2>
          <p className="auth-sub">Sign in to manage Ucab operations</p>

          {error && <div className="alert alert-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Admin email</label>
              <input type="email" name="email" placeholder="admin@ucab.com"
                value={form.email} onChange={handleChange} required autoFocus />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" placeholder="Enter password"
                value={form.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary btn-block"
              disabled={loading} style={{ marginTop: '.5rem', padding: '.8rem' }}>
              {loading ? 'Signing in...' : 'Sign In as Admin →'}
            </button>
          </form>

          <p className="auth-footer" style={{ marginTop: '1.5rem' }}>
            New admin? <Link to="/admin/register">Register here</Link>
          </p>
          <div className="demo-hint">
            Default credentials: <strong>admin@ucab.com</strong> / <strong>admin123</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
