import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Register() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser }         = useAuth();
  const navigate              = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    setLoading(true);
    try {
      const { data } = await api.post('/users/register', form);
      loginUser(data);
      navigate('/uhome');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-center">
        <div className="auth-card">
          <p className="auth-logo">🚖 Ucab</p>
          <h2 className="auth-title">Create your account</h2>
          <p className="auth-sub">Join thousands of riders — it's free</p>

          {error && <div className="alert alert-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full name</label>
              <input type="text" name="name" placeholder="John Doe"
                value={form.name} onChange={handleChange} required autoFocus />
            </div>
            <div className="form-group">
              <label>Email address</label>
              <input type="email" name="email" placeholder="your@email.com"
                value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone number <span style={{ color: 'var(--gray-light)', fontWeight: 400 }}>(optional)</span></label>
              <input type="tel" name="phone" placeholder="+1 234 567 8900"
                value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" placeholder="Min. 6 characters"
                value={form.password} onChange={handleChange} required minLength={6} />
            </div>
            <button type="submit" className="btn btn-primary btn-block"
              disabled={loading} style={{ marginTop: '.5rem', padding: '.8rem' }}>
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <p className="auth-footer" style={{ marginTop: '1.5rem' }}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
