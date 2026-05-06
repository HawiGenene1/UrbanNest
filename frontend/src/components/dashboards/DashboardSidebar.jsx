import { Link } from 'react-router-dom';

const DashboardSidebar = ({ userInfo, userRole, navItems, activeTab, onTabChange }) => {
  return (
    <aside className="animate-fade-in-left" style={{ position: 'sticky', top: '2rem' }}>
      <div className="glass" style={{ 
        padding: '2rem', 
        borderRadius: 'var(--radius-3xl)', 
        background: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(226, 232, 240, 0.5)', 
        boxShadow: 'var(--shadow-xl)' 
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
           <div style={{ 
             width: '90px', height: '90px', 
             background: 'linear-gradient(135deg, var(--primary) 0%, #3b82f6 100%)', 
             color: 'white', borderRadius: '24px', 
             margin: '0 auto 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', 
             fontSize: '2.25rem', fontWeight: '900',
             boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.25)',
             transform: 'rotate(-3deg)'
           }}>
             {userInfo?.name?.substring(0, 2).toUpperCase() || 'JD'}
           </div>
           <h3 style={{ fontSize: '1.25rem', fontWeight: '900', marginBottom: '0.25rem', color: '#1e293b' }}>{userInfo?.name || 'Guest'}</h3>
           <div style={{ 
             display: 'inline-block', 
             padding: '0.25rem 0.75rem', 
             background: 'rgba(37, 99, 235, 0.1)', 
             color: 'var(--primary)', 
             borderRadius: '20px', 
             fontSize: '0.65rem', 
             fontWeight: '900', 
             letterSpacing: '1px' 
           }}>
             {userRole.toUpperCase()} ACCOUNT
           </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {navItems.map(item => (
            <button 
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className="card-hover"
              style={{ 
                display: 'flex', alignItems: 'center', gap: '1.25rem', width: '100%', padding: '1rem 1.25rem', 
                border: 'none', borderRadius: 'var(--radius-xl)',
                background: activeTab === item.id ? 'var(--primary)' : 'transparent',
                color: activeTab === item.id ? 'white' : '#64748b',
                fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
                textAlign: 'left'
              }}
            >
              <div style={{ 
                width: '6px', height: '6px', borderRadius: '50%', 
                background: activeTab === item.id ? 'white' : '#cbd5e1',
                boxShadow: activeTab === item.id ? '0 0 10px white' : 'none'
              }}></div>
              <span style={{ flex: 1, fontSize: '0.95rem' }}>{item.label}</span>
              {item.count && (
                <span style={{ 
                  background: activeTab === item.id ? 'rgba(255,255,255,0.2)' : '#fee2e2', 
                  color: activeTab === item.id ? 'white' : '#ef4444',
                  padding: '2px 8px', borderRadius: '8px', fontSize: '0.65rem', fontWeight: '900'
                }}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: '3rem', borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
           <button 
             onClick={() => {
               localStorage.removeItem('userInfo');
               window.location.href = '/login';
             }}
             style={{ 
               width: '100%', padding: '1rem', background: '#fef2f2', border: 'none', borderRadius: 'var(--radius-xl)',
               color: '#ef4444', fontWeight: '800', cursor: 'pointer', transition: 'all 0.2s',
               display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem'
             }}
           >
             <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
             Sign Out
           </button>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
