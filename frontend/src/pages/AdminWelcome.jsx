import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminWelcome = () => {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => navigate('/dashboard'), 800);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="auth-page" style={{ background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '2rem 1.5rem' }}>
      
      <main className="auth-container" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* Top Branding */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
           <div style={{ color: '#0f172a' }}>
             <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
           </div>
           <span style={{ fontSize: '1.85rem', fontWeight: '900', color: '#0f172a', letterSpacing: '-0.04em' }}>EstateManager Pro</span>
        </div>

        <div className="auth-card" style={{ textAlign: 'center', padding: '4rem 2.5rem', position: 'relative', overflow: 'hidden' }}>
          
          {/* Watermark Logo */}
          <div className="watermark-logo">
             <svg width="240" height="240" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L4 9V21H20V9L12 3ZM12 7.7C12.8 7.7 13.5 8.4 13.5 9.2V14.8H10.5V9.2C10.5 8.4 11.2 7.7 12 7.7ZM18 19H15.5V14.8C15.5 12.9 13.9 11.3 12 11.3C10.1 11.3 8.5 12.9 8.5 14.8V19H6V10.2L12 5.7L18 10.2V19Z"/></svg>
          </div>

          <div className="authenticated-pill">
             <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
             AUTHENTICATED
          </div>

          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.02em', lineHeight: '1.1' }}>
            Welcome,<br />Administrator
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.05rem', fontWeight: '500', marginBottom: '2.5rem' }}>
            Establishing secure connection to Admin Panel...
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
             <div className="boot-status-pill">
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                SSL ACTIVE
             </div>
             <div className="boot-status-pill">
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
                MAIN DB LINK
             </div>
          </div>

          <div className="boot-progress-container">
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: '900', color: '#1e293b', letterSpacing: '0.05em' }}>SYSTEM BOOTING</span>
                <span style={{ fontSize: '0.85rem', fontWeight: '900', color: '#0f172a' }}>{progress}%</span>
             </div>
             <div className="boot-progress-bar">
                <div className="boot-progress-fill" style={{ width: `${progress}%` }}></div>
             </div>
             <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic', fontWeight: '500' }}>
               Authorizing access to properties and tenant records
             </p>
          </div>

        </div>

      </main>

      <footer style={{ textAlign: 'center', padding: '2.5rem 0', color: '#64748b' }}>
         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.6rem' }}>
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            256-bit AES Encryption
         </div>
         <p style={{ fontSize: '0.85rem', fontWeight: '600', margin: '0.2rem 0' }}>User: admin@estatemanagerpro.com</p>
         <p style={{ fontSize: '0.85rem', fontWeight: '600', margin: 0 }}>IP Address: 192.168.1.XXX</p>
      </footer>

    </div>
  );
};

export default AdminWelcome;
