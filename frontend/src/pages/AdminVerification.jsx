import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminVerification = () => {
  const [otp, setOtp] = useState(['4', '8', '2', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(114); // 01:54
  const navigate = useNavigate();

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div className="auth-page" style={{ background: '#fcfcfd', minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '2rem 1.5rem' }}>
      
      <main className="auth-container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        <div className="auth-card" style={{ textAlign: 'center', padding: '3.5rem 2.5rem' }}>
          
          {/* Icon */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
            <div style={{ width: '80px', height: '80px', background: '#0f172a', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <svg width="40" height="40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            </div>
          </div>

          <h1 style={{ fontSize: '2.25rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>Admin Access</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: '600', marginBottom: '3rem' }}>2-Step Verification required</p>

          <div style={{ textAlign: 'left' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.75rem' }}>Verification Code</h2>
            <p style={{ color: '#64748b', fontSize: '0.95rem', fontWeight: '500', lineHeight: '1.5' }}>
              We've sent a 6-digit code to<br />
              <strong style={{ color: '#0f172a', fontWeight: '800' }}>ad***@estatemanager.pro</strong>
            </p>
          </div>

          {/* OTP Inputs */}
          <div className="otp-container">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                className={`otp-input ${!digit ? 'empty' : ''}`}
                value={digit || '-'}
                onChange={(e) => handleOtpChange(idx, e.target.value)}
                maxLength={1}
              />
            ))}
          </div>

          {/* Timer & Resend */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
            <div className="timer-text">
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              {formatTime(timeLeft)} remaining
            </div>
            <button style={{ background: 'none', border: 'none', color: '#0f172a', fontWeight: '800', fontSize: '0.95rem', cursor: 'pointer' }}>Resend Code</button>
          </div>

          {/* Action Button */}
          <button 
            onClick={() => navigate('/dashboard')}
            className="btn-primary" 
            style={{ width: '100%', padding: '1.1rem', fontSize: '1.1rem', fontWeight: '800', background: '#001a3d', borderRadius: '12px', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', boxShadow: '0 10px 20px rgba(0,26,61,0.15)' }}
          >
            Verify & Enter Dashboard
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>

          <div style={{ marginTop: '2.5rem', paddingTop: '2.5rem', borderTop: '1px solid #f1f5f9' }}>
             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', color: '#64748b', fontSize: '0.9rem', fontWeight: '600' }}>
               <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
               Encrypted session protocol active
             </div>
          </div>

        </div>

        {/* Footer Links */}
        <div className="verification-footer">
           <Link to="#" className="verification-link">
             <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
             Contact Support
           </Link>
           <Link to="/login" className="verification-link">
             <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
             Back to Login
           </Link>
        </div>

      </main>

      <footer style={{ textAlign: 'center', padding: '3rem 0' }}>
         <p style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: '800', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
           ESTATEMANAGER PRO © 2024 • ENTERPRISE DIVISION
         </p>
      </footer>

    </div>
  );
};

export default AdminVerification;
