import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    question: 'What is Netflix?',
    answer: 'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price.'
  },
  {
    question: 'How much does Netflix cost?',
    answer: 'Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from USD 6.99 to USD 22.99 a month. No extra costs, no contracts.'
  },
  {
    question: 'Where can I watch?',
    answer: 'Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.'
  },
  {
    question: 'How do I cancel?',
    answer: 'Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.'
  },
  {
    question: 'What can I watch on Netflix?',
    answer: 'Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.'
  },
  {
    question: 'Is Netflix good for kids?',
    answer: 'The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles feature PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles.'
  }
];

function NetflixLanding({ onStart }) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  const handleToggleFaq = (idx) => {
    setOpenFaqIdx(prev => (prev === idx ? null : idx));
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email.trim()) {
      setEmailError('Email is required to get started.');
    } else if (!emailRegex.test(email.trim())) {
      setEmailError('Please enter a valid email address.');
    } else {
      setEmailError('');
      onStart(email.trim());
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="netflix-hero">
        <div className="hero-content">
          <h1 className="hero-title">Unlimited movies, TV shows, and more</h1>
          <p className="hero-subtitle">Watch anywhere. Cancel anytime.</p>
          <p className="hero-cta-desc">Ready to watch? Enter your email to create or restart your membership.</p>
          
          <form className="cta-email-form" onSubmit={handleEmailSubmit} noValidate>
            <div className="cta-input-group">
              <div className="floating-label-wrap">
                <input
                  type="email"
                  className={`floating-input ${emailError ? 'input-error' : ''}`}
                  placeholder=" "
                  id="hero-email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  required
                />
                <label htmlFor="hero-email">Email address</label>
              </div>
              {emailError && (
                <div className="input-error-msg">
                  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {emailError}
                </div>
              )}
            </div>
            
            <button type="submit" className="netflix-btn netflix-btn-lg">
              Get Started
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" fill="none" strokeWidth="3">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div className="faq-item" key={idx}>
                <button 
                  className={`faq-question-btn ${isOpen ? 'open' : ''}`}
                  onClick={() => handleToggleFaq(idx)}
                  aria-expanded={isOpen}
                >
                  {item.question}
                  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
                <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                  <div className="faq-answer-inner">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Sub CTA beneath FAQ */}
        <p className="hero-cta-desc" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <form className="cta-email-form" onSubmit={handleEmailSubmit} noValidate>
          <div className="cta-input-group">
            <div className="floating-label-wrap">
              <input
                type="email"
                className={`floating-input ${emailError ? 'input-error' : ''}`}
                placeholder=" "
                id="faq-email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                required
              />
              <label htmlFor="faq-email">Email address</label>
            </div>
            {emailError && (
              <div className="input-error-msg">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {emailError}
              </div>
            )}
          </div>
          
          <button type="submit" className="netflix-btn netflix-btn-lg">
            Get Started
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" fill="none" strokeWidth="3">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="netflix-footer">
        <p className="footer-top">Questions? Call 1-800-892-0000</p>
        <ul className="footer-links">
          <li className="footer-link-item"><a href="#">FAQ</a></li>
          <li className="footer-link-item"><a href="#">Help Center</a></li>
          <li className="footer-link-item"><a href="#">Account</a></li>
          <li className="footer-link-item"><a href="#">Media Center</a></li>
          <li className="footer-link-item"><a href="#">Investor Relations</a></li>
          <li className="footer-link-item"><a href="#">Jobs</a></li>
          <li className="footer-link-item"><a href="#">Redeem Gift Cards</a></li>
          <li className="footer-link-item"><a href="#">Buy Gift Cards</a></li>
          <li className="footer-link-item"><a href="#">Ways to Watch</a></li>
          <li className="footer-link-item"><a href="#">Terms of Use</a></li>
          <li className="footer-link-item"><a href="#">Privacy</a></li>
          <li className="footer-link-item"><a href="#">Cookie Preferences</a></li>
          <li className="footer-link-item"><a href="#">Corporate Information</a></li>
          <li className="footer-link-item"><a href="#">Contact Us</a></li>
          <li className="footer-link-item"><a href="#">Speed Test</a></li>
          <li className="footer-link-item"><a href="#">Legal Notices</a></li>
        </ul>
        <p className="footer-brand">Netflix (Antigravity Mock Client)</p>
      </footer>
    </div>
  );
}

export default NetflixLanding;
