import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import DashboardSidebar from '../components/dashboards/DashboardSidebar';
import TenantDashboard from '../components/dashboards/TenantDashboard';
import OwnerDashboard from '../components/dashboards/OwnerDashboard';
import AgentDashboard from '../components/dashboards/AgentDashboard';
import AdminDashboard from '../components/dashboards/AdminDashboard';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  let userInfo = null;
  try {
    const storedUser = localStorage.getItem('userInfo');
    if (storedUser && storedUser !== 'undefined') {
      userInfo = JSON.parse(storedUser);
    }
  } catch (err) {
    console.error('Error parsing userInfo:', err);
  }
  const userRole = userInfo?.role || 'user';
  
  const [activeTab, setActiveTab] = useState('bookings');
  const [dataLoading, setDataLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('tab')) {
      setActiveTab(params.get('tab'));
    } else {
      if (userRole === 'owner') setActiveTab('properties');
      else if (userRole === 'agent') setActiveTab('leads');
      else if (userRole === 'admin') setActiveTab('overview');
      else setActiveTab('bookings');
    }
  }, [location.search, userRole]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    navigate(`/dashboard?tab=${tab}`);
  };

  const getNavItems = () => {
    switch(userRole) {
      case 'admin':
        return [
          { id: 'overview', label: 'Admin Overview' },
          { id: 'users', label: 'User Management' },
          { id: 'all-properties', label: 'Property Inventory' },
          { id: 'settings', label: 'System Settings' },
        ];
      case 'owner':
        return [
          { id: 'properties', label: 'My Properties' },
          { id: 'bookings', label: 'Booking Requests' },
          { id: 'income', label: 'Rental Income' },
          { id: 'maintenance', label: 'Maintenance Hub' },
          { id: 'profile', label: 'Settings' },
        ];
      case 'agent':
        return [
          { id: 'leads', label: 'Lead Management' },
          { id: 'viewings', label: 'Viewings Schedule' },
          { id: 'properties', label: 'Managed Inventory' },
          { id: 'commissions', label: 'Commissions' },
          { id: 'profile', label: 'Settings' },
        ];
      default: // tenant / user
        return [
          { id: 'bookings', label: 'My Bookings' },
          { id: 'viewings', label: 'Upcoming Viewings' },
          { id: 'saved', label: 'Saved Properties' },
          { id: 'messages', label: 'Messages / Inbox', count: 2 },
          { id: 'maintenance', label: 'Maintenance Requests' },
          { id: 'rent', label: 'Payment History' },
          { id: 'documents', label: 'Lease Documents' },
          { id: 'profile', label: 'Settings' },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="dashboard-page page-container" style={{ backgroundColor: '#fcfcfd', minHeight: '100vh', paddingBottom: 'var(--gap-2xl)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(0, 1fr))', gap: 'var(--gap-lg)' }}>
        <style>{`
          @media (min-width: 1024px) {
            .container { grid-template-columns: 320px 1fr !important; gap: var(--gap-xl) !important; }
          }
        `}</style>
        
        {/* Sidebar - Desktop Only */}
        <div className="desktop-only">
          <DashboardSidebar 
            userInfo={userInfo} 
            userRole={userRole} 
            navItems={navItems} 
            activeTab={activeTab} 
            onTabChange={handleTabChange} 
          />
        </div>

        <main className="animate-fade-in-up">
           {/* Mobile Header - Mockup Accurate */}
           <header className="mobile-only" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <button style={{ background: 'none', border: 'none', color: '#0f172a', padding: 0 }}>
                   <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>
                <span style={{ fontWeight: '900', fontSize: '1.35rem', color: '#1e293b', letterSpacing: '-0.03em' }}>
                  {userRole === 'admin' ? 'Admin Overview' : 'UrbanNest'}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{ position: 'relative', color: '#1e293b' }}>
                  <svg width="26" height="26" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                  <div style={{ position: 'absolute', top: '2px', right: '2px', width: '9px', height: '9px', background: '#ef4444', borderRadius: '50%', border: '2px solid white' }}></div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150" 
                  alt="Profile" 
                  style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #e2e8f0' }}
                />
              </div>
           </header>

           <nav className="desktop-only" style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)' }}>
              <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'none' }}>HOME</Link>
              <span>/</span>
              <span>DASHBOARD</span>
           </nav>
           
           <header className="desktop-only" style={{ marginBottom: '2rem' }}>
              <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: '900', color: '#1e293b' }}>
                {navItems.find(i => i.id === activeTab)?.label}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '0.5rem' }}>
                {userRole === 'admin' ? 'Monitor platform health, user activity, and system metrics.' :
                 userRole === 'owner' ? 'Oversee your property assets and financial performance.' : 
                 userRole === 'agent' ? 'Manage property portfolios and client communications.' :
                 'Track your sanctuary searches and active tenancies.'}
              </p>
           </header>

           <div className="dashboard-content-card" style={{ 
              background: 'transparent', 
              padding: 0
           }}>
              
              {userRole === 'user' && (
                <TenantDashboard 
                  userInfo={userInfo} 
                  activeTab={activeTab} 
                  dataLoading={dataLoading} 
                  setDataLoading={setDataLoading} 
                />
              )}

              {userRole === 'owner' && (
                <OwnerDashboard 
                  userInfo={userInfo} 
                  activeTab={activeTab} 
                  dataLoading={dataLoading} 
                  setDataLoading={setDataLoading} 
                />
              )}

              {userRole === 'agent' && (
                <AgentDashboard 
                  userInfo={userInfo} 
                  activeTab={activeTab} 
                  dataLoading={dataLoading} 
                  setDataLoading={setDataLoading} 
                />
              )}

              {userRole === 'admin' && (
                <AdminDashboard 
                  userInfo={userInfo} 
                  activeTab={activeTab}
                  dataLoading={dataLoading} 
                  setDataLoading={setDataLoading}
                />
              )}

           </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
