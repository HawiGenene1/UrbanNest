import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="page-container animate-fade-in-up">
      <section style={{ padding: '6rem 0', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <span style={{ color: 'var(--primary)', fontWeight: '800', letterSpacing: '2px', fontSize: '0.9rem', textTransform: 'uppercase' }}>Our Story</span>
          <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-main)', marginTop: '1rem', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Redefining the Future of Real Estate
          </h1>
          <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
            UrbanNest was founded with a single mission: to simplify the complex journey of finding, buying, and managing property through cutting-edge technology and human-centric design.
          </p>
        </div>
      </section>

      <section style={{ padding: '8rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" 
                alt="Office" 
                style={{ width: '100%', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-lg)' }} 
              />
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1.5rem' }}>Our Vision</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                We believe that everyone deserves a sanctuary. Our platform bridges the gap between property owners, agents, and tenants, creating a transparent ecosystem built on trust and efficiency.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '0.5rem' }}>Transparency</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Real-time data and verified listings you can trust.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '0.5rem' }}>Innovation</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Smart filters and interactive maps for a modern search.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '6rem 0', backgroundColor: '#0f172a', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem' }}>Ready to find your nest?</h2>
          <Link to="/properties" className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
            Browse Listings
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
