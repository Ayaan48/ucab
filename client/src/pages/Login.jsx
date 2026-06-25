import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Login() {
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
      const { data } = await api.post('/users/login', form);
      loginUser(data);
      navigate('/uhome');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-center">
        <div className="auth-card">
          <p className="auth-logo">🚖 Ucab</p>
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-sub">Sign in to your account to continue</p>

          {error && <div className="alert alert-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email address</label>
              <input type="email" name="email" placeholder="your@email.com"
                value={form.email} onChange={handleChange} required autoFocus />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" placeholder="Enter your password"
                value={form.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary btn-block"
              disabled={loading} style={{ marginTop: '.5rem', padding: '.8rem' }}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <p className="auth-footer" style={{ marginTop: '1.5rem' }}>
            Don't have an account? <Link to="/register">Create one free</Link>
          </p>
          <div className="demo-hint">
            Admin? <Link to="/admin/login" style={{ color: '#92400e', fontWeight: 700 }}>Go to Admin Login →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
