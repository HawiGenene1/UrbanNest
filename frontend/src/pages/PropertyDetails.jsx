import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import BookingModal from '../components/BookingModal';
import { fetchPropertyById, fetchPropertyReviews, createReview } from '../services/api';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [propData, reviewData] = await Promise.all([
          fetchPropertyById(id),
          fetchPropertyReviews(id),
        ]);
        setProperty(propData);
        setReviews(reviewData);
      } catch (err) {
        setError('Property not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!userInfo) return navigate('/login');
    setReviewLoading(true);
    setReviewError('');
    try {
      const newReview = await createReview({ propertyId: id, ...reviewForm });
      setReviews(prev => [newReview, ...prev]);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      setReviewError(err.message);
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '10rem 0', textAlign: 'center' }}>
        <div className="animate-pulse" style={{ color: 'var(--text-main)', fontSize: '1.25rem', fontWeight: '700' }}>
          Loading your dream home...
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container" style={{ padding: '10rem 0', textAlign: 'center', color: '#dc2626' }}>
        {error || 'Property not found.'}{' '}
        <Link to="/properties" style={{ color: 'var(--primary)', fontWeight: '700' }}>Explore others</Link>
      </div>
    );
  }

  const p = {
    ...property,
    priceFormatted: `${property.currency === 'USD' ? '$' : '€'}${Number(property.price).toLocaleString()}`,
    statusLabel: property.status === 'for_rent' ? 'For Rent' : 'For Sale',
    locationFull: `${property.location?.address || ''}, ${property.location?.city || ''}, ${property.location?.state || ''} ${property.location?.zipCode || ''}`.trim(),
    bedrooms: property.features?.bedrooms || 0,
    bathrooms: property.features?.bathrooms || 0,
    sqft: property.features?.areaSquareFeet || 0,
    amenities: property.features?.amenities || [],
    images: property.media?.photos?.length
      ? property.media.photos
      : ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200'],
  };

  return (
    <div className="property-details-page">
      {/* Mobile Header Overlay */}
      <div className="mobile-only" style={{ position: 'absolute', top: '1rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
        <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        </button>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
          </button>
          <button style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </div>

      {/* Hero Image / Gallery */}
      <div style={{ position: 'relative', height: '450px', overflow: 'hidden' }}>
        <img src={p.images[activeImage]} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div className="property-card-heart" style={{ top: '1rem', right: '1rem' }}>
          <svg width="20" height="20" fill="none" stroke="#ef4444" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
        </div>
        <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'rgba(0,0,0,0.6)', color: 'white', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v8H8V8z"></path></svg>
          {activeImage + 1} / {p.images.length}
        </div>
      </div>

      <div className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 5 }}>
        <div style={{ background: 'white', borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0', padding: '2rem 1.5rem', boxShadow: '0 -10px 40px rgba(0,0,0,0.05)' }}>
          {/* Header Info */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span className="badge" style={{ background: '#f1f5f9', color: '#1e293b', fontWeight: '800', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.7rem' }}>
                {p.statusLabel?.toUpperCase()}
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></div>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#10b981' }}>AVAILABLE</span>
              </div>
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: '#1e293b', margin: 0, lineHeight: '1.2' }}>{p.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.95rem', marginTop: '0.75rem', fontWeight: '500' }}>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              {p.locationFull}
            </div>
          </div>

          {/* Feature Grid */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
            <div className="detail-feature-box" style={{ flex: 1 }}>
              <span className="value">{p.bedrooms}</span>
              <span className="label">Beds</span>
            </div>
            <div className="detail-feature-box" style={{ flex: 1 }}>
              <span className="value">{p.bathrooms}</span>
              <span className="label">Baths</span>
            </div>
            <div className="detail-feature-box" style={{ flex: 1 }}>
              <span className="value">{p.sqft.toLocaleString()}</span>
              <span className="label">Sqft</span>
            </div>
          </div>

          {/* Price Section */}
          <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-xl)', marginBottom: '2.5rem', border: '1px solid #f1f5f9' }}>
             <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: '700', color: '#64748b', marginBottom: '0.5rem' }}>MONTHLY INVESTMENT</p>
             <h2 style={{ margin: 0, fontSize: '2.25rem', fontWeight: '900', color: '#0f172a' }}>{p.priceFormatted}</h2>
          </div>

          {/* About Section */}
          <div style={{ marginBottom: 'var(--gap-xl)' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e293b', marginBottom: 'var(--gap-sm)' }}>The Space</h3>
            <p style={{ color: '#64748b', lineHeight: '1.8', fontSize: '1rem', margin: 0 }}>
              {p.description}
            </p>
          </div>

          {/* Amenities */}
          <div style={{ marginBottom: 'var(--gap-xl)' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1e293b', marginBottom: 'var(--gap-md)' }}>Premium Features</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--gap-md)' }}>
              {(p.amenities.length > 0 ? p.amenities : ['Infinity Pool', 'Private Gym', 'Valet Parking', '24/7 Security']).map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-sm)', color: '#475569', fontWeight: '700', fontSize: '0.9rem' }}>
                  <div style={{ width: '20px', height: '20px', background: '#e0e7ff', color: '#4338ca', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>✦</div>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Agent Card */}
          <div className="agent-card" style={{ background: '#0f172a', color: 'white' }}>
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400" alt="Agent" className="agent-photo" style={{ border: '2px solid rgba(255,255,255,0.2)' }} />
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: 0, fontWeight: '800', fontSize: '1.1rem' }}>Marcus Sterling</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: '600' }}>Senior Associate</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="sticky-action-bar">
        <button 
          className="btn-schedule"
          onClick={() => userInfo ? setIsBookingModalOpen(true) : navigate('/login')}
        >
          Schedule Viewing
        </button>
        <button className="btn-options">
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
        </button>
      </div>

      {isBookingModalOpen && (
        <BookingModal
          property={{ ...p, _id: property._id }}
          onClose={() => setIsBookingModalOpen(false)}
          onComplete={(booking) => { setIsBookingModalOpen(false); navigate('/booking-confirmation', { state: { booking } }); }}
        />
      )}
    </div>
  );
};

export default PropertyDetails;

