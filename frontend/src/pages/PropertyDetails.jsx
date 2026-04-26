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
        <div className="animate-pulse" style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>
          Loading property details...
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
    price: `${property.currency || 'ETB'} ${Number(property.price).toLocaleString()}${property.status === 'for_rent' ? '/mo' : ''}`,
    statusLabel: property.status === 'for_rent' ? 'Rent' : 'Sale',
    location: `${property.location?.address || ''}, ${property.location?.city || ''}`.replace(/^,\s*/, ''),
    bedrooms: property.features?.bedrooms || 0,
    bathrooms: property.features?.bathrooms || 0,
    sqft: property.features?.areaSquareFeet || 0,
    amenities: property.features?.amenities || [],
    images: property.media?.photos?.length
      ? property.media.photos
      : ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200'],
  };

  return (
    <div className="property-details-page animate-fade-in-up">
      {/* Bento Gallery */}
      <div className="container" style={{ paddingTop: '2rem', marginBottom: '3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: '400px', gap: '1rem', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
          <div style={{ gridColumn: 'span 2', overflow: 'hidden' }}>
            <img src={p.images[0]} alt="Hero" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ gridColumn: 'span 1', overflow: 'hidden' }}>
            <img src={p.images[1] || p.images[0]} alt="Gallery 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ gridColumn: 'span 1', display: 'grid', gridTemplateRows: 'repeat(2, 1fr)', gap: '1rem' }}>
            <div style={{ overflow: 'hidden', borderRadius: 'var(--radius-md)' }}>
              <img src={p.images[2] || p.images[0]} alt="Gallery 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-md)' }}>
              <img src={p.images[0]} alt="More" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '800', cursor: 'pointer' }}>
                + {p.images.length} PHOTOS
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) 1fr', gap: '4rem', paddingBottom: '8rem' }}>
        {/* Left: Details */}
        <div>
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <span className={`badge ${p.statusLabel === 'Sale' ? 'badge-sale' : 'badge-rent'}`} style={{ padding: '0.4rem 1rem' }}>
                For {p.statusLabel}
              </span>
              <span className="badge" style={{ backgroundColor: '#f1f5f9', color: 'var(--text-main)', padding: '0.4rem 1rem' }}>
                {p.type?.toUpperCase()}
              </span>
            </div>
            <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-main)', lineHeight: '1.1', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              {p.title}
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', fontWeight: '600' }}>{p.location}</p>
          </div>

          {/* Specs Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '2rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', marginBottom: '3rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>{p.bedrooms}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>BEDROOMS</div>
            </div>
            <div style={{ borderLeft: '1px solid #f1f5f9' }}></div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>{p.bathrooms}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>BATHROOMS</div>
            </div>
            <div style={{ borderLeft: '1px solid #f1f5f9' }}></div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>{p.sqft}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>SQ. FOOTAGE</div>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '1.25rem' }}>Description</h2>
            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>{p.description}</p>
          </div>

          {/* Amenities */}
          {p.amenities.length > 0 && (
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '1.5rem' }}>Key Amenities</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {p.amenities.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: '#f8fafc', borderRadius: 'var(--radius-md)', fontWeight: '600' }}>
                    <div style={{ width: '4px', height: '16px', background: 'var(--primary)', borderRadius: '2px' }}></div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '1.5rem' }}>
              Reviews <span style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>({reviews.length})</span>
            </h2>

            {userInfo ? (
              <form onSubmit={handleReviewSubmit} style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
                  <label style={{ fontWeight: '700', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>RATING</label>
                  <select
                    value={reviewForm.rating}
                    onChange={e => setReviewForm(f => ({ ...f, rating: Number(e.target.value) }))}
                    className="input-base"
                    style={{ width: '130px' }}
                  >
                    {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                  </select>
                </div>
                <textarea
                  className="input-base"
                  rows="3"
                  placeholder="Share your experience with this property..."
                  value={reviewForm.comment}
                  onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
                  required
                  style={{ marginBottom: '1rem' }}
                />
                {reviewError && <p style={{ color: '#dc2626', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{reviewError}</p>}
                <button type="submit" className="btn-primary" style={{ padding: '0.75rem 2rem' }} disabled={reviewLoading}>
                  {reviewLoading ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700' }}>Login</Link> to leave a review.
              </p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {reviews.map(r => (
                <div key={r._id} style={{ padding: '1.5rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '800' }}>{r.author?.name || 'Anonymous'}</span>
                    <span style={{ color: '#f59e0b', fontWeight: '700' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{r.comment}</p>
                </div>
              ))}
              {reviews.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first!</p>}
            </div>
          </div>
        </div>

        {/* Right: Sticky Booking Sidebar */}
        <aside>
          <div className="glass" style={{ position: 'sticky', top: '6rem', padding: '2.5rem', borderRadius: 'var(--radius-xl)', background: 'white', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ color: 'var(--text-muted)', fontWeight: '700', fontSize: '0.875rem', letterSpacing: '1px', marginBottom: '0.5rem' }}>LISTING PRICE</p>
              <h2 style={{ fontSize: '2.75rem', fontWeight: '900', color: 'var(--primary)' }}>{p.price}</h2>
            </div>

            <div style={{ marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Status</span>
                <span style={{ fontWeight: '700', color: 'var(--secondary)' }}>
                  {property.isAvailable ? 'Available Now' : 'Not Available'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Security Deposit</span>
                <span style={{ fontWeight: '700' }}>1 Month Rent</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Contract Term</span>
                <span style={{ fontWeight: '700' }}>1 Year Min.</span>
              </div>
            </div>

            <button
              onClick={() => userInfo ? setIsBookingModalOpen(true) : navigate('/login')}
              className="btn-primary"
              style={{ width: '100%', padding: '1.25rem', marginBottom: '1rem', borderRadius: 'var(--radius-lg)', fontSize: '1.125rem' }}
            >
              Start Your Application
            </button>
            <button
              onClick={() => userInfo ? setIsBookingModalOpen(true) : navigate('/login')}
              className="btn-secondary"
              style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-lg)', fontWeight: '700' }}
            >
              Schedule a Tour
            </button>

            {property.owner && (
              <div style={{ marginTop: '2.5rem', paddingTop: '2.5rem', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.25rem', flexShrink: 0 }}>
                  {property.owner.name?.charAt(0).toUpperCase() || 'O'}
                </div>
                <div>
                  <p style={{ fontWeight: '800', margin: 0 }}>{property.owner.name || 'Property Owner'}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>{property.owner.email}</p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {isBookingModalOpen && (
        <BookingModal
          property={{ ...p, _id: property._id }}
          onClose={() => setIsBookingModalOpen(false)}
          onComplete={() => { setIsBookingModalOpen(false); navigate('/dashboard?tab=bookings'); }}
        />
      )}
    </div>
  );
};

export default PropertyDetails;
