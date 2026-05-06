import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  useEffect(() => {
    if (!booking) {
      navigate('/dashboard');
    }
  }, [booking, navigate]);

  if (!booking) return null;

  return (
    <div className="page-container container" style={{ minHeight: 'calc(100vh - 200px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1.5rem' }}>
      <div className="glass animate-fade-in-scale" style={{ width: '100%', maxWidth: '600px', padding: '3.5rem 3rem', borderRadius: 'var(--radius-2xl)', textAlign: 'center' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 1.5rem' }}>
          ✓
        </div>
        
        <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Booking Confirmed!</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem' }}>
          Your request for <strong style={{ color: 'var(--text-main)' }}>{booking.type === 'reservation' ? 'Reservation' : 'Property Viewing'}</strong> has been successfully placed.
        </p>

        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)', textAlign: 'left', marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text-main)', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Booking Summary</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>DATE</span>
              <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{new Date(booking.date).toLocaleDateString()}</span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>TIME SLOT</span>
              <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{booking.timeSlot}</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>STATUS</span>
              <span style={{ fontWeight: '700', color: '#f59e0b', textTransform: 'uppercase' }}>{booking.status}</span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>REFERENCE ID</span>
              <span style={{ fontWeight: '700', color: 'var(--text-main)', fontSize: '0.9rem' }}>#{booking._id.slice(-6).toUpperCase()}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/dashboard?tab=bookings" className="btn-primary" style={{ padding: '1rem 2rem', flex: 1, textDecoration: 'none' }}>
            View Dashboard
          </Link>
          <Link to="/properties" className="btn-secondary" style={{ padding: '1rem 2rem', flex: 1, textDecoration: 'none', background: '#f1f5f9', color: 'var(--text-main)' }}>
            Explore More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
