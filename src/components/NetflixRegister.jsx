import React, { useState } from 'react';

const PLANS = [
  {
    key: 'Basic',
    name: 'Basic Plan',
    resolution: '720p (HD)',
    price: '$9.99',
    details: ['Good video quality', 'Watch on 1 screen', 'Ad-free streaming', 'Download on 1 device']
  },
  {
    key: 'Standard',
    name: 'Standard Plan',
    resolution: '1080p (Full HD)',
    price: '$15.49',
    details: ['Great video quality', 'Watch on 2 screens', 'Ad-free streaming', 'Download on 2 devices']
  },
  {
    key: 'Premium',
    name: 'Premium Plan',
    resolution: '4K (Ultra HD) + HDR',
    price: '$22.99',
    details: ['Best video quality', 'Watch on 4 screens', 'Ad-free streaming', 'Download on 6 devices']
  }
];

function NetflixRegister({ initialEmail, onComplete }) {
  const [step, setStep] = useState(1); // 1, 2, 3

  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail || '');
  const [password, setPassword] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('Premium');
  
  // Payment card states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  // Error validation states
  const [errors, setErrors] = useState({});

  // Helper formatting for credit card input (16 digits spaced out)
  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // numbers only
    const trimmed = value.slice(0, 16);
    
    // Group by 4 digits
    const matches = trimmed.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(' ') : '';
    
    setCardNumber(formatted);
    if (errors.cardNumber) setErrors(prev => ({ ...prev, cardNumber: null }));
  };

  // Helper formatting for MM/YY expiry
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // numbers only
    if (value.length > 4) value = value.slice(0, 4);

    let formatted = value;
    if (value.length > 2) {
      formatted = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    
    setExpiry(formatted);
    if (errors.expiry) setErrors(prev => ({ ...prev, expiry: null }));
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCvv(value);
    if (errors.cvv) setErrors(prev => ({ ...prev, cvv: null }));
  };

  // Validators
  const validateStep1 = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Full name is required.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    const cleanCard = cardNumber.replace(/\s/g, '');
    
    if (cleanCard.length !== 16) {
      newErrors.cardNumber = 'Card number must be exactly 16 digits.';
    }
    
    if (!expiry || !/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(expiry)) {
      newErrors.expiry = 'Expiration date must be formatted as MM/YY.';
    } else {
      const parts = expiry.split('/');
      const month = parseInt(parts[0], 10);
      const year = parseInt(parts[1], 10) + 2000;
      const expDate = new Date(year, month - 1, 28);
      if (expDate < new Date()) {
        newErrors.expiry = 'Card expiration date has passed.';
      }
    }

    if (cvv.length !== 3) {
      newErrors.cvv = 'CVV must be 3 digits.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Nav actions
  const handleNextStep1 = (e) => {
    e.preventDefault();
    if (validateStep1()) {
      setErrors({});
      setStep(2);
    }
  };

  const handleNextStep2 = () => {
    setStep(3);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (validateStep3()) {
      onComplete(name.trim(), email.trim(), selectedPlan);
    }
  };

  return (
    <div className="signup-card-container">
      {step === 1 && (
        <div className="signup-card">
          <span className="step-indicator">Step 1 of 3</span>
          <h2 className="signup-title">Create a password to start your membership</h2>
          <p className="signup-desc">Just a few more steps and you're done! We hate paperwork, too.</p>
          
          <form className="signup-form" onSubmit={handleNextStep1} noValidate>
            <div className="floating-label-wrap">
              <input
                type="text"
                className={`floating-input ${errors.name ? 'input-error' : ''}`}
                placeholder=" "
                id="reg-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors(prev => ({ ...prev, name: null }));
                }}
                required
              />
              <label htmlFor="reg-name">Full name</label>
            </div>
            {errors.name && <span className="input-error-msg">{errors.name}</span>}

            <div className="floating-label-wrap">
              <input
                type="email"
                className={`floating-input ${errors.email ? 'input-error' : ''}`}
                placeholder=" "
                id="reg-email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: null }));
                }}
                required
              />
              <label htmlFor="reg-email">Email address</label>
            </div>
            {errors.email && <span className="input-error-msg">{errors.email}</span>}

            <div className="floating-label-wrap">
              <input
                type="password"
                className={`floating-input ${errors.password ? 'input-error' : ''}`}
                placeholder=" "
                id="reg-pass"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors(prev => ({ ...prev, password: null }));
                }}
                required
              />
              <label htmlFor="reg-pass">Add a password</label>
            </div>
            {errors.password && <span className="input-error-msg">{errors.password}</span>}

            <button type="submit" className="netflix-btn netflix-btn-lg" style={{ width: '100%' }}>
              Next
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div className="plans-wrapper">
          <span className="step-indicator" style={{ textAlign: 'center' }}>Step 2 of 3</span>
          <h2 className="signup-title" style={{ textAlign: 'center' }}>Choose the plan that's right for you</h2>
          <p className="signup-desc" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 1.5rem auto' }}>
            Downgrade or upgrade at any time. Enjoy ad-free streaming on all packages.
          </p>

          <div className="plans-grid">
            {PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.key;
              return (
                <div 
                  className={`plan-card ${isSelected ? 'selected' : ''}`}
                  key={plan.key}
                  onClick={() => setSelectedPlan(plan.key)}
                >
                  {isSelected && <span className="plan-badge">Selected</span>}
                  <h3 className="plan-name">{plan.name}</h3>
                  <span className="plan-resolution">{plan.resolution}</span>
                  <div className="plan-price">{plan.price}<span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-netflix-lightgray)' }}>/mo</span></div>
                  
                  <ul className="plan-details-list">
                    {plan.details.map((detail, idx) => (
                      <li className="plan-detail-item" key={idx}>
                        <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="netflix-btn netflix-btn-secondary netflix-btn-lg" onClick={() => setStep(1)}>
              Back
            </button>
            <button className="netflix-btn netflix-btn-lg" onClick={handleNextStep2}>
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="signup-card">
          <span className="step-indicator">Step 3 of 3</span>
          <h2 className="signup-title">Set up your payment details</h2>
          <p className="signup-desc">Mock payment portal. Rest assured, your card will not be charged.</p>
          
          <div className="card-logos">
            <img className="card-logo" src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
            <img className="card-logo" src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" />
            <img className="card-logo" src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg" alt="Amex" />
          </div>

          <form className="signup-form" onSubmit={handlePaymentSubmit} noValidate>
            <div className="floating-label-wrap">
              <input
                type="text"
                className={`floating-input ${errors.cardNumber ? 'input-error' : ''}`}
                placeholder=" "
                id="pay-card"
                value={cardNumber}
                onChange={handleCardNumberChange}
                required
              />
              <label htmlFor="pay-card">Card number (16 digits)</label>
            </div>
            {errors.cardNumber && <span className="input-error-msg">{errors.cardNumber}</span>}

            <div className="payment-expiry-cvv">
              <div>
                <div className="floating-label-wrap">
                  <input
                    type="text"
                    className={`floating-input ${errors.expiry ? 'input-error' : ''}`}
                    placeholder=" "
                    id="pay-expiry"
                    value={expiry}
                    onChange={handleExpiryChange}
                    required
                  />
                  <label htmlFor="pay-expiry">Expiry (MM/YY)</label>
                </div>
                {errors.expiry && <span className="input-error-msg">{errors.expiry}</span>}
              </div>

              <div>
                <div className="floating-label-wrap">
                  <input
                    type="text"
                    className={`floating-input ${errors.cvv ? 'input-error' : ''}`}
                    placeholder=" "
                    id="pay-cvv"
                    value={cvv}
                    onChange={handleCvvChange}
                    required
                  />
                  <label htmlFor="pay-cvv">CVV (3 digits)</label>
                </div>
                {errors.cvv && <span className="input-error-msg">{errors.cvv}</span>}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="button" className="netflix-btn netflix-btn-secondary netflix-btn-lg" style={{ flexGrow: 1 }} onClick={() => setStep(2)}>
                Back
              </button>
              <button type="submit" className="netflix-btn netflix-btn-lg" style={{ flexGrow: 2 }}>
                Confirm Signup
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default NetflixRegister;
