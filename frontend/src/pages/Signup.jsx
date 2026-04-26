import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await registerUser(name, email, password, role);
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/dashboard');
      window.location.reload();
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundImage: 'url("https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative'
    }}>
      {/* Overlay to darken background */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(8px)' }}></div>

      <div className="animate-fade-in-scale" style={{ 
        position: 'relative',
        width: '100%', 
        maxWidth: '520px', 
        padding: '3rem', 
        borderRadius: 'var(--radius-2xl)', 
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        zIndex: 1
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Join UrbanNest</h2>
          <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Create an account to start your property journey</p>
        </div>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontWeight: '600', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={submitHandler} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="animate-fade-in-up delay-100">
            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.875rem', color: 'var(--text-main)' }}>FULL NAME</label>
            <input 
              type="text" 
              id="name" 
              className="input-base" 
              placeholder="John Doe" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ paddingLeft: '1rem', border: '1px solid #e2e8f0', background: '#f8fafc' }}
              required 
            />
          </div>
          <div className="animate-fade-in-up delay-200">
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.875rem', color: 'var(--text-main)' }}>EMAIL ADDRESS</label>
            <input 
              type="email" 
              id="email" 
              className="input-base" 
              placeholder="john@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ paddingLeft: '1rem', border: '1px solid #e2e8f0', background: '#f8fafc' }}
              required 
            />
          </div>
          <div className="animate-fade-in-up delay-300">
            <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.875rem', color: 'var(--text-main)' }}>PASSWORD</label>
            <input 
              type="password" 
              id="password" 
              className="input-base" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingLeft: '1rem', border: '1px solid #e2e8f0', background: '#f8fafc' }}
              required 
            />
          </div>
          <div className="animate-fade-in-up delay-400">
            <label htmlFor="role" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.875rem', color: 'var(--text-main)' }}>I AM A</label>
            <select
              id="role"
              className="input-base"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ border: '1px solid #e2e8f0', background: '#f8fafc' }}
            >
              <option value="user">Tenant / Buyer</option>
              <option value="owner">Property Owner</option>
              <option value="agent">Agent</option>
            </select>
          </div>
          
          <button type="submit" className="btn-primary animate-fade-in-up delay-400" style={{ padding: '1rem', fontSize: '1rem', fontWeight: '700', width: '100%', marginTop: '0.75rem' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid #f1f5f9', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700' }}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;

