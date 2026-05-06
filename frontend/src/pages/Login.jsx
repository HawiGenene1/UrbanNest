import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await loginUser(email, password);
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/dashboard');
      window.location.reload();
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page" style={{ background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* 1. Header */}
      <header style={{ padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '32px', height: '32px', background: '#0f172a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L4 9V21H20V9L12 3Z"/></svg>
          </div>
          <span style={{ fontWeight: '900', fontSize: '1.35rem', color: '#0f172a', letterSpacing: '-0.03em' }}>UrbanNest</span>
        </div>
        <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'none', color: '#64748b', cursor: 'pointer', padding: '0.5rem' }}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </header>

      <main className="auth-container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem 0' }}>
        
        {/* 2. Title & Subtitle */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>Welcome Back</h1>
          <p style={{ color: '#64748b', fontSize: '1.05rem', fontWeight: '500' }}>
            Sign in to manage your premium properties.
          </p>
        </div>

        {/* 3. Form Card */}
        <div className="auth-card">
          {/* Success Message from Signup */}
          {window.history.state?.usr?.message && !error && (
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#059669', padding: '0.85rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '700' }}>
              {window.history.state.usr.message}
            </div>
          )}

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.85rem', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '700' }}>
              {error}
            </div>
          )}

          <form onSubmit={submitHandler}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.6rem' }}>Email Address</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </span>
                <input 
                  type="email" 
                  className="auth-input" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#0f172a' }}>Password</label>
                <Link to="#" style={{ fontSize: '0.8rem', fontWeight: '700', color: '#10b981', textDecoration: 'none' }}>Forgot Password?</Link>
              </div>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                </span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="auth-input" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '1rem', border: 'none', background: 'none', color: '#94a3b8', cursor: 'pointer', padding: 0 }}
                >
                  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1.1rem', fontSize: '1.1rem', fontWeight: '800', background: '#001a3d', borderRadius: '12px', border: 'none', color: 'white', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,26,61,0.2)' }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="divider-container">
              <div className="divider-line"></div>
              <span className="divider-text">OR CONTINUE WITH</span>
              <div className="divider-line"></div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="button" className="social-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.5 12.2c0-.9-.08-1.5-.2-2.1H12v4h6.5c-.28 1.5-1.12 2.75-2.4 3.6v3h3.85c2.25-2.07 3.55-5.12 3.55-8.5z" fill="#4285F4"/><path d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.85-3c-1.07.72-2.44 1.15-4.1 1.15-3.15 0-5.82-2.13-6.77-5h-4v3.12C3.25 21.41 7.33 24 12 24z" fill="#34A853"/><path d="M5.23 14.25c-.24-.72-.38-1.48-.38-2.25s.14-1.53.38-2.25V6.63h-4C.48 8.16 0 10 0 12s.48 3.84 1.23 5.37l4-3.12z" fill="#FBBC05"/><path d="M12 4.75c1.76 0 3.35.6 4.6 1.8l3.43-3.43C17.95 1.07 15.24 0 12 0 7.33 0 3.25 2.59 1.23 6.63l4 3.12c.95-2.87 3.62-5 6.77-5z" fill="#EA4335"/></svg>
                Google
              </button>
              <button type="button" className="social-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.671-1.48 3.674-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.038-.013-3.182-1.221-3.22-4.857-.026-3.039 2.48-4.5 2.594-4.56-.039-.038-1.417-1.611-4.708-1.857-1.127-.104-2.316.571-3.29.571zm2.355-2.675c.823-1.002 1.378-2.39 1.226-3.774-1.19.048-2.63.793-3.486 1.791-.772.894-1.446 2.321-1.264 3.66 1.328.102 2.663-.647 3.524-1.677z"/></svg>
                Apple
              </button>
            </div>
          </form>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <p style={{ color: '#64748b', fontWeight: '600', fontSize: '1rem' }}>
            Don't have an account? <Link to="/signup" style={{ color: '#0f172a', fontWeight: '900', textDecoration: 'none' }}>Sign Up</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
