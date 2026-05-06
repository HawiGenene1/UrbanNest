import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { verifyOTP } from '../services/api';

const VerifyOTP = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  
  const email = location.state?.email || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Email not found. Please register again.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await verifyOTP(email, otp);
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/dashboard');
      window.location.reload();
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verify-page" style={{ background: '#fcfcfd', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '28px', height: '28px', background: 'var(--primary)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L4 9V21H20V9L12 3Z"/></svg>
          </div>
          <span style={{ fontWeight: '900', fontSize: '1.25rem', color: '#1e293b' }}>UrbanNest</span>
        </div>
      </header>

      <main className="container" style={{ maxWidth: '480px', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '900', color: '#1e293b', marginBottom: '0.75rem' }}>Verify OTP</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: '1.5' }}>
            We've sent a 6-digit verification code to <br/>
            <strong style={{ color: '#1e293b' }}>{email || 'your email'}</strong>
          </p>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="auth-input-group" style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#1e293b', marginBottom: '1rem', textAlign: 'center' }}>Enter Code</label>
            <input 
              type="text" 
              className="auth-input" 
              placeholder="000000" 
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength="6"
              style={{ paddingLeft: '1rem', textAlign: 'center', fontSize: '2rem', letterSpacing: '0.5rem', height: '80px', borderRadius: 'var(--radius-xl)' }}
              required 
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem', fontWeight: '700', background: '#0f172a', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem' }} disabled={loading}>
            {loading ? 'Verifying...' : 'Verify & Continue'}
          </button>

          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#64748b', fontWeight: '600', fontSize: '0.95rem' }}>
              Didn't receive a code? <button type="button" style={{ background: 'none', border: 'none', color: '#1e293b', fontWeight: '800', cursor: 'pointer' }}>Resend</button>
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

export default VerifyOTP;

