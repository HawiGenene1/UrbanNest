import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useJsApiLoader, GoogleMap, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { fetchProperties } from '../services/api';
import FilterSidebar from '../components/FilterSidebar';

const MAP_CENTER = { lat: 9.005401, lng: 38.763611 };

const Properties = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [advancedFilters, setAdvancedFilters] = useState({
    priceMin: '',
    priceMax: '',
    beds: '',
    baths: '',
    status: 'All',
    type: 'All'
  });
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
    price: `${Number(p.price).toLocaleString()} Birr${p.status === 'for_rent' ? '/mo' : ''}`,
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
    const matchCategory = advancedFilters.type === 'All' || p.type.toLowerCase() === advancedFilters.type.toLowerCase();
    const matchStatus = advancedFilters.status === 'All' || p.status === advancedFilters.status;
    const matchBeds = !advancedFilters.beds || p.beds >= parseInt(advancedFilters.beds);
    const matchBaths = !advancedFilters.baths || p.baths >= parseInt(advancedFilters.baths);
    const priceNum = parseInt(p.price.replace(/[^0-9]/g, ''));
    const matchPriceMin = !advancedFilters.priceMin || priceNum >= parseInt(advancedFilters.priceMin);
    const matchPriceMax = !advancedFilters.priceMax || priceNum <= parseInt(advancedFilters.priceMax);

    return matchSearch && matchCategory && matchStatus && matchBeds && matchBaths && matchPriceMin && matchPriceMax;
  });

  return (
    <div className="properties-page page-container" style={{ minHeight: '100vh' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav style={{ marginBottom: 'var(--gap-sm)', display: 'flex', gap: 'var(--gap-sm)', fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)' }}>
          <Link to="/" style={{ color: 'var(--primary)' }}>HOME</Link>
          <span style={{ opacity: 0.5 }}>/</span>
          <span style={{ color: 'var(--text-main)' }}>PROPERTIES</span>
        </nav>

        {/* Header Section */}
        <div style={{ marginBottom: 'var(--gap-xl)', borderLeft: '4px solid var(--primary)', paddingLeft: '1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>Explore Properties</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: '500' }}>Find your perfect sanctuary from our curated selection in Addis Ababa.</p>
        </div>

        {/* Search Header */}
        <div className="search-header animate-fade-in-down" style={{ maxWidth: '700px', marginBottom: '2rem' }}>
          <div className="search-input-wrapper">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.5 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input 
              type="text" 
              placeholder="Search neighborhoods..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: '0.75rem 0.5rem', border: 'none', background: 'transparent', width: '100%', outline: 'none', fontWeight: '600' }}
            />
          </div>
          <button className="btn-secondary" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: '#1e293b', color: 'white', border: 'none', cursor: 'pointer' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="filter-pills-container animate-fade-in delay-100" style={{ position: 'relative', overflow: 'visible' }}>
          <div className={`filter-pill ${advancedFilters.type !== 'All' ? 'active' : ''}`} style={{ position: 'relative' }}>
            <select 
              value={advancedFilters.type}
              onChange={(e) => setAdvancedFilters(prev => ({ ...prev, type: e.target.value }))}
              style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', cursor: 'pointer', left: 0, top: 0 }}
            >
              <option value="All">All Types</option>
              <option value="Residential">Residential</option>
              <option value="Apartment">Apartment</option>
              <option value="Commercial">Commercial</option>
              <option value="Villa">Villa</option>
            </select>
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            {advancedFilters.type === 'All' ? 'All Types' : advancedFilters.type}
          </div>

          <div className={`filter-pill ${advancedFilters.priceMax ? 'active' : ''}`} style={{ position: 'relative' }}>
            <select 
              value={advancedFilters.priceMax}
              onChange={(e) => setAdvancedFilters(prev => ({ ...prev, priceMax: e.target.value }))}
              style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', cursor: 'pointer', left: 0, top: 0 }}
            >
              <option value="">Any Price</option>
              <option value="1000000">Under 1M</option>
              <option value="5000000">Under 5M</option>
              <option value="10000000">Under 10M</option>
              <option value="50000000">Under 50M</option>
            </select>
            Price range
          </div>

          <div className={`filter-pill ${advancedFilters.beds ? 'active' : ''}`} style={{ position: 'relative' }}>
             <select 
              value={advancedFilters.beds}
              onChange={(e) => setAdvancedFilters(prev => ({ ...prev, beds: e.target.value }))}
              style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', cursor: 'pointer', left: 0, top: 0 }}
            >
              <option value="">Any Beds</option>
              <option value="1">1+ Beds</option>
              <option value="2">2+ Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
            </select>
            Bedrooms
          </div>

          <div className={`filter-pill ${advancedFilters.baths ? 'active' : ''}`} style={{ position: 'relative' }}>
            <select 
              value={advancedFilters.baths}
              onChange={(e) => setAdvancedFilters(prev => ({ ...prev, baths: e.target.value }))}
              style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', cursor: 'pointer', left: 0, top: 0 }}
            >
              <option value="">Any Baths</option>
              <option value="1">1+ Baths</option>
              <option value="2">2+ Baths</option>
              <option value="3">3+ Baths</option>
            </select>
            Bathrooms
          </div>
        </div>

        {/* Action Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)' }}>
            {filteredProperties.length} results
          </span>
          <button 
            className="btn-secondary" 
            onClick={() => setViewMode(viewMode === 'map' ? 'grid' : 'map')}
            style={{ borderRadius: 'var(--radius-md)', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-2.222-1.111a2 2 0 01-1.111-1.778V5.333a2 2 0 011.111-1.778L9 2.444m6 17.778l2.222-1.111a2 2 0 001.111-1.778V5.333a2 2 0 00-1.111-1.778L15 2.444M9 2.444l6 17.778M9 2.444v17.778m6-17.778v17.778"></path></svg>
            {viewMode === 'map' ? 'List View' : 'Map View'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start' }}>
          
          {/* Sidebar - Hidden on mobile */}
          <div className="desktop-only" style={{ flex: '0 0 300px', display: viewMode === 'map' ? 'none' : 'block' }}>
            <FilterSidebar filters={advancedFilters} setFilters={setAdvancedFilters} />
          </div>

          {/* Main Content Area */}
          <div style={{ flex: 1 }}>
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
            gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(320px, 1fr))' : '1fr', 
            gap: 'var(--gap-lg)' 
          }}>
            {filteredProperties.map((p, idx) => (
              <Link to={`/properties/${p.id}`} key={p.id} className={`animate-fade-in-up delay-${(idx % 4 + 1) * 100}`}>
                <div className="property-card">
                  <div className="property-card-image-wrapper" style={{ position: 'relative', height: '240px' }}>
                    <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', zIndex: 5 }}>
                      <span className={`badge ${p.status === 'For Sale' ? 'badge-sale' : 'badge-rent'}`} style={{ fontSize: '0.65rem', padding: '0.4rem 0.8rem' }}>
                        {p.status === 'For Sale' ? 'New Construction' : 'For Rent'}
                      </span>
                    </div>
                    
                    <button 
                      onClick={(e) => toggleFavorite(e, p.id)}
                      className="property-card-heart"
                    >
                      <svg width="20" height="20" fill={favorites.includes(p.id) ? 'var(--accent)' : 'none'} stroke={favorites.includes(p.id) ? 'var(--accent)' : 'currentColor'} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                    </button>

                    <div className="property-card-price-overlay">
                      ${p.price.replace(' Birr', '')}
                    </div>
                  </div>
                  
                  <div style={{ padding: '1.25rem' }}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.25rem' }}>{p.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '500', marginBottom: '1rem' }}>{p.location}</p>
                    
                    <div className="property-card-stats">
                      <span>
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                        {p.beds}
                      </span>
                      <span>
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        {p.baths}
                      </span>
                      <span>
                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path></svg>
                        {p.sqft} sqft
                      </span>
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
      </div>
    </div>
  );
};

export default Properties;
