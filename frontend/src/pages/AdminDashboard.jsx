import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { fetchAdminStats, fetchUsers, fetchProperties, approveProperty, deleteUser, fetchAuditLogs } from '../services/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [pendingProperties, setPendingProperties] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (!userInfo || userInfo.role !== 'admin') navigate('/');
  }, [navigate]);

  useEffect(() => {
    loadTab(activeTab);
  }, [activeTab]);

  const loadTab = async (tab) => {
    setLoading(true);
    try {
      if (tab === 'analytics') {
        const s = await fetchAdminStats();
        setStats(s);
      } else if (tab === 'users') {
        const u = await fetchUsers();
        setUsers(u);
      } else if (tab === 'approvals') {
        const all = await fetchProperties('approvalStatus=pending');
        setPendingProperties(all);
      } else if (tab === 'logs') {
        const logs = await fetchAuditLogs();
        setAuditLogs(logs);
      }
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id, status) => {
    try {
      await approveProperty(id, status);
      setPendingProperties(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
    window.location.reload();
  };

  // Chart data (static for visual reference)
  const revenueData = [
    { name: 'Jan', revenue: 14000 }, { name: 'Feb', revenue: 13000 }, { name: 'Mar', revenue: 15000 },
    { name: 'Apr', revenue: 17800 }, { name: 'May', revenue: 16000 }, { name: 'Jun', revenue: 18500 },
  ];

  const occupancyData = [
    { name: 'Apartments', rate: 85 }, { name: 'Villas', rate: 92 }, { name: 'Studios', rate: 78 },
    { name: 'Offices', rate: 65 }, { name: 'Land', rate: 45 }
  ];

  const navItems = [
    { id: 'analytics', label: 'Executive Analytics' },
    { id: 'users', label: 'User Directory' },
    { id: 'approvals', label: 'Listings Approval', count: pendingProperties.length || null },
    { id: 'settings', label: 'Global Settings' },
    { id: 'logs', label: 'Audit & Security' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      
      {/* Premium Admin Sidebar */}
      <aside style={{ width: '300px', backgroundColor: '#0f172a', color: 'white', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', borderRight: '1px solid #1e293b' }}>
        <div style={{ padding: '2.5rem', borderBottom: '1px solid #1e293b' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-0.5px' }}>
            URBAN<span style={{ color: 'var(--primary)' }}>NEST</span>
          </h2>
          <span style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: '900', letterSpacing: '2px', textTransform: 'uppercase' }}>System Controller v2.0</span>
        </div>
        
        <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {navItems.map(item => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{ 
                width: '100%', textAlign: 'left', padding: '1rem 1.5rem', 
                background: activeTab === item.id ? 'var(--primary)' : 'transparent', 
                color: activeTab === item.id ? 'white' : '#94a3b8', 
                border: 'none', borderRadius: '0.75rem', fontWeight: '700', fontSize: '0.9rem',
                cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '1rem'
              }}
            >
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.count ? (
                <span style={{ backgroundColor: '#f43f5e', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '1rem', fontSize: '0.7rem' }}>{item.count}</span>
              ) : null}
            </button>
          ))}
        </nav>

        <div style={{ padding: '1.5rem' }}>
           <button onClick={logoutHandler} style={{ width: '100%', padding: '1rem', background: '#334155', color: 'white', border: 'none', borderRadius: 'var(--radius-lg)', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}>
             Logout Center
           </button>
        </div>
      </aside>

      {/* Main Control Canvas */}
      <main style={{ flex: 1, padding: 'var(--gap-xl) var(--gap-2xl)', overflowY: 'auto' }}>
        
        <header style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', margin: 0 }}>
                {navItems.find(i => i.id === activeTab)?.label}
              </h1>
              <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '0.5rem', fontWeight: '500' }}>Platform oversight: Jane Admin [Level 4 Authentication]</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
               <button className="btn-secondary" style={{ height: 'max-content', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>Export Logs</button>
               <button className="btn-primary" style={{ height: 'max-content', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>Refresh Feed</button>
            </div>
          </div>
        </header>

        {/* ANALYTICS VIEW */}
        {activeTab === 'analytics' && (
          <div className="animate-fade-in-up">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>Loading stats...</div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--gap-md)', marginBottom: 'var(--gap-lg)' }}>
                  {[
                    { label: 'TOTAL REVENUE', value: `ETB ${(stats.totalRevenue || 0).toLocaleString()}`, color: 'var(--primary)' },
                    { label: 'TOTAL USERS', value: stats.totalUsers || 0, color: '#6366f1' },
                    { label: 'PENDING APPROVALS', value: stats.pendingProperties || 0, color: '#f59e0b' },
                    { label: 'TOTAL BOOKINGS', value: stats.totalBookings || 0, color: '#10b981' },
                  ].map((stat, i) => (
                    <div key={i} className="glass" style={{ padding: '1.5rem', background: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid #e2e8f0' }}>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.7rem', fontWeight: '900', letterSpacing: '1px' }}>{stat.label}</p>
                      <h3 style={{ margin: '0.5rem 0', fontSize: '1.75rem', fontWeight: '900', color: '#0f172a' }}>{stat.value}</h3>
                      <span style={{ color: stat.color, fontWeight: '800', fontSize: '0.8rem' }}>Live</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--gap-lg)' }}>
                  <div className="glass" style={{ padding: '2rem', background: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ margin: '0 0 1.5rem 0', fontWeight: '900', fontSize: '1.1rem' }}>Revenue Trend</h3>
                    <div style={{ height: '300px' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={revenueData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                          <RechartsTooltip />
                          <Line type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={4} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="glass" style={{ padding: '2rem', background: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ margin: '0 0 1.5rem 0', fontWeight: '900', fontSize: '1.1rem' }}>Asset Distribution</h3>
                    <div style={{ height: '300px' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={occupancyData} layout="vertical">
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={100} tick={{ fontSize: 12, fontWeight: 700 }} />
                          <Bar dataKey="rate" fill="var(--secondary)" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* LISTINGS APPROVAL */}
        {activeTab === 'approvals' && (
          <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {loading && <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>Loading...</div>}
            {!loading && pendingProperties.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b', fontWeight: '600' }}>No pending listings.</div>
            )}
            {!loading && pendingProperties.map(p => (
              <div key={p._id} className="glass" style={{ padding: '1.5rem 2rem', background: 'white', borderRadius: 'var(--radius-xl)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                  <div style={{ width: '60px', height: '60px', background: '#f1f5f9', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                    {p.media?.photos?.[0] && <img src={p.media.photos[0]} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '800' }}>{p.title}</h4>
                    <p style={{ margin: '0.25rem 0 0', color: '#64748b', fontSize: '0.85rem', fontWeight: '600' }}>
                      {p.location?.city} • <span style={{ color: 'var(--primary)', fontWeight: '800' }}>ETB {Number(p.price).toLocaleString()}</span>
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button onClick={() => handleApprove(p._id, 'rejected')} className="btn-secondary" style={{ padding: '0.5rem 1.5rem', color: '#ef4444', borderColor: '#fecaca' }}>Reject</button>
                  <button onClick={() => handleApprove(p._id, 'approved')} className="btn-primary" style={{ padding: '0.5rem 2rem', borderRadius: 'var(--radius-md)' }}>Approve</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* USERS TABLE */}
        {activeTab === 'users' && (
          <div className="animate-fade-in-up" style={{ backgroundColor: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>Loading users...</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#f8fafc' }}>
                  <tr>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>USER</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>ROLE</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>JOINED</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'right', borderBottom: '1px solid #f1f5f9' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} style={{ borderBottom: '1px solid #f8fafc' }}>
                      <td style={{ padding: '1.25rem 2rem' }}>
                        <p style={{ fontWeight: '800', margin: 0 }}>{u.name}</p>
                        <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>{u.email}</p>
                      </td>
                      <td style={{ padding: '1.25rem 2rem' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: '900', padding: '0.25rem 0.75rem', borderRadius: '2rem', background: '#f1f5f9', color: 'var(--primary)' }}>{u.role.toUpperCase()}</span>
                      </td>
                      <td style={{ padding: '1.25rem 2rem', color: '#64748b', fontSize: '0.85rem' }}>
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '1.25rem 2rem', textAlign: 'right' }}>
                        <button onClick={() => handleDeleteUser(u._id)} style={{ border: 'none', background: 'none', color: '#ef4444', fontWeight: '800', fontSize: '0.8rem', cursor: 'pointer' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* AUDIT LOGS */}
        {activeTab === 'logs' && (
          <div className="animate-fade-in-up" style={{ backgroundColor: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>Loading logs...</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#f8fafc' }}>
                  <tr>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>ACTION</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>USER</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>RESOURCE</th>
                    <th style={{ padding: '1rem 2rem', textAlign: 'left', fontSize: '0.65rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>TIME</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map(log => (
                    <tr key={log._id} style={{ borderBottom: '1px solid #f8fafc' }}>
                      <td style={{ padding: '1rem 2rem', fontWeight: '700' }}>{log.action}</td>
                      <td style={{ padding: '1rem 2rem', color: '#64748b', fontSize: '0.85rem' }}>{log.user?.name || 'System'}</td>
                      <td style={{ padding: '1rem 2rem', color: '#64748b', fontSize: '0.85rem' }}>{log.targetResource}</td>
                      <td style={{ padding: '1rem 2rem', color: '#64748b', fontSize: '0.85rem' }}>{new Date(log.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                  {auditLogs.length === 0 && (
                    <tr><td colSpan="4" style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>No audit logs yet.</td></tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === 'settings' && (
          <div className="animate-fade-in-up" style={{ background: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid #e2e8f0', padding: '2.5rem', maxWidth: '600px' }}>
            <h3 style={{ fontWeight: '900', marginBottom: '1.5rem' }}>Global Settings</h3>
            <p style={{ color: '#64748b' }}>Platform configuration options will appear here.</p>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;

