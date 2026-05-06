import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  fetchMyProperties, 
  fetchOwnerStats, 
  fetchMyBookings, 
  fetchMyPayments, 
  fetchOwnerMaintenance,
  updateBookingStatus,
  updateProperty
} from '../../services/api';

const OwnerDashboard = ({ userInfo, activeTab, dataLoading, setDataLoading }) => {
  const [myProperties, setMyProperties] = useState([]);
  const [stats, setStats] = useState({});
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setDataLoading(true);
    try {
      const pData = await fetchMyProperties();
      setMyProperties(pData);
      
      const sData = await fetchOwnerStats();
      setStats(sData);
      
      const bData = await fetchMyBookings();
      setBookings(bData);
      
      const payData = await fetchMyPayments();
      setPayments(payData);

      const mData = await fetchOwnerMaintenance();
      setMaintenance(mData);
    } catch (err) {
      console.error('Error loading owner dashboard data:', err);
    } finally {
      setDataLoading(false);
    }
  };

  const handleBookingAction = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status } : b));
    } catch (err) {
      console.error('Error updating booking status:', err);
    }
  };

  if (dataLoading) return (
    <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)' }}>
      <div className="animate-pulse" style={{ fontSize: '1.25rem', fontWeight: '700' }}>Analyzing your portfolio...</div>
    </div>
  );

  // ─── RENDER COMPONENTS ──────────────────────────────────────────────────────

  const renderProperties = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
       {myProperties.length === 0 ? (
         <div className="glass" style={{ padding: '3rem', textAlign: 'center', gridColumn: '1/-1' }}>
           <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>No properties in your portfolio yet.</p>
           <Link to="/list-property" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>Add First Property</Link>
         </div>
       ) : (
         myProperties.map(p => (
           <div key={p._id} className="glass card-hover" style={{ overflow: 'hidden' }}>
              <div style={{ height: '200px', position: 'relative' }}>
                <img src={p.media?.photos?.[0] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Property" />
                <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: p.approvalStatus === 'approved' ? '#10b981' : '#f59e0b', color: 'white', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: '900' }}>
                  {p.approvalStatus?.toUpperCase()}
                </div>
              </div>
              <div style={{ padding: '1.5rem' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800' }}>{p.title}</h3>
                    <span style={{ fontWeight: '900', color: 'var(--primary)' }}>{p.price.toLocaleString()} Birr</span>
                 </div>
                 <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>{p.location?.address}</p>
                 <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button onClick={() => navigate(`/edit-property/${p._id}`)} className="btn-secondary" style={{ flex: 1, fontSize: '0.8rem' }}>Edit</button>
                    <Link to={`/properties/${p._id}`} className="btn-primary" style={{ flex: 1, fontSize: '0.8rem', textAlign: 'center' }}>View Live</Link>
                 </div>
              </div>
           </div>
         ))
       )}
    </div>
  );

  const renderBookings = () => (
    <div className="glass" style={{ overflow: 'hidden' }}>
       <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Applicant</th>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Property</th>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Date</th>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Status</th>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
             {bookings.length === 0 ? (
               <tr><td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No booking requests yet.</td></tr>
             ) : (
               bookings.map(b => (
                 <tr key={b._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1.25rem' }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.8rem' }}>
                             {b.user?.name?.substring(0, 1)}
                          </div>
                          <span style={{ fontWeight: '700' }}>{b.user?.name}</span>
                       </div>
                    </td>
                    <td style={{ padding: '1.25rem', fontSize: '0.9rem', fontWeight: '600' }}>{b.property?.title}</td>
                    <td style={{ padding: '1.25rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{new Date(b.date).toLocaleDateString()}</td>
                    <td style={{ padding: '1.25rem' }}>
                       <span style={{ 
                         padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: '800',
                         background: b.status === 'confirmed' ? '#ecfdf5' : b.status === 'pending' ? '#fff7ed' : '#fef2f2',
                         color: b.status === 'confirmed' ? '#059669' : b.status === 'pending' ? '#d97706' : '#dc2626'
                       }}>
                         {b.status?.toUpperCase()}
                       </span>
                    </td>
                    <td style={{ padding: '1.25rem' }}>
                       {b.status === 'pending' && (
                         <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={() => handleBookingAction(b._id, 'confirmed')} style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.4rem', borderRadius: '4px', cursor: 'pointer' }}>
                               <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                            </button>
                            <button onClick={() => handleBookingAction(b._id, 'cancelled')} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.4rem', borderRadius: '4px', cursor: 'pointer' }}>
                               <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                         </div>
                       )}
                    </td>
                 </tr>
               ))
             )}
          </tbody>
       </table>
    </div>
  );

  const renderIncome = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          <div className="glass" style={{ padding: '1.5rem' }}>
             <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Revenue</p>
             <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.75rem', fontWeight: '900' }}>{stats.totalRevenue?.toLocaleString() || 0} Birr</h3>
          </div>
          <div className="glass" style={{ padding: '1.5rem' }}>
             <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Occupancy Rate</p>
             <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.75rem', fontWeight: '900' }}>{Math.round(stats.occupancyRate || 0)}%</h3>
          </div>
          <div className="glass" style={{ padding: '1.5rem' }}>
             <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Bookings</p>
             <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.75rem', fontWeight: '900' }}>{stats.totalBookings || 0}</h3>
          </div>
       </div>

       <div className="glass" style={{ padding: '2rem', height: '400px' }}>
          <h3 style={{ marginTop: 0, marginBottom: '2rem', fontSize: '1.25rem', fontWeight: '800' }}>Revenue Growth</h3>
          <ResponsiveContainer width="100%" height="100%">
             <BarChart data={[
               { name: 'Jan', amount: 4000 },
               { name: 'Feb', amount: 3000 },
               { name: 'Mar', amount: 2000 },
               { name: 'Apr', amount: 2780 },
               { name: 'May', amount: 1890 },
               { name: 'Jun', amount: 2390 },
             ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)' }} />
                <Bar dataKey="amount" fill="var(--primary)" radius={[6, 6, 0, 0]} />
             </BarChart>
          </ResponsiveContainer>
       </div>
    </div>
  );

  const renderMaintenance = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
       {maintenance.length === 0 ? (
         <div className="glass" style={{ padding: '3rem', textAlign: 'center', gridColumn: '1/-1' }}>
           <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>No pending maintenance issues.</p>
         </div>
       ) : (
         maintenance.map(r => (
           <div key={r._id} className="glass" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                 <span style={{ fontSize: '0.65rem', fontWeight: '900', color: 'white', background: r.urgency === 'High' ? '#ef4444' : '#3b82f6', padding: '0.25rem 0.6rem', borderRadius: '4px', textTransform: 'uppercase' }}>{r.urgency}</span>
                 <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#10b981' }}>{r.status || 'Active'}</span>
              </div>
              <h4 style={{ margin: '0 0 0.5rem', fontWeight: '800' }}>{r.title}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Reported by: {r.tenant?.name}</p>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <span style={{ fontSize: '0.8rem', fontWeight: '700' }}>{r.property?.title}</span>
                 <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Assign Task</button>
              </div>
           </div>
         ))
       )}
    </div>
  );

  return (
    <div className="owner-dashboard-container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {activeTab === 'properties' && renderProperties()}
      {activeTab === 'bookings' && renderBookings()}
      {activeTab === 'income' && renderIncome()}
      {activeTab === 'maintenance' && renderMaintenance()}
      {(!activeTab || activeTab === 'overview') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           {renderIncome()}
           <div className="dashboard-section-header" style={{ marginTop: '1rem' }}>
              <h2 className="dashboard-section-title">Recent Activity</h2>
           </div>
           {renderBookings()}
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
