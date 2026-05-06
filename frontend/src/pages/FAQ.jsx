import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "How do I book a viewing?", a: "Simply navigate to any property detail page and click the 'Book a Viewing' button. You'll be prompted to select a date and time that works for you." },
    { q: "Is the OTP verification mandatory?", a: "Yes, to ensure the security of our platform and verify the authenticity of our users, email verification via OTP is required during registration." },
    { q: "How can I list my own property?", a: "If you have an Owner or Agent account, you can click 'List Your Property' in the navigation bar to access the property submission form." },
    { q: "Are the payments secure?", a: "Absolutely. We use industry-standard SSL encryption and partner with trusted payment gateways like TeleBirr and Chapa to ensure your transactions are 100% secure." },
    { q: "Can I cancel a booking?", a: "Yes, you can manage and cancel your bookings directly from your Tenant Dashboard under the 'My Bookings' tab." }
  ];

  return (
    <div className="page-container animate-fade-in-up">
      <section style={{ padding: '6rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', textAlign: 'center', marginBottom: '4rem' }}>Frequently Asked Questions</h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'white' }}>
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  style={{ width: '100%', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                >
                  <span style={{ fontSize: '1.1rem', fontWeight: '800', color: openIndex === i ? 'var(--primary)' : 'var(--text-main)' }}>{faq.q}</span>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20" style={{ transform: openIndex === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"></path></svg>
                </button>
                {openIndex === i && (
                  <div style={{ padding: '0 2rem 2rem', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1rem' }} className="animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
