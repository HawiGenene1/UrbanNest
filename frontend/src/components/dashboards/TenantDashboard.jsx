import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  fetchMyBookings, 
  fetchMyPayments, 
  fetchMyMessages, 
  fetchMyMaintenance, 
  fetchMyFavorites, 
  fetchMyDocuments,
  toggleFavorite,
  createMaintenanceRequest,
  sendMessage,
  updateBookingStatus
} from '../../services/api';

const TenantDashboard = ({ userInfo, activeTab, dataLoading, setDataLoading }) => {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [documents, setDocuments] = useState([]);
  
  // Form States
  const [showMaintModal, setShowMaintModal] = useState(false);
  const [maintForm, setMaintForm] = useState({ propertyId: '', title: '', description: '', urgency: 'medium' });
  const [replyText, setReplyText] = useState('');
  const [selectedMsg, setSelectedMsg] = useState(null);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setDataLoading(true);
    try {
      if (activeTab === 'bookings' || activeTab === 'viewings') {
        const data = await fetchMyBookings();
        setBookings(data);
      } else if (activeTab === 'messages') {
        const data = await fetchMyMessages();
        setMessages(data);
      } else if (activeTab === 'rent') {
        const data = await fetchMyPayments();
        setPayments(data);
      } else if (activeTab === 'maintenance') {
        const data = await fetchMyMaintenance();
        setMaintenance(data);
      } else if (activeTab === 'saved') {
        const data = await fetchMyFavorites();
        setFavorites(data);
      } else if (activeTab === 'documents') {
        const data = await fetchMyDocuments();
        setDocuments(data);
      }
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setDataLoading(false);
    }
  };

  const handleMaintSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await createMaintenanceRequest(maintForm);
      setMaintenance([res, ...maintenance]);
      setShowMaintModal(false);
      setMaintForm({ propertyId: '', title: '', description: '', urgency: 'medium' });
    } catch (err) {
      alert('Failed to submit request: ' + err.message);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!replyText || !selectedMsg) return;
    try {
      const res = await sendMessage({
        receiverId: selectedMsg.sender?._id,
        propertyId: selectedMsg.property?._id,
        content: replyText
      });
      setReplyText('');
      alert('Message sent successfully!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await updateBookingStatus(id, 'cancelled');
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status: 'cancelled' } : b));
    } catch (err) {
      console.error(err);
    }
  };

  if (dataLoading) return (
    <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)' }}>
      <div className="animate-pulse" style={{ fontSize: '1.25rem', fontWeight: '700' }}>Syncing your dashboard...</div>
    </div>
  );

  // ─── RENDER HELPERS ────────────────────────────────────────────────────────

  const renderMaintenance = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
       <button 
         onClick={() => setShowMaintModal(true)}
         className="btn-primary" style={{ alignSelf: 'flex-start', padding: '0.75rem 1.5rem' }}
       >
         + New Maintenance Request
       </button>
       
       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {maintenance.length === 0 ? (
            <div className="glass" style={{ padding: '3rem', textAlign: 'center', gridColumn: '1/-1' }}>
              <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>No maintenance history.</p>
            </div>
          ) : (
            maintenance.map(r => (
              <div key={r._id} className="glass animate-fade-in" style={{ padding: '1.5rem' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: '900', color: 'white', background: r.urgency === 'high' ? '#ef4444' : '#3b82f6', padding: '0.25rem 0.6rem', borderRadius: '4px', textTransform: 'uppercase' }}>{r.urgency}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: '800', color: r.status === 'resolved' ? '#10b981' : '#f59e0b' }}>{r.status?.toUpperCase()}</span>
                 </div>
                 <h4 style={{ margin: '0 0 0.5rem', fontWeight: '800' }}>{r.title}</h4>
                 <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{r.description}</p>
                 <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', fontSize: '0.8rem', color: '#94a3b8', fontWeight: '600' }}>
                    Unit: {r.property?.title || 'Active Tenancy'}
                 </div>
              </div>
            ))
          )}
       </div>

       {showMaintModal && (
         <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div className="glass" style={{ width: '100%', maxWidth: '500px', padding: '2rem', background: 'white' }}>
               <h3 style={{ marginTop: 0, fontWeight: '900' }}>Report an Issue</h3>
               <form onSubmit={handleMaintSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>Related Property</label>
                    <select 
                      required
                      value={maintForm.propertyId}
                      onChange={(e) => setMaintForm({...maintForm, propertyId: e.target.value})}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                    >
                      <option value="">Select Property</option>
                      {bookings.filter(b => b.status === 'confirmed').map(b => (
                        <option key={b.property?._id} value={b.property?._id}>{b.property?.title}</option>
                      ))}
                    </select>
                  </div>
                  <input 
                    type="text" placeholder="Issue Title (e.g. Leaking Pipe)" required
                    value={maintForm.title} onChange={(e) => setMaintForm({...maintForm, title: e.target.value})}
                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                  <textarea 
                    placeholder="Describe the issue in detail..." required rows="4"
                    value={maintForm.description} onChange={(e) => setMaintForm({...maintForm, description: e.target.value})}
                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', resize: 'none' }}
                  ></textarea>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                     <button type="button" onClick={() => setShowMaintModal(false)} className="btn-secondary" style={{ flex: 1 }}>Cancel</button>
                     <button type="submit" className="btn-primary" style={{ flex: 1 }}>Submit Request</button>
                  </div>
               </form>
            </div>
         </div>
       )}
    </div>
  );

  const renderMessages = () => (
    <div style={{ display: 'grid', gridTemplateColumns: selectedMsg ? '1fr 1fr' : '1fr', gap: '1.5rem' }}>
       <div className="glass" style={{ overflow: 'hidden' }}>
          {messages.length === 0 ? (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
               <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>No messages found.</p>
            </div>
          ) : (
            messages.map(m => (
              <div 
                key={m._id} 
                onClick={() => setSelectedMsg(m)}
                style={{ 
                  padding: '1.5rem', borderBottom: '1px solid var(--border-color)', cursor: 'pointer',
                  background: selectedMsg?._id === m._id ? '#f8fafc' : 'white'
                }}
              >
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '800' }}>{m.sender?.name}</span>
                    <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{new Date(m.createdAt).toLocaleDateString()}</span>
                 </div>
                 <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.content}</p>
              </div>
            ))
          )}
       </div>

       {selectedMsg && (
         <div className="glass animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
               <h4 style={{ margin: 0, fontWeight: '900' }}>Conversation with {selectedMsg.sender?.name}</h4>
               <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700' }}>Re: {selectedMsg.property?.title}</p>
            </div>
            <div style={{ flex: 1, marginBottom: '1.5rem', background: '#f8fafc', padding: '1rem', borderRadius: '12px' }}>
               <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.5' }}>{selectedMsg.content}</p>
            </div>
            <form onSubmit={handleSendMessage}>
               <textarea 
                 value={replyText} onChange={(e) => setReplyText(e.target.value)}
                 placeholder="Type your reply..."
                 style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '1rem', resize: 'none' }}
               ></textarea>
               <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Reply</button>
            </form>
         </div>
       )}
    </div>
  );

  return (
    <div className="tenant-dashboard-container animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {activeTab === 'bookings' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
           {bookings.length === 0 ? (
             <div className="glass" style={{ padding: '3rem', textAlign: 'center', gridColumn: '1/-1' }}>
               <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>No active bookings.</p>
               <Link to="/properties" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>Explore Properties</Link>
             </div>
           ) : (
             bookings.map(b => (
               <div key={b._id} className="glass card-hover" style={{ overflow: 'hidden' }}>
                  <div style={{ height: '160px', position: 'relative' }}>
                    <img src={b.property?.media?.photos?.[0] || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Property" />
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: b.status === 'confirmed' ? '#10b981' : b.status === 'cancelled' ? '#ef4444' : '#f59e0b', color: 'white', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)', fontSize: '0.65rem', fontWeight: '900', textTransform: 'uppercase' }}>
                      {b.status}
                    </div>
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                     <h3 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '0.25rem' }}>{b.property?.title}</h3>
                     <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>{b.property?.location?.address}</p>
                     {b.status === 'pending' && (
                       <button onClick={() => handleCancelBooking(b._id)} style={{ width: '100%', background: '#fef2f2', color: '#ef4444', border: 'none', padding: '0.6rem', borderRadius: '8px', fontWeight: '800', fontSize: '0.8rem', cursor: 'pointer' }}>Cancel Request</button>
                     )}
                  </div>
               </div>
             ))
           )}
        </div>
      )}
      
      {activeTab === 'viewings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
           {bookings.filter(b => b.status === 'confirmed').map(b => (
             <div key={b._id} className="glass" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.25rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', background: 'var(--primary-light)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                   <span style={{ fontSize: '0.7rem', fontWeight: '900', color: 'var(--primary)' }}>{new Date(b.date).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</span>
                   <span style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--primary)' }}>{new Date(b.date).getDate()}</span>
                </div>
                <div style={{ flex: 1 }}>
                   <h4 style={{ margin: 0, fontWeight: '800' }}>Viewing at {b.property?.title}</h4>
                   <p style={{ margin: '0.2rem 0 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Time: {b.timeSlot || '10:30 AM'}</p>
                </div>
                <button onClick={() => handleCancelBooking(b._id)} style={{ border: '1px solid #fee2e2', color: '#ef4444', background: 'none', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: '800', fontSize: '0.8rem' }}>Cancel</button>
             </div>
           ))}
        </div>
      )}

      {activeTab === 'saved' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
           {favorites.map(p => (
             <div key={p._id} className="glass card-hover" style={{ overflow: 'hidden' }}>
                <div style={{ height: '180px', position: 'relative' }}>
                  <img src={p.media?.photos?.[0] || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600"} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="P" />
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <h4 style={{ margin: '0 0 0.5rem', fontWeight: '800' }}>{p.title}</h4>
                  <p style={{ color: 'var(--primary)', fontWeight: '900' }}>{p.price.toLocaleString()} Birr</p>
                  <Link to={`/properties/${p._id}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', fontSize: '0.8rem' }}>View Details</Link>
                </div>
             </div>
           ))}
        </div>
      )}

      {activeTab === 'messages' && renderMessages()}
      {activeTab === 'maintenance' && renderMaintenance()}
      
      {activeTab === 'rent' && (
        <div className="glass" style={{ overflow: 'hidden' }}>
           <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Item</th>
                  <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Date</th>
                  <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Amount</th>
                  <th style={{ padding: '1.25rem', fontSize: '0.8rem', fontWeight: '800', color: '#64748b' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                 {payments.map(p => (
                   <tr key={p._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '1.25rem', fontWeight: '700' }}>{p.description || 'Monthly Rent'}</td>
                      <td style={{ padding: '1.25rem' }}>{new Date(p.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '1.25rem', fontWeight: '800' }}>{p.amount?.toLocaleString()} Birr</td>
                      <td style={{ padding: '1.25rem' }}>
                         <span style={{ color: '#059669', background: '#ecfdf5', padding: '0.3rem 0.75rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: '900' }}>PAID</span>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
      )}

      {activeTab === 'documents' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
           {documents.map((doc, idx) => (
             <div key={idx} className="glass" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{ width: '40px', height: '40px', background: '#fef2f2', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
                   <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                </div>
                <div style={{ flex: 1 }}>
                   <h4 style={{ margin: 0, fontWeight: '800', fontSize: '0.9rem' }}>{doc.name}</h4>
                   <p style={{ margin: '0.2rem 0 0', color: '#94a3b8', fontSize: '0.7rem', fontWeight: '700' }}>{doc.type}</p>
                </div>
                <a href={doc.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>
                   <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                </a>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default TenantDashboard;
