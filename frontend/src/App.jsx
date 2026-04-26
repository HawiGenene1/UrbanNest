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
import AddProperty from './pages/AddProperty';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminPage = location.pathname.startsWith('/admin');
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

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
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
              <h1 className="logo-brand" style={{ margin: 0, fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.025em' }}>
                <Link to="/" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s ease' }} onMouseOver={(e) => e.target.style.opacity = '0.7'} onMouseOut={(e) => e.target.style.opacity = '1'}>
                  UrbanNest
                </Link>
              </h1>
              
              <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/properties" className="nav-link">Properties</Link>
                <Link to="/map" className="nav-link">Map Search</Link>
                {userInfo && <Link to="/documents" className="nav-link">Documents</Link>}
                {userInfo && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
                {userInfo && userInfo.role === 'admin' && <Link to="/admin" className="nav-link" style={{ color: 'var(--accent)' }}>Admin Panel</Link>}
              </div>
            </div>
            
            <div className="nav-actions" style={{ display: 'flex', gap: '0.75rem' }}>
              {isHomePage && !userInfo && (
                <>
                  <Link to="/login" className="btn-secondary" style={{ padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-md)', fontWeight: '600', color: 'var(--text-main)' }}>Login</Link>
                  <Link to="/signup" className="btn-primary" style={{ padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>Sign Up</Link>
                </>
              )}
              {userInfo && (
                <button onClick={logoutHandler} className="btn-secondary" style={{ padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-md)', fontWeight: '600', border: '1px solid #fee2e2', background: '#fef2f2', color: '#ef4444' }}>
                  Logout
                </button>
              )}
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
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/new" element={
          <ProtectedRoute allowedRoles={['owner', 'agent', 'admin']}>
            <AddProperty />
          </ProtectedRoute>
        } />
        <Route path="/properties/:id" element={<PropertyDetails />} />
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
        <Route path="/" element={<Home />} />
      </Routes>
      {!isAdminPage && <Footer />}
    </div>
  );
}

export default App;
