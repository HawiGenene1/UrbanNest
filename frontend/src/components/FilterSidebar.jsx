import { useState } from 'react';

const FilterSidebar = ({ filters, setFilters, onApply }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters({ ...localFilters, [name]: value });
  };

  const handleApply = () => {
    setFilters(localFilters);
    if (onApply) onApply(localFilters);
  };

  const handleReset = () => {
    const resetState = {
      priceMin: '',
      priceMax: '',
      beds: '',
      baths: '',
      status: 'All',
      type: 'All'
    };
    setLocalFilters(resetState);
    setFilters(resetState);
    if (onApply) onApply(resetState);
  };

  return (
    <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)', height: 'fit-content', position: 'sticky', top: '100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', margin: 0 }}>Advanced Filters</h3>
        <button onClick={handleReset} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>Reset</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Status */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.9rem' }}>Property Status</label>
          <select name="status" value={localFilters.status} onChange={handleChange} className="input-base" style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <option value="All">Any Status</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.9rem' }}>Property Type</label>
          <select name="type" value={localFilters.type} onChange={handleChange} className="input-base" style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <option value="All">All Types</option>
            <option value="Residential">Residential</option>
            <option value="Apartment">Apartment</option>
            <option value="Commercial">Commercial</option>
            <option value="Villa">Villa</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.9rem' }}>Price Range (Birr)</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              type="number" 
              name="priceMin" 
              value={localFilters.priceMin} 
              onChange={handleChange} 
              placeholder="Min" 
              className="input-base" 
              style={{ width: '100%', padding: '0.75rem', background: '#f8fafc', border: '1px solid #e2e8f0' }}
            />
            <input 
              type="number" 
              name="priceMax" 
              value={localFilters.priceMax} 
              onChange={handleChange} 
              placeholder="Max" 
              className="input-base" 
              style={{ width: '100%', padding: '0.75rem', background: '#f8fafc', border: '1px solid #e2e8f0' }}
            />
          </div>
        </div>

        {/* Bedrooms & Bathrooms */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.9rem' }}>Beds</label>
            <select name="beds" value={localFilters.beds} onChange={handleChange} className="input-base" style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.9rem' }}>Baths</label>
            <select name="baths" value={localFilters.baths} onChange={handleChange} className="input-base" style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
            </select>
          </div>
        </div>

        <button 
          onClick={handleApply} 
          className="btn-primary" 
          style={{ width: '100%', padding: '1rem', marginTop: '1rem', fontSize: '1rem' }}
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
