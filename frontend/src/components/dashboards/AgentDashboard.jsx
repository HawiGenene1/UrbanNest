import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  fetchMyProperties, 
  fetchAgentStats, 
  fetchAgentBookings,
  updateBookingStatus 
} from '../../services/api';

const AgentDashboard = ({ userInfo, activeTab, dataLoading, setDataLoading }) => {
  const [myProperties, setMyProperties] = useState([]);
  const [stats, setStats] = useState({});
  const [bookings, setBookings] = useState([]);
  
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setDataLoading(true);
    try {
      const pData = await fetchMyProperties();
      setMyProperties(pData);
      
      const sData = await fetchAgentStats();
      setStats(sData);

      const bData = await fetchAgentBookings();
      setBookings(bData);
    } catch (err) {
      console.error('Error loading agent dashboard data:', err);
    } finally {
      setDataLoading(false);
    }
  };

  const handleLeadAction = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status } : b));
    } catch (err) {
      console.error('Error updating lead status:', err);
    }
  };

  if (dataLoading) return (
    <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)' }}>
      <div className="animate-pulse" style={{ fontSize: '1.25rem', fontWeight: '700' }}>Syncing your network...</div>
    </div>
  );

  // ─── RENDER COMPONENTS ──────────────────────────────────────────────────────

  const renderLeads = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
       {bookings.filter(b => b.status === 'pending').length === 0 ? (
         <div className="glass" style={{ padding: '3rem', textAlign: 'center' }}>
           <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>No new leads at the moment.</p>
         </div>
       ) : (
         bookings.filter(b => b.status === 'pending').map(b => (
           <div key={b._id} className="glass" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.25rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', color: 'var(--primary)' }}>
                 {b.user?.name?.substring(0, 1)}
              </div>
              <div style={{ flex: 1 }}>
                 <h4 style={{ margin: 0, fontWeight: '800', fontSize: '1.05rem' }}>{b.user?.name}</h4>
                 <p style={{ margin: '0.2rem 0 0', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>Inquired for: {b.property?.title}</p>
                 <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700' }}>{b.type?.toUpperCase()} — {new Date(b.date).toLocaleDateString()}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                 <button onClick={() => handleLeadAction(b._id, 'confirmed')} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Accept</button>
                 <button onClick={() => handleLeadAction(b._id, 'cancelled')} style={{ background: 'none', border: '1px solid #fee2e2', color: '#ef4444', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', fontWeight: '700' }}>Decline</button>
              </div>
           </div>
         ))
       )}
    </div>
  );

  const renderViewings = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
       <div className="glass" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: '800' }}>Today's Schedule</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
             {bookings.filter(b => b.status === 'confirmed').length === 0 ? (
               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>No viewings scheduled for today.</p>
             ) : (
               bookings.filter(b => b.status === 'confirmed').map(b => (
                 <div key={b._id} style={{ display: 'flex', gap: '1rem', borderLeft: '3px solid var(--primary)', paddingLeft: '1rem' }}>
                    <div style={{ minWidth: '70px', fontWeight: '900', fontSize: '0.95rem' }}>{b.timeSlot || '10:00 AM'}</div>
                    <div>
                       <h4 style={{ margin: 0, fontWeight: '800', fontSize: '1rem' }}>{b.property?.title}</h4>
                       <p style={{ margin: '0.2rem 0 0', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Client: {b.user?.name}</p>
                    </div>
                 </div>
               ))
             )}
          </div>
       </div>
    </div>
  );

  const renderInventory = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
       {myProperties.length === 0 ? (
         <div className="glass" style={{ padding: '3rem', textAlign: 'center', gridColumn: '1/-1' }}>
           <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>No properties assigned to you.</p>
         </div>
       ) : (
         myProperties.map(p => (
           <div key={p._id} className="glass card-hover" style={{ overflow: 'hidden' }}>
              <div style={{ height: '180px', position: 'relative' }}>
                <img src={p.media?.photos?.[0] || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Property" />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: p.isAvailable ? '#10b981' : '#ef4444', color: 'white', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: '900' }}>
                   {p.isAvailable ? 'AVAILABLE' : 'LEASED'}
                </div>
              </div>
              <div style={{ padding: '1.25rem' }}>
                 <h4 style={{ margin: '0 0 0.5rem', fontWeight: '800' }}>{p.title}</h4>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: '900', color: 'var(--primary)' }}>{p.price.toLocaleString()} Birr</span>
                    <Link to={`/properties/${p._id}`} style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', textDecoration: 'none' }}>Preview</Link>
                 </div>
              </div>
           </div>
         ))
       )}
    </div>
  );

  const renderCommissions = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          <div className="glass" style={{ padding: '1.5rem' }}>
             <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>MTD Commission</p>
             <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.75rem', fontWeight: '900' }}>{stats.mtdCommissions?.toLocaleString() || '12,450'} Birr</h3>
          </div>
          <div className="glass" style={{ padding: '1.5rem' }}>
             <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Deals Closed</p>
             <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.75rem', fontWeight: '900' }}>{stats.completedDeals || 0}</h3>
          </div>
          <div className="glass" style={{ padding: '1.5rem' }}>
             <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Leads</p>
             <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.75rem', fontWeight: '900' }}>{stats.activeLeads || 0}</h3>
          </div>
       </div>
    </div>
  );

  return (
    <div className="agent-dashboard-container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {activeTab === 'leads' && renderLeads()}
      {activeTab === 'viewings' && renderViewings()}
      {activeTab === 'properties' && renderInventory()}
      {activeTab === 'commissions' && renderCommissions()}
      
      {(!activeTab || activeTab === 'overview') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           {renderCommissions()}
           <div className="dashboard-section-header" style={{ marginTop: '1rem' }}>
              <h2 className="dashboard-section-title">Today's Viewings</h2>
           </div>
           {renderViewings()}
           <div className="dashboard-section-header" style={{ marginTop: '1rem' }}>
              <h2 className="dashboard-section-title">New Leads</h2>
           </div>
           {renderLeads()}
        </div>
      )}
    </div>
  );
};

export default AgentDashboard;
