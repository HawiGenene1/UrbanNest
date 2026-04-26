import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useJsApiLoader, GoogleMap, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { fetchProperties } from '../services/api';

const MAP_CENTER = { lat: 9.005401, lng: 38.763611 };

const Properties = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();

  const toggleFavorite = (e, id) => {
    e.preventDefault();
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  useEffect(() => {
    const search = searchParams.get('search') || '';
    setSearchTerm(search);
    loadProperties();
  }, []);

  const loadProperties = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchProperties();
      setProperties(data);
    } catch (err) {
      setError('Failed to load properties. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });
  
  const [activeMarker, setActiveMarker] = useState(null);

  // Normalize API property to display shape
  const normalize = (p) => ({
    id: p._id,
    title: p.title,
    location: `${p.location?.address || ''}, ${p.location?.city || ''}`.trim().replace(/^,\s*/, ''),
    price: `${p.currency || 'ETB'} ${Number(p.price).toLocaleString()}${p.status === 'for_rent' ? '/mo' : ''}`,
    type: p.type ? p.type.charAt(0).toUpperCase() + p.type.slice(1) : 'Property',
    status: p.status === 'for_rent' ? 'For Rent' : 'For Sale',
    beds: p.features?.bedrooms || 0,
    baths: p.features?.bathrooms || 0,
    sqft: p.features?.areaSquareFeet || 0,
    rating: 4.5,
    img: p.media?.photos?.[0] || 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600',
    lat: p.location?.coordinates?.lat || 9.005401,
    lng: p.location?.coordinates?.lng || 38.763611,
  });

  const filteredProperties = properties.map(normalize).filter(p => {
    const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = category === 'All' || p.type.toLowerCase() === category.toLowerCase();
    return matchSearch && matchCategory;
  });

  return (
    <div className="properties-page page-container" style={{ minHeight: '100vh' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)' }}>
          <Link to="/" style={{ color: 'var(--primary)' }}>HOME</Link>
          <span style={{ opacity: 0.5 }}>/</span>
          <span style={{ color: 'var(--text-main)' }}>PROPERTIES</span>
        </nav>

        {/* Header Section */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>Explore Properties</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Find your perfect sanctuary from our curated selection in Addis Ababa.</p>
        </div>

        {/* Floating Filter Bar */}
        <div className="filter-bar animate-fade-in-up">
          <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
            <div style={{ position: 'relative', flex: 2 }}>
              <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5, fontSize: '0.75rem', fontWeight: '800' }}>SEARCH</span>
              <input 
                type="text" 
                className="input-base" 
                placeholder="Search location, neighborhood..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '2.5rem', border: 'none', background: '#f8fafc' }}
              />
            </div>
            <select 
              className="input-base" 
              style={{ flex: 1, border: 'none', background: '#f8fafc' }} 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Residential">Residential</option>
              <option value="Apartment">Apartments</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>
          
          <div className="view-toggle">
            <button 
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
            <button 
              className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
            <button 
              className={`view-toggle-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              Map
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
          <span style={{ fontWeight: '600', color: 'var(--text-muted)' }}>
            {loading ? 'Loading...' : <>Showing <span style={{ color: 'var(--primary)' }}>{filteredProperties.length}</span> listings</>}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Sort by: 
            <select style={{ border: 'none', background: 'transparent', fontWeight: '700', color: 'var(--text-main)', cursor: 'pointer', outline: 'none' }}>
              <option>Recommended</option>
              <option>Newest First</option>
              <option>Price: High to Low</option>
              <option>Price: Low to High</option>
            </select>
          </div>
        </div>

        {/* MAP VIEW */}
        {viewMode === 'map' && (
          <div className="animate-fade-in-up" style={{ height: '70vh', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--border-color)', position: 'relative' }}>
            {!isLoaded ? (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', background: '#f1f5f9' }}>
                <div className="animate-pulse">Loading Google Maps...</div>
              </div>
            ) : (
              <GoogleMap
                mapContainerStyle={{ width: '100%', height: '100%' }}
                center={MAP_CENTER}
                zoom={13}
                options={{ 
                  styles: [{ featureType: 'all', elementType: 'all', stylers: [{ saturation: -20 }] }], 
                  disableDefaultUI: true, 
                  zoomControl: true 
                }}
              >
                {filteredProperties.map((p) => (
                  <MarkerF key={p.id} position={{ lat: p.lat, lng: p.lng }} onClick={() => setActiveMarker(p.id)}>
                    {activeMarker === p.id && (
                      <InfoWindowF onCloseClick={() => setActiveMarker(null)}>
                        <div style={{ padding: '0.5rem', maxWidth: '240px' }}>
                          <img src={p.img} alt={p.title} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '0.75rem' }} />
                          <h4 style={{ fontWeight: '800', marginBottom: '0.25rem' }}>{p.title}</h4>
                          <p style={{ color: 'var(--primary)', fontWeight: '700', marginBottom: '0.5rem' }}>{p.price}</p>
                          <Link to={`/properties/${p.id}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', padding: '0.5rem', fontSize: '0.8rem' }}>View Details</Link>
                        </div>
                      </InfoWindowF>
                    )}
                  </MarkerF>
                ))}
              </GoogleMap>
            )}
          </div>
        )}

        {/* GRID / LIST VIEW */}
        {viewMode !== 'map' && (
          <>
            {loading && (
              <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                Loading properties...
              </div>
            )}
            {error && (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: '#dc2626', fontWeight: '600' }}>
                {error}
                <br />
                <button onClick={loadProperties} className="btn-primary" style={{ marginTop: '1rem', padding: '0.75rem 2rem' }}>Retry</button>
              </div>
            )}
            {!loading && !error && filteredProperties.length === 0 && (
              <div style={{ textAlign: 'center', padding: '6rem 0', color: 'var(--text-muted)' }}>
                <h3 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>No properties found</h3>
                <p>Try adjusting your search or filters.</p>
              </div>
            )}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(350px, 1fr))' : '1fr', 
            gap: '2.5rem' 
          }}>
            {filteredProperties.map((p, idx) => (
              <Link to={`/properties/${p.id}`} key={p.id} className={`animate-fade-in-up delay-${(idx % 4 + 1) * 100}`}>
                <div className="property-card" style={{ 
                  display: viewMode === 'list' ? 'flex' : 'flex',
                  flexDirection: viewMode === 'list' ? 'row' : 'column',
                  height: viewMode === 'list' ? '280px' : 'auto'
                }}>
                  <div className="property-card-image-wrapper" style={{ position: 'relative', height: viewMode === 'list' ? '100%' : '260px', width: viewMode === 'list' ? '380px' : '100%', flexShrink: 0 }}>
                    <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem' }}>
                      <span className={`badge ${p.status === 'For Sale' ? 'badge-sale' : 'badge-rent'}`}>
                        {p.status}
                      </span>
                    </div>
                    <button 
                      onClick={(e) => toggleFavorite(e, p.id)}
                      style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'white', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                      <span style={{ fontSize: '0.65rem', fontWeight: '900', color: favorites.includes(p.id) ? 'var(--accent)' : '#ccc' }}>
                        {favorites.includes(p.id) ? 'SAVED' : 'SAVE'}
                      </span>
                    </button>
                  </div>
                  
                  <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.25rem' }}>{p.title}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: '500' }}>{p.location}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ color: 'var(--primary)', fontWeight: '800', fontSize: '1.25rem' }}>{p.price}</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: '600' }}>Rating: {p.rating}</p>
                      </div>
                    </div>
                    
                    <div style={{ 
                      marginTop: 'auto',
                      paddingTop: '1.5rem', 
                      borderTop: '1px solid #f1f5f9',
                      display: 'flex', 
                      gap: '1.5rem',
                      color: 'var(--text-main)',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      <span>{p.beds} BEDS</span>
                      <span>{p.baths} BATHS</span>
                      <span>{p.sqft} SQFT</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Properties;
