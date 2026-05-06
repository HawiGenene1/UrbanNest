import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { fetchProperties } from '../services/api';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([
    { id: 'apartments', title: 'Apartments', icon: 'building' },
    { id: 'villas', title: 'Villas', icon: 'home' },
    { id: 'townhouses', title: 'Townhouses', icon: 'office' },
  ]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        setLoading(true);
        const [featuredData, allData] = await Promise.all([
          fetchProperties('featured=true'),
          fetchProperties()
        ]);
        
        // Map featured properties for display
        const displayFeatured = (featuredData.length > 0 ? featuredData : allData).slice(0, 3).map(p => ({
          id: p._id,
          title: p.title,
          location: `${p.location?.city || ''}, ${p.location?.state || ''}`.replace(/^,\s*/, '') || 'Addis Ababa',
          price: `${Number(p.price).toLocaleString()} Birr${p.status === 'for_rent' ? '/mo' : ''}`,
          beds: p.features?.bedrooms || 0,
          baths: p.features?.bathrooms || 0,
          img: p.media?.photos?.[0] || 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80'
        }));
        
        // Fallback if empty
        if (displayFeatured.length === 0) {
           displayFeatured.push(
             { id: 'mock1', title: 'Modern Glass Villa', location: 'Beverly Hills, CA', price: '4,500 Birr/mo', beds: 4, baths: 3, img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80' },
             { id: 'mock2', title: 'Downtown Tech Loft', location: 'San Francisco, CA', price: '3,200 Birr/mo', beds: 2, baths: 2, img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80' },
             { id: 'mock3', title: 'Azure Beachfront Condo', location: 'Miami, FL', price: '2,800 Birr/mo', beds: 3, baths: 2, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' }
           );
        }
        setFeatured(displayFeatured);

        // Calculate counts
        const residential = allData.filter(p => p.type === 'house' || p.type === 'apartment').length;
        const apartments = allData.filter(p => p.type === 'apartment').length;
        const villas = allData.filter(p => p.type === 'house').length;
        const commercial = allData.filter(p => p.type === 'commercial').length;

        setCategories([
          { id: 'apartments', title: 'Apartments', count: apartments, icon: 'building' },
          { id: 'villas', title: 'Villas', count: villas, icon: 'home' },
          { id: 'townhouses', title: 'Townhouses', count: residential - apartments - villas, icon: 'office' },
        ]);
      } catch (error) {
        console.error('Error loading home data:', error);
        setCategories([
          { id: 'apartments', title: 'Apartments', icon: 'building' },
          { id: 'villas', title: 'Villas', icon: 'home' },
          { id: 'townhouses', title: 'Townhouses', icon: 'office' },
        ]);
        setFeatured([
          { id: 'mock1', title: 'Modern Glass Villa', location: 'Beverly Hills, CA', price: '4,500 Birr/mo', beds: 4, baths: 3, img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80' },
          { id: 'mock2', title: 'Downtown Tech Loft', location: 'San Francisco, CA', price: '3,200 Birr/mo', beds: 2, baths: 2, img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80' },
          { id: 'mock3', title: 'Azure Beachfront Condo', location: 'Miami, FL', price: '2,800 Birr/mo', beds: 3, baths: 2, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    loadHomeData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/properties?search=${searchQuery}&type=${propertyType}`);
  };

  const testimonials = [
    { name: 'Sarah Jenkins', role: 'Tenant', text: 'UrbanNest made finding my dream apartment incredibly easy. The interface is just beautiful.', avatar: 'https://i.pravatar.cc/150?img=44' },
    { name: 'Michael Chen', role: 'Owner', text: 'The best platform for property management. The analytics dashboard is a game changer.', avatar: 'https://i.pravatar.cc/150?img=11' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" style={{
        position: 'relative',
        height: '92vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.3)), url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div className="container animate-fade-in-up" style={{ zIndex: 10, paddingBottom: 'var(--gap-xl)' }}>
          <div style={{ maxWidth: '720px' }}>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'rgba(99, 102, 241, 0.1)', 
              border: '1px solid rgba(99, 102, 241, 0.2)',
              padding: '0.5rem 1rem', 
              borderRadius: '2rem',
              color: '#dbeafe',
              backdropFilter: 'blur(10px)',
              marginBottom: '2rem'
            }}>
              <span style={{ fontWeight: '800', color: 'var(--primary)', letterSpacing: '2px' }}>URBANNEST EXCLUSIVE</span>
            </div>
            
            <h1 style={{ 
              fontSize: '5rem', 
              fontWeight: '900', 
              color: 'white', 
              lineHeight: '1', 
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em'
            }}>
              Find Your <span style={{ color: 'var(--primary)' }}>Sanctuary</span>
            </h1>
            
            <p style={{ 
              fontSize: '1.25rem', 
              color: 'rgba(255, 255, 255, 0.8)', 
              marginBottom: '3rem',
              lineHeight: '1.6'
            }}>
              Discover a curated selection of premium properties designed for the modern lifestyle. Secure, seamless, and stunning.
            </p>

            <div style={{ marginTop: 'var(--gap-2xl)', maxWidth: '1000px' }}>
              <form onSubmit={handleSearch} className="search-form-container animate-fade-in-up delay-300">
                <div className="search-input-group">
                  <label className="search-input-label">
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    LOCATION
                  </label>
                  <input 
                    type="text" 
                    placeholder="Where do you want to live?" 
                    className="search-input-field"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <div className="search-input-group">
                  <label className="search-input-label">
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                    TYPE
                  </label>
                  <select 
                    className="search-input-field" 
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    style={{ appearance: 'none', cursor: 'pointer' }}
                  >
                    <option value="all">Any Property</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">Villa / House</option>
                    <option value="commercial">Office Space</option>
                  </select>
                </div>

                <div className="search-input-group">
                  <label className="search-input-label">
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zM12 8V7m0 1v1m0 0c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"></path></svg>
                    PRICE RANGE
                  </label>
                  <select className="search-input-field" style={{ appearance: 'none', cursor: 'pointer' }}>
                    <option>Any Price</option>
                    <option>10,000 - 25,000 Birr</option>
                    <option>25,000 - 50,000 Birr</option>
                    <option>50,000+ Birr</option>
                  </select>
                </div>

                <button type="submit" className="btn-primary" style={{ padding: '1rem 2rem', borderRadius: 'var(--radius-lg)' }}>
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Categories */}
      <section className="container" style={{ padding: 'var(--gap-xl) 0', position: 'relative', zIndex: 20 }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--gap-xl)' }}>
          <span className="badge badge-sale" style={{ marginBottom: 'var(--gap-sm)', background: 'var(--primary-light)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>EXPLORE</span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--text-main)' }}>Popular Categories</h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--gap-2xl)', flexWrap: 'wrap' }}>
          {categories.map((cat, idx) => (
            <div key={cat.id} className={`category-card animate-fade-in-up delay-${(idx+1)*100}`} style={{ 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer'
            }}>
              <div className="category-icon-circle">
                {cat.icon === 'building' && <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>}
                {cat.icon === 'home' && <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>}
                {cat.icon === 'office' && <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>}
              </div>
              <h3 style={{ fontWeight: '800', fontSize: '1.1rem', marginTop: 'var(--gap-sm)' }}>{cat.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Grid */}
      <section className="container section-spacer">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>Featured Estates</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
            Handpicked properties that offer exceptional value and superior design.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--gap-xl)' }}>
          {featured.map((item, idx) => (
            <div key={item.id} className={`animate-fade-in-scale delay-${(idx+1)*100}`} style={{ transition: 'all 0.3s' }}>
              <Link to={`/properties/${item.id}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ 
                  background: 'white', 
                  borderRadius: 'var(--radius-xl)', 
                  overflow: 'hidden', 
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{ position: 'relative', height: '280px', overflow: 'hidden' }}>
                    <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}>
                      <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '1rem', fontWeight: '700', color: 'var(--primary)', background: 'rgba(255,255,255,0.9)' }}>
                        {item.price}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: '2rem' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem', fontWeight: '500' }}>
                      {item.location}
                    </p>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      paddingTop: '1.5rem', 
                      borderTop: '1px solid #f1f5f9',
                      color: 'var(--text-main)',
                      fontWeight: '600'
                    }}>
                      <span>{item.beds} BEDS</span>
                      <span>{item.baths} BATHS</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container section-spacer" id="how-it-works" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>How It Works</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
          Your journey to a new home made simple and transparent.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--gap-lg)' }}>
          {[
            { step: '01', title: 'Search Property', desc: 'Browse our extensive collection of premium properties tailored to your needs.' },
            { step: '02', title: 'Book a Viewing', desc: 'Schedule a visit at your convenience using our seamless booking system.' },
            { step: '03', title: 'Close the Deal', desc: 'Secure your new home with safe, transparent payment and contract processes.' }
          ].map((item, idx) => (
            <div key={idx} className="glass card-hover" style={{ padding: '3rem 2rem', borderRadius: 'var(--radius-xl)', position: 'relative', background: 'white' }}>
              <div style={{ fontSize: '4rem', fontWeight: '900', color: 'var(--primary-light)', position: 'absolute', top: '1rem', right: '2rem', lineHeight: '1' }}>{item.step}</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>{item.title}</h3>
              <p style={{ color: 'var(--text-muted)', position: 'relative', zIndex: 1 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-spacer" style={{ background: 'var(--primary)', color: 'white' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--gap-xl)', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1.5rem', lineHeight: '1.2' }}>Why UrbanNest is the Best Choice</h2>
            <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '2.5rem', lineHeight: '1.8' }}>
              We provide an unparalleled real estate experience by combining cutting-edge technology with human expertise.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                'Verified & Trusted Listings',
                'No Hidden Fees or Commissions',
                'Secure Online Payments',
                '24/7 Dedicated Support'
              ].map((benefit, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem', fontWeight: '600' }}>
                  <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '0.25rem' }}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ position: 'relative' }}>
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80" alt="Modern Home" style={{ borderRadius: 'var(--radius-xl)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} />
            <div className="glass" style={{ position: 'absolute', bottom: '-2rem', left: '-2rem', padding: '1.5rem', borderRadius: 'var(--radius-lg)', color: 'var(--text-main)', background: 'white' }}>
              <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary)' }}>98%</div>
              <div style={{ fontWeight: '600' }}>Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container section-spacer" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>What Our Clients Say</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
          Don't just take our word for it. Hear from those who found their dream homes with us.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--gap-xl)' }}>
          {[
            { name: 'Sarah Jenkins', role: 'Homeowner', text: 'UrbanNest made finding our family home an absolute breeze. The interface is intuitive and the support is stellar.' },
            { name: 'David Chen', role: 'Property Investor', text: 'Listing my properties on UrbanNest significantly reduced my vacancy rates. The tenant screening process is a game-changer.' },
            { name: 'Amina Ali', role: 'Renter', text: 'I loved the virtual tours and the transparent pricing. I knew exactly what I was getting before I even visited.' }
          ].map((testimonial, i) => (
            <div key={i} className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-xl)', textAlign: 'left', border: '1px solid var(--border-color)', background: 'white' }}>
              <div style={{ color: '#f59e0b', marginBottom: '1rem', fontSize: '1.25rem' }}>
                {'★'.repeat(5)}
              </div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.6' }}>"{testimonial.text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: 'var(--primary)', fontSize: '1.2rem' }}>
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ fontWeight: '700', fontSize: '1rem', margin: 0 }}>{testimonial.name}</h4>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="container section-spacer">
        <div className="glass" style={{ padding: '4rem 2rem', borderRadius: 'var(--radius-xl)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center', background: 'linear-gradient(135deg, white, #f8fafc)', border: '1px solid var(--border-color)' }}>
          {[
            { value: '15K+', label: 'Active Listings' },
            { value: '10K+', label: 'Happy Customers' },
            { value: '50+', label: 'Cities Covered' },
            { value: '99%', label: 'Success Rate' }
          ].map((stat, i) => (
            <div key={i}>
              <div className="stat-number" style={{ fontSize: '3rem', fontWeight: '900', letterSpacing: '-0.03em', background: 'linear-gradient(135deg, var(--primary), #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>{stat.value}</div>
              <div style={{ fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacer" style={{ 
        background: 'var(--text-main)', 
        borderRadius: 'var(--radius-2xl)', 
        margin: 'var(--gap-2xl) var(--gap-md)',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent)' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <h2 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1.5rem' }}>Partner with UrbanNest</h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.8, marginBottom: '3rem', maxWidth: '600px', margin: '0 auto' }}>
            List your property today and reach thousands of qualified buyers and tenants.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <Link to="/signup" className="btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.125rem' }}>Get Started</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

