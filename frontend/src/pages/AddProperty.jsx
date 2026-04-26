import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProperty } from '../services/api';

const AddProperty = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '', description: '', price: '', type: 'apartment', status: 'for_sale',
    address: '', city: '', state: '', country: 'Ethiopia',
    bedrooms: '', bathrooms: '', areaSquareFeet: '', amenities: '',
  });

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await createProperty({
        title: form.title,
        description: form.description,
        price: Number(form.price),
        type: form.type,
        status: form.status,
        location: { address: form.address, city: form.city, state: form.state, country: form.country },
        features: {
          bedrooms: Number(form.bedrooms) || 0,
          bathrooms: Number(form.bathrooms) || 0,
          areaSquareFeet: Number(form.areaSquareFeet) || 0,
          amenities: form.amenities ? form.amenities.split(',').map(a => a.trim()).filter(Boolean) : [],
        },
      });
      navigate('/dashboard?tab=properties');
    } catch (err) {
      setError(err.message || 'Failed to submit listing.');
      setLoading(false);
    }
  };

  const label = (text) => (
    <label style={{ display: 'block', fontWeight: '700', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{text}</label>
  );

  return (
    <div className="page-container" style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '800px', padding: '4rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '0.5rem' }}>Create New Listing</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
          Submit your property for admin review. It will go live within 24 hours of approval.
        </p>

        <form onSubmit={handleSubmit} style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-2xl)', display: 'flex', flexDirection: 'column', gap: '1.5rem', border: '1px solid var(--border-color)' }}>

          {/* Title */}
          <div>
            {label('PROPERTY TITLE')}
            <input type="text" className="input-base" placeholder="e.g. Modern Glass Villa" required value={form.title} onChange={set('title')} />
          </div>

          {/* Price + Type */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
            <div>
              {label('PRICE (ETB)')}
              <input type="number" className="input-base" placeholder="15000000" required value={form.price} onChange={set('price')} />
            </div>
            <div>
              {label('LISTING TYPE')}
              <select className="input-base" value={form.status} onChange={set('status')}>
                <option value="for_sale">For Sale</option>
                <option value="for_rent">For Rent</option>
              </select>
            </div>
            <div>
              {label('PROPERTY TYPE')}
              <select className="input-base" value={form.type} onChange={set('type')}>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="commercial">Commercial</option>
                <option value="land">Land</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              {label('STREET ADDRESS')}
              <input type="text" className="input-base" placeholder="e.g. Bole Road, House 12" required value={form.address} onChange={set('address')} />
            </div>
            <div>
              {label('CITY')}
              <input type="text" className="input-base" placeholder="e.g. Addis Ababa" required value={form.city} onChange={set('city')} />
            </div>
            <div>
              {label('STATE / REGION')}
              <input type="text" className="input-base" placeholder="e.g. Addis Ababa" value={form.state} onChange={set('state')} />
            </div>
            <div>
              {label('COUNTRY')}
              <input type="text" className="input-base" value={form.country} onChange={set('country')} />
            </div>
          </div>

          {/* Features */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
            <div>
              {label('BEDROOMS')}
              <input type="number" className="input-base" placeholder="0" min="0" value={form.bedrooms} onChange={set('bedrooms')} />
            </div>
            <div>
              {label('BATHROOMS')}
              <input type="number" className="input-base" placeholder="0" min="0" value={form.bathrooms} onChange={set('bathrooms')} />
            </div>
            <div>
              {label('AREA (SQ FT)')}
              <input type="number" className="input-base" placeholder="0" min="0" value={form.areaSquareFeet} onChange={set('areaSquareFeet')} />
            </div>
          </div>

          {/* Amenities */}
          <div>
            {label('AMENITIES (comma-separated)')}
            <input type="text" className="input-base" placeholder="e.g. Pool, Gym, Parking, Garden" value={form.amenities} onChange={set('amenities')} />
          </div>

          {/* Description */}
          <div>
            {label('DESCRIPTION')}
            <textarea className="input-base" rows="4" placeholder="Describe the property, features, and neighborhood..." required value={form.description} onChange={set('description')} />
          </div>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', fontWeight: '600', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ padding: '1.25rem', fontWeight: '800', fontSize: '1rem' }} disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Listing for Approval'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProperty;
