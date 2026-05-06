import { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import Dashboard from './pages/Dashboard';
import MapSearch from './pages/MapSearch';
import Documents from './pages/Documents';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminVerification from './pages/AdminVerification';
import AdminWelcome from './pages/AdminWelcome';
import AddProperty from './pages/AddProperty';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import VerifyOTP from './pages/VerifyOTP';
import BookingConfirmation from './pages/BookingConfirmation';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import BottomNav from './components/BottomNav';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminPage = location.pathname.startsWith('/admin');
  let userInfo = null;
  try {
    const storedUser = localStorage.getItem('userInfo');
    if (storedUser && storedUser !== 'undefined') {
      userInfo = JSON.parse(storedUser);
    }
  } catch (err) {
    console.error('Error parsing userInfo:', err);
    localStorage.removeItem('userInfo');
  }
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
    window.location.reload();
  };

  const isHomePage = location.pathname === '/';

  return (
    <div className="app-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isAdminPage && (
        <nav className="glass sticky-nav" style={{ 
          position: 'sticky', 
          top: 0, 
          zIndex: 1000, 
          padding: '1.25rem 0',
          borderBottom: '1px solid var(--border-color)',
          transition: 'all 0.3s ease'
        }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <h1 className="logo-brand" style={{ margin: 0, fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.025em', flex: 1 }}>
              <Link to="/" style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.75rem', transition: 'all 0.3s ease' }} onMouseOver={(e) => e.target.style.opacity = '0.8'} onMouseOut={(e) => e.target.style.opacity = '1'}>
                <div style={{ width: '36px', height: '36px', background: 'var(--primary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 4px 12px rgba(99,102,241,0.3)' }}>
                  <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L4 9V21H20V9L12 3ZM12 7.7C12.8 7.7 13.5 8.4 13.5 9.2V14.8H10.5V9.2C10.5 8.4 11.2 7.7 12 7.7ZM18 19H15.5V14.8C15.5 12.9 13.9 11.3 12 11.3C10.1 11.3 8.5 12.9 8.5 14.8V19H6V10.2L12 5.7L18 10.2V19Z"/></svg>
                </div>
                <span style={{ fontWeight: '900' }}>UrbanNest</span>
              </Link>
            </h1>
            
            {/* Desktop Navigation Links */}
            <div className="nav-links desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', justifyContent: 'center' }}>
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/properties" className="nav-link">Properties</Link>
              <Link to="/map" className="nav-link">Map Search</Link>
              <Link to="/properties/new" className="nav-link">List Your Property</Link>
              <Link to="/about" className="nav-link">About Us</Link>
              {userInfo && userInfo.role === 'admin' && <Link to="/admin" className="nav-link" style={{ color: 'var(--accent)' }}>Admin Panel</Link>}
            </div>
            
            {/* Header Actions */}
            <div className="nav-actions" style={{ display: 'flex', gap: '1rem', flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
              
              {/* Smart Search Bar (Desktop) */}
              <div className="header-search desktop-only" style={{ position: 'relative' }}>
                <input type="text" placeholder="Search..." style={{ padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '2rem', border: '1px solid var(--border-color)', background: '#f8fafc', outline: 'none', width: '200px' }} />
                <svg style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', width: '1rem', height: '1rem', color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>

              {userInfo ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  {/* Notification Bell */}
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', color: 'var(--text-main)', padding: '0.5rem' }}>
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                    <span style={{ position: 'absolute', top: '8px', right: '8px', background: '#ef4444', width: '8px', height: '8px', borderRadius: '50%', border: '2px solid white' }}></span>
                  </button>

                  {/* Profile Dropdown */}
                  <div style={{ position: 'relative' }}>
                    <button 
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.25rem' }}
                    >
                      <div style={{ width: '40px', height: '40px', background: 'var(--primary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.9rem' }}>
                        {userInfo?.name?.substring(0, 1).toUpperCase() || 'U'}
                      </div>
                      <svg width="12" height="12" fill="currentColor" viewBox="0 0 20 20" style={{ transform: showProfileMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"></path></svg>
                    </button>

                    {showProfileMenu && (
                      <div className="glass animate-fade-in" style={{ position: 'absolute', top: '120%', right: 0, width: '220px', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-xl)', padding: '0.75rem', zIndex: 1001 }}>
                        <div style={{ padding: '0.75rem', borderBottom: '1px solid #f1f5f9', marginBottom: '0.5rem' }}>
                          <div style={{ fontWeight: '800', fontSize: '0.9rem' }}>{userInfo?.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{userInfo?.email}</div>
                        </div>
                        <Link to="/dashboard" onClick={() => setShowProfileMenu(false)} style={{ display: 'block', padding: '0.75rem', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600', fontSize: '0.85rem' }} onMouseOver={(e) => e.target.style.background = '#f8fafc'} onMouseOut={(e) => e.target.style.background = 'transparent'}>Dashboard</Link>
                        <Link to="/dashboard?tab=profile" onClick={() => setShowProfileMenu(false)} style={{ display: 'block', padding: '0.75rem', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'var(--text-main)', fontWeight: '600', fontSize: '0.85rem' }} onMouseOver={(e) => e.target.style.background = '#f8fafc'} onMouseOut={(e) => e.target.style.background = 'transparent'}>Settings</Link>
                        <div style={{ borderTop: '1px solid #f1f5f9', marginTop: '0.5rem', paddingTop: '0.5rem' }}>
                          <button onClick={logoutHandler} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: '0.75rem', borderRadius: 'var(--radius-md)', color: '#ef4444', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }} onMouseOver={(e) => e.target.style.background = '#fff1f2'} onMouseOut={(e) => e.target.style.background = 'transparent'}>Logout</button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                  <Link to="/login" style={{ 
                    color: 'var(--text-main)', 
                    textDecoration: 'underline', 
                    fontWeight: '700', 
                    fontSize: '0.85rem',
                    whiteSpace: 'nowrap'
                  }}>Sign in</Link>
                  <Link to="/signup" className="btn-primary" style={{ 
                    padding: '0.6rem 1.25rem', 
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '0.85rem',
                    fontWeight: '800',
                    whiteSpace: 'nowrap'
                  }}>Get Started</Link>
                </div>
              )}

              {/* Hamburger Menu (Mobile) */}
              <button className="mobile-menu-btn mobile-only" style={{ display: 'flex', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)', padding: '0.25rem' }}>
                <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              </button>
            </div>
          </div>
        </nav>
      )}

      <Routes>
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/verify" element={<AdminVerification />} />
        <Route path="/admin/welcome" element={<AdminWelcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/new" element={
          <ProtectedRoute allowedRoles={['owner', 'agent', 'admin']}>
            <AddProperty />
          </ProtectedRoute>
        } />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="/booking-confirmation" element={
          <ProtectedRoute>
            <BookingConfirmation />
          </ProtectedRoute>
        } />
        <Route path="/map" element={<MapSearch />} />
        <Route path="/documents" element={
          <ProtectedRoute>
            <Documents />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/" element={<Home />} />
      </Routes>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <BottomNav />}
    </div>
  );
}

export default App;
