import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword } from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const data = await forgotPassword(email);
      setMessage(data.message || 'If an account with that email exists, we have sent a reset link.');
    } catch (err) {
      setError(err.message || 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page" style={{ background: '#fcfcfd', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '28px', height: '28px', background: 'var(--primary)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L4 9V21H20V9L12 3Z"/></svg>
          </div>
          <span style={{ fontWeight: '900', fontSize: '1.25rem', color: '#1e293b' }}>UrbanNest</span>
        </div>
        <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'none', color: '#1e293b', cursor: 'pointer' }}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </header>

      <main className="container" style={{ maxWidth: '480px', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '900', color: '#1e293b', marginBottom: '0.75rem' }}>Reset Password</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: '1.5' }}>
            Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
            {error}
          </div>
        )}

        {message && (
          <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#059669', padding: '0.75rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="auth-input-group">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.5rem' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <span className="auth-input-icon">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </span>
              <input 
                type="email" 
                className="auth-input" 
                placeholder="john@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem', fontWeight: '700', background: '#0f172a', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>

          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#64748b', fontWeight: '600', fontSize: '0.95rem' }}>
              Remember your password? <Link to="/login" style={{ color: '#1e293b', fontWeight: '800', textDecoration: 'none' }}>Log In</Link>
            </p>
          </div>
        </form>
      </main>

      <footer style={{ background: '#f8fafc', padding: '3rem 1.5rem', borderTop: '1px solid #e2e8f0', marginTop: 'auto' }}>
        <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
          © 2024 UrbanNest Realty. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default ForgotPassword;

