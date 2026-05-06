import { useState, useEffect } from 'react';
import { 
  fetchUsers, 
  updateUser, 
  deleteUser, 
  fetchProperties, 
  approveProperty, 
  fetchAdminStats, 
  fetchAuditLogs 
} from '../../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';

const AdminDashboard = ({ userInfo, activeTab, dataLoading, setDataLoading }) => {
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [stats, setStats] = useState({});
  const [auditLogs, setAuditLogs] = useState([]);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setDataLoading(true);
    try {
      if (activeTab === 'users') {
        const uData = await fetchUsers();
        setUsers(uData);
      } else if (activeTab === 'all-properties') {
        const pData = await fetchProperties();
        setProperties(pData);
      } else if (activeTab === 'audit') {
        const aData = await fetchAuditLogs();
        setAuditLogs(aData);
      } else { // overview
        const sData = await fetchAdminStats();
        setStats(sData);
      }
    } catch (err) {
      console.error('Error loading admin dashboard data:', err);
    } finally {
      setDataLoading(false);
    }
  };

  const handleUserUpdate = async (id, data) => {
    try {
      await updateUser(id, data);
      setUsers(prev => prev.map(u => u._id === id ? { ...u, ...data } : u));
    } catch (err) {
      console.error('Error updating user:', err);
    }
  };

  const handlePropertyApproval = async (id, status) => {
    try {
      await approveProperty(id, status);
      setProperties(prev => prev.map(p => p._id === id ? { ...p, approvalStatus: status } : p));
    } catch (err) {
      console.error('Error approving property:', err);
    }
  };

  if (dataLoading) return (
    <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)' }}>
      <div className="animate-pulse" style={{ fontSize: '1.25rem', fontWeight: '700' }}>Accessing central control...</div>
    </div>
  );

  // ─── RENDER COMPONENTS ──────────────────────────────────────────────────────

  const renderOverview = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {[
            { label: 'Total Users', value: stats.totalUsers || 0, color: 'var(--primary)' },
            { label: 'Total Revenue', value: `${(stats.totalRevenue || 0).toLocaleString()} Birr`, color: '#10b981' },
            { label: 'Live Listings', value: stats.totalProperties || 0, color: '#3b82f6' },
            { label: 'Pending Approvals', value: stats.pendingProperties || 0, color: '#f59e0b' }
          ].map((card, i) => (
            <div key={i} className="glass" style={{ padding: '1.5rem' }}>
               <p style={{ margin: 0, fontSize: '0.75rem', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase' }}>{card.label}</p>
               <h3 style={{ margin: '0.5rem 0 0', fontSize: '1.75rem', fontWeight: '900', color: '#1e293b' }}>{card.value}</h3>
            </div>
          ))}
       </div>

       <div className="glass" style={{ padding: '2rem', height: '400px' }}>
          <h3 style={{ marginTop: 0, marginBottom: '2.5rem', fontSize: '1.25rem', fontWeight: '800' }}>Platform Revenue Trend</h3>
          <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={[
               { name: 'Jan', amount: 4000 }, { name: 'Feb', amount: 3000 }, { name: 'Mar', amount: 5000 },
               { name: 'Apr', amount: 4780 }, { name: 'May', amount: 6890 }, { name: 'Jun', amount: 8390 },
             ]}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)' }} />
                <Area type="monotone" dataKey="amount" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
             </AreaChart>
          </ResponsiveContainer>
       </div>
    </div>
  );

  const renderUsers = () => (
    <div className="glass" style={{ overflow: 'hidden' }}>
       <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>User</th>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Role</th>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Status</th>
              <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
             {users.map(u => (
               <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1.25rem' }}>
                     <div>
                        <p style={{ margin: 0, fontWeight: '700' }}>{u.name}</p>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#94a3b8' }}>{u.email}</p>
                     </div>
                  </td>
                  <td style={{ padding: '1.25rem' }}>
                     <select 
                       value={u.role} 
                       onChange={(e) => handleUserUpdate(u._id, { role: e.target.value })}
                       style={{ padding: '0.4rem', borderRadius: '6px', border: '1px solid #e2e8f0', fontWeight: '600', fontSize: '0.85rem' }}
                     >
                        <option value="user">User</option>
                        <option value="owner">Owner</option>
                        <option value="agent">Agent</option>
                        <option value="admin">Admin</option>
                     </select>
                  </td>
                  <td style={{ padding: '1.25rem' }}>
                     <span style={{ 
                       padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: '800',
                       background: u.isSuspended ? '#fef2f2' : '#ecfdf5',
                       color: u.isSuspended ? '#dc2626' : '#059669'
                     }}>
                        {u.isSuspended ? 'SUSPENDED' : 'ACTIVE'}
                     </span>
                  </td>
                  <td style={{ padding: '1.25rem' }}>
                     <button 
                       onClick={() => handleUserUpdate(u._id, { isSuspended: !u.isSuspended })}
                       style={{ background: u.isSuspended ? '#10b981' : '#ef4444', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer' }}
                     >
                        {u.isSuspended ? 'Unsuspend' : 'Suspend'}
                     </button>
                  </td>
               </tr>
             ))}
          </tbody>
       </table>
    </div>
  );

  const renderInventory = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
       {properties.map(p => (
         <div key={p._id} className="glass" style={{ overflow: 'hidden' }}>
            <div style={{ height: '160px', position: 'relative' }}>
               <img src={p.media?.photos?.[0] || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="P" />
               <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: p.approvalStatus === 'approved' ? '#10b981' : p.approvalStatus === 'pending' ? '#f59e0b' : '#ef4444', color: 'white', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.6rem', fontWeight: '900' }}>
                  {p.approvalStatus?.toUpperCase()}
               </div>
            </div>
            <div style={{ padding: '1.25rem' }}>
               <h4 style={{ margin: 0, fontWeight: '800', fontSize: '1rem', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.title}</h4>
               <p style={{ margin: '0.4rem 0 1rem', fontSize: '0.8rem', color: '#94a3b8', fontWeight: '600' }}>Owner: {p.owner?.name}</p>
               {p.approvalStatus === 'pending' && (
                 <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => handlePropertyApproval(p._id, 'approved')} className="btn-primary" style={{ flex: 1, fontSize: '0.75rem', padding: '0.5rem' }}>Approve</button>
                    <button onClick={() => handlePropertyApproval(p._id, 'rejected')} style={{ flex: 1, fontSize: '0.75rem', padding: '0.5rem', background: '#fef2f2', border: '1px solid #fee2e2', color: '#ef4444', borderRadius: 'var(--radius-md)', fontWeight: '800' }}>Reject</button>
                 </div>
               )}
            </div>
         </div>
       ))}
    </div>
  );

  return (
    <div className="admin-dashboard-container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'users' && renderUsers()}
      {activeTab === 'all-properties' && renderInventory()}
      
      {/* Default/Landing */}
      {!activeTab && renderOverview()}
    </div>
  );
};

export default AdminDashboard;
