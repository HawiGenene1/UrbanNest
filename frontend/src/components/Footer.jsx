import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: '#f8fafc', 
      color: '#64748b', 
      paddingTop: '6rem', 
      paddingBottom: '3rem', 
      marginTop: 'auto',
      borderTop: '1px solid #e2e8f0'
    }}>
      <div className="container">
        {/* Top Section */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '4rem',
          marginBottom: '4rem',
          alignItems: 'start'
        }}>
          {/* Brand & Contact Column */}
          <div style={{ gridColumn: 'span 1.5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
              </div>
              <h2 style={{ fontSize: '1.75rem', color: 'var(--primary)', fontWeight: '900', margin: 0 }}>
                UrbanNest
              </h2>
            </div>
            <p style={{ fontSize: '1rem', color: '#64748b', lineHeight: '1.7', marginBottom: '2rem', maxWidth: '400px' }}>
              Your trusted partner for luxury living and premium real estate. Connecting you with the world's most exceptional sanctuaries.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem' }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.6 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>Bole Road, Mega Building, Addis Ababa</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem' }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.6 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span>+251 911 234 567</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem' }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.6 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <span>contact@urbannest.com</span>
              </div>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 style={{ color: '#1e293b', fontWeight: '900', marginBottom: '2rem', fontSize: '1.1rem' }}>Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1rem' }}>
              <li><Link to="/properties" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Explore Properties</Link></li>
              <li><Link to="/map-search" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Map Discovery</Link></li>
              <li><Link to="/agent-search" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Find an Agent</Link></li>
              <li><Link to="/valuation" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Home Valuation</Link></li>
              <li><Link to="/mortgage" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Mortgage Advice</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 style={{ color: '#1e293b', fontWeight: '900', marginBottom: '2rem', fontSize: '1.1rem' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1rem' }}>
              <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>About Us</Link></li>
              <li><Link to="/careers" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Careers</Link></li>
              <li><Link to="/privacy" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Privacy Policy</Link></li>
              <li><Link to="/terms" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Terms of Service</Link></li>
              <li><Link to="/help" style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent' }} onMouseOver={e => e.currentTarget.style.borderBottom='1px solid var(--primary)'} onMouseOut={e => e.currentTarget.style.borderBottom='1px solid transparent'}>Help Center</Link></li>
            </ul>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', marginBottom: '2rem' }} />

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: '500', color: '#94a3b8' }}>
            © {new Date().getFullYear()} UrbanNest. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
