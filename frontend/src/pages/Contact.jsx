import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-container animate-fade-in-up">
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '5rem' }}>
            <div>
              <span style={{ color: 'var(--primary)', fontWeight: '800', letterSpacing: '2px', fontSize: '0.9rem', textTransform: 'uppercase' }}>Contact Us</span>
              <h1 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-main)', marginTop: '1rem', marginBottom: '1.5rem' }}>Get in Touch</h1>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
                Have questions or need assistance? Our concierge team is here to help you 24/7.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>Phone</div>
                    <div style={{ color: 'var(--text-muted)' }}>+251 11 123 4567</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>Email</div>
                    <div style={{ color: 'var(--text-muted)' }}>hello@urbannest.com</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-2xl)', background: 'white', border: '1px solid var(--border-color)' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                   <div style={{ width: '80px', height: '80px', background: '#ecfdf5', color: '#059669', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                     <svg width="40" height="40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                   </div>
                   <h2 style={{ fontWeight: '900', marginBottom: '1rem' }}>Message Received!</h2>
                   <p style={{ color: 'var(--text-muted)' }}>Our team will get back to you within 24 hours.</p>
                   <button onClick={() => setSubmitted(false)} className="btn-secondary" style={{ marginTop: '2rem' }}>Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: '800', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Full Name</label>
                    <input required type="text" className="input-base" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Enter your name" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: '800', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Email Address</label>
                    <input required type="email" className="input-base" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Enter your email" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: '800', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Message</label>
                    <textarea required className="input-base" rows="5" value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="How can we help?"></textarea>
                  </div>
                  <button type="submit" className="btn-primary" style={{ padding: '1rem', width: '100%', fontSize: '1rem', fontWeight: '800' }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
