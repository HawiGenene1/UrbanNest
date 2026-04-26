import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  fetchMyBookings, fetchMyPayments, fetchMyMessages,
  fetchMyProperties, fetchOwnerStats, fetchAgentStats,
  createMaintenanceRequest, sendMessage, updateUser,
} from '../services/api';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const userRole = userInfo?.role || 'user';
  
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [myProperties, setMyProperties] = useState([]);
  const [stats, setStats] = useState({});
  const [dataLoading, setDataLoading] = useState(false);
  const [maintenanceForm, setMaintenanceForm] = useState({ propertyId: '', title: '', description: '', urgency: 'medium' });
  const [maintenanceMsg, setMaintenanceMsg] = useState('');
  const [profileForm, setProfileForm] = useState({ name: userInfo?.name || '', email: userInfo?.email || '' });
  const [profileMsg, setProfileMsg] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('tab')) {
      setActiveTab(params.get('tab'));
    } else {
      if (userRole === 'owner') setActiveTab('properties');
      else if (userRole === 'agent') setActiveTab('leads');
    }
  }, [location.search, userRole]);

  useEffect(() => {
    loadTabData(activeTab);
  }, [activeTab]);

  const loadTabData = async (tab) => {
    setDataLoading(true);
    try {
      if (tab === 'bookings') {
        const data = await fetchMyBookings();
        setBookings(data);
      } else if (tab === 'rent' || tab === 'income') {
        const data = await fetchMyPayments();
        setPayments(data);
      } else if (tab === 'messages') {
        const data = await fetchMyMessages();
        setMessages(data);
      } else if (tab === 'properties' || tab === 'leads') {
        const data = await fetchMyProperties();
        setMyProperties(data);
        if (userRole === 'owner') {
          const s = await fetchOwnerStats();
          setStats(s);
        } else if (userRole === 'agent') {
          const s = await fetchAgentStats();
          setStats(s);
        }
      }
    } catch (err) {
      console.error('Dashboard load error:', err);
    } finally {
      setDataLoading(false);
    }
  };

  const handleMaintenanceSubmit = async (e) => {
    e.preventDefault();
    try {
      await createMaintenanceRequest(maintenanceForm);
      setMaintenanceMsg('Request submitted successfully!');
      setMaintenanceForm({ propertyId: '', title: '', description: '', urgency: 'medium' });
    } catch (err) {
      setMaintenanceMsg(err.message);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      const updated = await updateUser(userInfo._id, profileForm);
      const newInfo = { ...userInfo, ...updated };
      localStorage.setItem('userInfo', JSON.stringify(newInfo));
      setProfileMsg('Settings saved!');
    } catch (err) {
      setProfileMsg(err.message);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    navigate(`/dashboard?tab=${tab}`);
  };

  // Strictly separated nav items
  const getNavItems = () => {
    switch(userRole) {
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
          { id: 'saved', label: 'Watchlist' },
          { id: 'rent', label: 'Rent & Payments' },
          { id: 'maintenance', label: 'Maintenance Requests' },
          { id: 'messages', label: 'Inbox', count: 2 },
          { id: 'profile', label: 'Settings' },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="dashboard-page page-container" style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '3rem' }}>
        
        <aside className="animate-fade-in-up" style={{ position: 'sticky', top: '6rem' }}>
          <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-2xl)', background: 'white', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
               <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: '900' }}>
                 {userInfo?.name?.substring(0, 2).toUpperCase() || 'JD'}
               </div>
               <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '0.25rem' }}>{userInfo?.name || 'Guest'}</h3>
               <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '600' }}>{userRole.toUpperCase()} ACCOUNT</p>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {navItems.map(item => (
                <button 
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', padding: '1rem 1.25rem', border: 'none', borderRadius: 'var(--radius-lg)',
                    background: activeTab === item.id ? 'var(--primary)' : 'transparent',
                    color: activeTab === item.id ? 'white' : 'var(--text-muted)',
                    fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                  }}
                >
                  <div style={{ width: '4px', height: '16px', borderRadius: '2px', background: activeTab === item.id ? 'white' : 'var(--primary)', flexShrink: 0 }}></div>
                  <span style={{ flex: 1 }}>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="animate-fade-in-up delay-200">
           <nav style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)' }}>
              <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'none' }}>HOME</Link>
              <span>/</span>
              <span>DASHBOARD</span>
           </nav>
           <header style={{ marginBottom: '3rem' }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: '900' }}>
                {navItems.find(i => i.id === activeTab)?.label}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '0.5rem' }}>
                {userRole === 'owner' ? 'Oversee your property assets and financial performance.' : 
                 userRole === 'agent' ? 'Manage property portfolios and client communications.' :
                 'Track your sanctuary searches and active tenancies.'}
              </p>
           </header>

           <div className="glass" style={{ minHeight: '600px', background: 'white', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--border-color)', padding: '2.5rem' }}>

              {dataLoading && (
                <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>Loading...</div>
              )}

              {/* BOOKINGS */}
              {!dataLoading && activeTab === 'bookings' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {bookings.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '4rem' }}>No bookings yet.</p>}
                  {bookings.map(b => (
                    <div key={b._id} style={{ display: 'flex', gap: '2rem', padding: '1.5rem', border: '1px solid #f1f5f9', borderRadius: 'var(--radius-xl)', alignItems: 'center', background: '#f8fafc' }}>
                      <img
                        src={b.property?.media?.photos?.[0] || 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=150'}
                        alt={b.property?.title}
                        style={{ width: '120px', height: '120px', borderRadius: 'var(--radius-lg)', objectFit: 'cover' }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>{b.property?.title || 'Property'}</h3>
                          <span className={`badge ${b.status === 'confirmed' ? 'badge-sale' : 'badge-rent'}`} style={{ fontWeight: '800' }}>{b.status?.toUpperCase()}</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>
                          {b.type} • {new Date(b.date).toLocaleDateString()} {b.timeSlot ? `• ${b.timeSlot}` : ''}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* OWNER PROPERTIES */}
              {!dataLoading && activeTab === 'properties' && userRole === 'owner' && (
                <div>
                  {stats.totalProperties !== undefined && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                      {[
                        { label: 'Properties', value: stats.totalProperties },
                        { label: 'Total Bookings', value: stats.totalBookings },
                        { label: 'Revenue (ETB)', value: stats.totalRevenue?.toLocaleString() || 0 },
                      ].map((s, i) => (
                        <div key={i} style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                          <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary)' }}>{s.value}</div>
                          <div style={{ color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.85rem' }}>{s.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {myProperties.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                      <h3 style={{ fontWeight: '800' }}>No active listings.</h3>
                      <button onClick={() => navigate('/properties/new')} className="btn-primary" style={{ marginTop: '1.5rem', padding: '1rem 2.5rem' }}>Add New Property</button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {myProperties.map(prop => (
                        <div key={prop._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', background: '#f8fafc', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                          <div>
                            <h4 style={{ fontWeight: '800', marginBottom: '0.25rem' }}>{prop.title}</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{prop.location?.city} • ETB {Number(prop.price).toLocaleString()}</p>
                          </div>
                          <span style={{ fontSize: '0.75rem', fontWeight: '900', padding: '0.35rem 0.75rem', borderRadius: '2rem', background: prop.approvalStatus === 'approved' ? '#ecfdf5' : '#fff7ed', color: prop.approvalStatus === 'approved' ? '#059669' : '#d97706' }}>
                            {prop.approvalStatus?.toUpperCase()}
                          </span>
                        </div>
                      ))}
                      <button onClick={() => navigate('/properties/new')} className="btn-primary" style={{ width: 'max-content', padding: '0.75rem 2rem', marginTop: '0.5rem' }}>+ Add Property</button>
                    </div>
                  )}
                </div>
              )}

              {/* AGENT LEADS */}
              {!dataLoading && (activeTab === 'leads' || activeTab === 'viewings') && userRole === 'agent' && (
                <div>
                  {stats.managedProperties !== undefined && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                      {[
                        { label: 'Managed Properties', value: stats.managedProperties },
                        { label: 'Active Leads', value: stats.activeLeads },
                        { label: 'Completed Deals', value: stats.completedDeals },
                      ].map((s, i) => (
                        <div key={i} style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                          <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary)' }}>{s.value}</div>
                          <div style={{ color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.85rem' }}>{s.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>
                    {myProperties.length === 0 ? 'No managed properties yet.' : `Managing ${myProperties.length} properties.`}
                  </p>
                </div>
              )}

              {/* RENT / INCOME */}
              {!dataLoading && (activeTab === 'rent' || activeTab === 'income') && (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div className="glass" style={{ padding: '2rem', background: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-xl)' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1px', opacity: 0.8 }}>
                        {userRole === 'owner' ? 'TOTAL RENTAL REVENUE' : 'TOTAL PAID'}
                      </p>
                      <h2 style={{ fontSize: '3rem', fontWeight: '900', margin: '1rem 0' }}>
                        ETB {payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0).toLocaleString()}
                      </h2>
                    </div>
                    <div style={{ padding: '2rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)' }}>
                      <p style={{ fontWeight: '700', color: 'var(--text-muted)', marginBottom: '1rem' }}>PAYMENT HISTORY</p>
                      <p style={{ fontWeight: '800', fontSize: '1.5rem' }}>{payments.length} transactions</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {payments.map(pay => (
                      <div key={pay._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 1.5rem', background: '#f8fafc', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                        <div>
                          <p style={{ fontWeight: '700' }}>{pay.property?.title || 'Property'}</p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{pay.type} • {new Date(pay.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ fontWeight: '800', color: 'var(--primary)' }}>ETB {pay.amount?.toLocaleString()}</p>
                          <span style={{ fontSize: '0.7rem', fontWeight: '900', color: pay.status === 'completed' ? '#059669' : '#d97706' }}>{pay.status?.toUpperCase()}</span>
                        </div>
                      </div>
                    ))}
                    {payments.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>No payment records yet.</p>}
                  </div>
                </div>
              )}

              {/* MAINTENANCE */}
              {!dataLoading && activeTab === 'maintenance' && (
                <div>
                  <h3 style={{ fontWeight: '800', marginBottom: '1.5rem' }}>Submit a Maintenance Request</h3>
                  <form onSubmit={handleMaintenanceSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px' }}>
                    <input className="input-base" placeholder="Property ID" value={maintenanceForm.propertyId} onChange={e => setMaintenanceForm(f => ({ ...f, propertyId: e.target.value }))} required />
                    <input className="input-base" placeholder="Issue Title" value={maintenanceForm.title} onChange={e => setMaintenanceForm(f => ({ ...f, title: e.target.value }))} required />
                    <textarea className="input-base" rows="3" placeholder="Describe the issue..." value={maintenanceForm.description} onChange={e => setMaintenanceForm(f => ({ ...f, description: e.target.value }))} required />
                    <select className="input-base" value={maintenanceForm.urgency} onChange={e => setMaintenanceForm(f => ({ ...f, urgency: e.target.value }))}>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="emergency">Emergency</option>
                    </select>
                    {maintenanceMsg && <p style={{ color: maintenanceMsg.includes('success') ? '#059669' : '#dc2626', fontWeight: '600' }}>{maintenanceMsg}</p>}
                    <button type="submit" className="btn-primary" style={{ width: 'max-content', padding: '0.75rem 2rem' }}>Submit Request</button>
                  </form>
                </div>
              )}

              {/* MESSAGES */}
              {!dataLoading && activeTab === 'messages' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {messages.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '4rem' }}>No messages yet.</p>}
                  {messages.map(msg => (
                    <div key={msg._id} style={{ padding: '1.25rem 1.5rem', background: msg.isRead ? '#f8fafc' : '#f0f4ff', borderRadius: 'var(--radius-lg)', border: `1px solid ${msg.isRead ? 'var(--border-color)' : 'var(--primary)'}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '800' }}>From: {msg.sender?.name}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(msg.createdAt).toLocaleDateString()}</span>
                      </div>
                      {msg.property && <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700', marginBottom: '0.25rem' }}>Re: {msg.property?.title}</p>}
                      <p style={{ color: 'var(--text-muted)' }}>{msg.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* PROFILE */}
              {!dataLoading && activeTab === 'profile' && (
                <form onSubmit={handleProfileSave} style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>FULL NAME</label>
                    <input type="text" className="input-base" value={profileForm.name} onChange={e => setProfileForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: '700', color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>EMAIL ADDRESS</label>
                    <input type="email" className="input-base" value={profileForm.email} onChange={e => setProfileForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                  {profileMsg && <p style={{ color: profileMsg.includes('saved') ? '#059669' : '#dc2626', fontWeight: '600' }}>{profileMsg}</p>}
                  <button type="submit" className="btn-primary" style={{ width: 'max-content', padding: '1rem 3rem', borderRadius: 'var(--radius-lg)' }}>Save Settings</button>
                </form>
              )}

           </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

