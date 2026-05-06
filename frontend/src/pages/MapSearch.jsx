import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useJsApiLoader, GoogleMap, MarkerF, OverlayView } from '@react-google-maps/api';
import { fetchProperties } from '../services/api';

const MAP_CENTER = { lat: 40.7128, lng: -74.0060 }; // Manhattan Center

const MapSearch = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeProperty, setActiveProperty] = useState(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  useEffect(() => {
    const loadProperties = async () => {
      try {
        const data = await fetchProperties();
        const normalized = data.map(p => ({
          id: p._id,
          title: p.title,
          location: p.location?.address || 'Manhattan, NY',
          price: `$${Number(p.price).toLocaleString()}`,
          priceShort: `$${(Number(p.price) / 1000000).toFixed(1)}M`,
          img: p.media?.photos?.[0] || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600',
          beds: p.features?.bedrooms || 3,
          baths: p.features?.bathrooms || 2,
          lat: p.location?.coordinates?.lat || 40.7128 + (Math.random() - 0.5) * 0.05,
          lng: p.location?.coordinates?.lng || -74.0060 + (Math.random() - 0.5) * 0.05,
        }));
        setProperties(normalized);
        setFilteredProperties(normalized);
        if (normalized.length > 0) setActiveProperty(normalized[0]);
      } catch (err) {
        console.error('Failed to load map properties:', err);
      }
    };
    loadProperties();
  }, []);

  return (
    <div style={{ position: 'relative', height: 'calc(100vh - 80px)', background: '#f8fafc', overflow: 'hidden' }}>
      
      {/* 1. Map Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {!isLoaded ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', background: '#f1f5f9' }}>
            <div className="animate-pulse" style={{ fontWeight: '800', color: '#64748b' }}>Loading Map...</div>
          </div>
        ) : (
          <GoogleMap
            mapContainerStyle={{ width: '100%', height: '100%' }}
            center={MAP_CENTER}
            zoom={13}
            options={{ 
               disableDefaultUI: true, 
               zoomControl: false,
               styles: [
                  { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#e9e9e9" }, { "lightness": 17 }] },
                  { "featureType": "landscape", "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }, { "lightness": 20 }] },
                  { "featureType": "road.highway", "elementType": "geometry.fill", "stylers": [{ "color": "#ffffff" }, { "lightness": 17 }] },
                  { "featureType": "poi", "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }, { "lightness": 21 }] },
                  { "featureType": "administrative", "elementType": "geometry.fill", "stylers": [{ "color": "#fefefe" }, { "lightness": 20 }] },
               ]
            }}
          >
            {filteredProperties.map((p) => (
              <OverlayView
                key={p.id}
                position={{ lat: p.lat, lng: p.lng }}
                mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
              >
                <div 
                  onClick={() => setActiveProperty(p)}
                  className={`map-price-badge ${activeProperty?.id === p.id ? 'active' : ''}`}
                  style={{ transform: 'translate(-50%, -100%)', cursor: 'pointer' }}
                >
                  {p.priceShort}
                </div>
              </OverlayView>
            ))}
          </GoogleMap>
        )}
      </div>

      {/* 2. Top Controls Overlay */}
      <div style={{ position: 'absolute', top: 'var(--gap-md)', left: 'var(--gap-md)', right: 'var(--gap-md)', zIndex: 30, display: 'flex', gap: 'var(--gap-sm)' }}>
        <div className="map-search-bar" style={{ flex: 1 }}>
          <svg width="20" height="20" fill="none" stroke="#64748b" viewBox="0 0 24 24" style={{ marginRight: '0.75rem' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input 
            type="text" 
            placeholder="Search Manhattan, NY" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontWeight: '700', fontSize: '1rem', color: '#0f172a' }}
          />
        </div>
        <button className="map-filter-btn">
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
        </button>
      </div>

      {/* 3. Horizontal Property Scroller */}
      <div style={{ position: 'absolute', bottom: 'var(--gap-md)', left: 0, right: 0, zIndex: 40, display: 'flex', gap: 'var(--gap-sm)', overflowX: 'auto', padding: '0 var(--gap-md) 1rem' }} className="no-scrollbar">
        {filteredProperties.map((p) => (
          <div key={p.id} onClick={() => setActiveProperty(p)} className="map-preview-card" style={{ border: activeProperty?.id === p.id ? '2px solid #059669' : '1px solid #f1f5f9' }}>
            <div className="map-preview-img-container">
              <img src={p.img} alt="Property" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="map-preview-tag">NEW</div>
            </div>
            <div className="map-preview-info">
              <div>
                <h4 style={{ margin: 0, fontWeight: '900', color: '#0f172a', fontSize: '1.05rem', lineHeight: '1.2' }}>{p.title}</h4>
                <p style={{ margin: '0.3rem 0', fontSize: '0.85rem', color: '#64748b', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                   <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                   {p.location}
                </p>
              </div>
              <div style={{ marginTop: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <span style={{ fontWeight: '900', color: '#0f172a', fontSize: '1.35rem', letterSpacing: '-0.02em' }}>{p.price}</span>
                   <div className="map-preview-features">
                      <span><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg> {p.beds}</span>
                      <span><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> {p.baths}</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default MapSearch;
