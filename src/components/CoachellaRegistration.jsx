import React, { useState, useRef, useEffect } from 'react';
import './CoachellaRegistration.css';

// Deliberate Anti-pattern: Global state initialized directly on the window object
// This bypasses proper React context or state lifting for sharing between the admin list and form.
if (typeof window !== 'undefined' && !window.coachellaRegistrations) {
  try {
    const saved = localStorage.getItem('coachella_registrations');
    window.coachellaRegistrations = saved ? JSON.parse(saved) : [
      {
        id: 'coachella-101',
        name: 'Billie Eilish',
        email: 'billie@coachella.com',
        ticketTier: 'safari',
        addons: { shuttle: true, poster: true, parking: false },
        dietary: 'Vegan',
        totalPrice: 2650,
        date: new Date().toISOString()
      },
      {
        id: 'coachella-102',
        name: 'Tyler The Creator',
        email: 'tyler@golfwang.com',
        ticketTier: 'vip',
        addons: { shuttle: false, poster: true, parking: true },
        dietary: 'None',
        totalPrice: 1249,
        date: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'coachella-103',
        name: 'Lana Del Rey',
        email: 'lana@ultraviolence.net',
        ticketTier: 'ga',
        addons: { shuttle: true, poster: true, parking: false },
        dietary: 'Vegetarian',
        totalPrice: 649,
        date: new Date(Date.now() - 172800000).toISOString()
      }
    ];
    localStorage.setItem('coachella_registrations', JSON.stringify(window.coachellaRegistrations));
  } catch (e) {
    window.coachellaRegistrations = [];
  }
}

export default function CoachellaRegistration() {
  // Deliberate Anti-pattern: Using a single state integer as a render-trigger hook.
  // Instead of controlled form components, we update a single mutable ref (formRef) and
  // force-re-render the component using this forceUpdate trick.
  const [renderCount, setRenderCount] = useState(0);
  const forceUpdate = () => setRenderCount(prev => prev + 1);

  // Search input state (using actual state for simplicity of filtering, but searched directly from window variable)
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);
  
  // Validation errors tracked in ref
  const errorsRef = useRef({});

  // Reference to hold all mutable form data
  const formRef = useRef({
    name: '',
    email: '',
    ticketTier: 'ga', // ga, vip, safari
    addons: {
      shuttle: false,
      poster: false,
      parking: false
    },
    dietary: 'None',
    agree: false
  });

  // Ticket Pricing definitions
  const prices = {
    tiers: {
      ga: 499,
      vip: 1069,
      safari: 2500
    },
    addons: {
      shuttle: 120,
      poster: 30,
      parking: 150
    }
  };

  // Auto-close Toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (title, message) => {
    setToast({ title, message });
  };

  // Calculate current price based on the mutable ref values
  const calculateTotal = () => {
    const data = formRef.current;
    let total = prices.tiers[data.ticketTier] || 0;
    if (data.addons.shuttle) total += prices.addons.shuttle;
    if (data.addons.poster) total += prices.addons.poster;
    if (data.addons.parking) total += prices.addons.parking;
    return total;
  };

  // Deliberate Anti-pattern: DOM-Queries in React event handlers.
  // Instead of passing values through state, we target the elements by ID or querySelector.
  const handleInputChange = () => {
    const nameVal = document.getElementById('coachella-name')?.value || '';
    const emailVal = document.getElementById('coachella-email')?.value || '';
    const dietaryVal = document.getElementById('coachella-dietary')?.value || 'None';
    const agreeVal = document.getElementById('coachella-agree')?.checked || false;

    // Mutate the ref directly (anti-pattern: mutating refs during render logic or handles without calling React state updates)
    formRef.current.name = nameVal;
    formRef.current.email = emailVal;
    formRef.current.dietary = dietaryVal;
    formRef.current.agree = agreeVal;

    // Clear validation error on type
    if (nameVal.trim() && errorsRef.current.name) {
      delete errorsRef.current.name;
    }
    if (emailVal.trim() && errorsRef.current.email) {
      delete errorsRef.current.email;
    }

    forceUpdate(); // Force visual update
  };

  const handleTierChange = (tier) => {
    // Direct mutation
    formRef.current.ticketTier = tier;
    forceUpdate();
  };

  const handleAddonChange = (addonName) => {
    // Direct mutation
    formRef.current.addons[addonName] = !formRef.current.addons[addonName];
    forceUpdate();
  };

  // Validation before submission
  const validateForm = () => {
    const data = formRef.current;
    const errors = {};

    if (!data.name.trim()) {
      errors.name = 'Full name is required for credential security.';
    }
    if (!data.email.trim()) {
      errors.email = 'Email address is required for digital ticket delivery.';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!data.agree) {
      errors.agree = 'You must accept the terms, conditions, and health warnings.';
    }

    errorsRef.current = errors;
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast('Validation Error', 'Please check the registration details below.');
      forceUpdate();
      return;
    }

    const currentForm = formRef.current;
    const registrationId = 'coachella-' + Math.floor(100000 + Math.random() * 900000);

    const newAttendee = {
      id: registrationId,
      name: currentForm.name,
      email: currentForm.email,
      ticketTier: currentForm.ticketTier,
      addons: { ...currentForm.addons },
      dietary: currentForm.dietary,
      totalPrice: calculateTotal(),
      date: new Date().toISOString()
    };

    // Deliberate Anti-pattern: Mutating global state on window object and updating localStorage
    window.coachellaRegistrations.unshift(newAttendee);
    localStorage.setItem('coachella_registrations', JSON.stringify(window.coachellaRegistrations));

    showToast('Registration Confirmed!', `Welcome to Coachella 2026, ${currentForm.name}!`);

    // Reset Form (Direct Mutation + DOM reset)
    formRef.current = {
      name: '',
      email: '',
      ticketTier: 'ga',
      addons: { shuttle: false, poster: false, parking: false },
      dietary: 'None',
      agree: false
    };
    
    // Clear DOM input values manually since they are uncontrolled
    const nameEl = document.getElementById('coachella-name');
    if (nameEl) nameEl.value = '';
    const emailEl = document.getElementById('coachella-email');
    if (emailEl) emailEl.value = '';
    const dietaryEl = document.getElementById('coachella-dietary');
    if (dietaryEl) dietaryEl.value = 'None';
    const agreeEl = document.getElementById('coachella-agree');
    if (agreeEl) agreeEl.checked = false;

    forceUpdate();
  };

  const handleDeleteAttendee = (id) => {
    // Deliberate Anti-pattern: Mutating global window state array directly
    window.coachellaRegistrations = window.coachellaRegistrations.filter(att => att.id !== id);
    localStorage.setItem('coachella_registrations', JSON.stringify(window.coachellaRegistrations));
    showToast('Ticket Voided', 'The registration has been removed from cache.');
    forceUpdate();
  };

  const handleAddMockUser = () => {
    const firstNames = ['Travis', 'Sabrina', 'Frank', 'Jorgina', 'Dua', 'Kendrick', 'Axl'];
    const lastNames = ['Scott', 'Carpenter', 'Ocean', 'Smith', 'Lipa', 'Lamar', 'Rose'];
    const domains = ['gmail.com', 'icloud.com', 'spotify.com', 'musiclabel.co', 'coachella.fm'];
    const diets = ['None', 'Vegan', 'Gluten-Free', 'Vegetarian', 'Nut-Free'];
    const tiers = ['ga', 'vip', 'safari'];

    const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${fName} ${lName}`;
    const email = `${fName.toLowerCase()}.${lName.toLowerCase()}@${domains[Math.floor(Math.random() * domains.length)]}`;
    const tier = tiers[Math.floor(Math.random() * tiers.length)];
    const diet = diets[Math.floor(Math.random() * diets.length)];

    const shuttle = Math.random() > 0.5;
    const poster = Math.random() > 0.3;
    const parking = Math.random() > 0.6;

    let price = prices.tiers[tier];
    if (shuttle) price += prices.addons.shuttle;
    if (poster) price += prices.addons.poster;
    if (parking) price += prices.addons.parking;

    const mockAttendee = {
      id: 'coachella-' + Math.floor(100000 + Math.random() * 900000),
      name,
      email,
      ticketTier: tier,
      addons: { shuttle, poster, parking },
      dietary: diet,
      totalPrice: price,
      date: new Date().toISOString()
    };

    window.coachellaRegistrations.unshift(mockAttendee);
    localStorage.setItem('coachella_registrations', JSON.stringify(window.coachellaRegistrations));
    showToast('Mock Guest Added', `${name} is registered.`);
    forceUpdate();
  };

  const handleResetData = () => {
    window.coachellaRegistrations = [];
    localStorage.setItem('coachella_registrations', JSON.stringify([]));
    showToast('Database Wiped', 'All locally stored registrations cleared.');
    forceUpdate();
  };

  // Filter attendees using search query
  const filteredAttendees = (window.coachellaRegistrations || []).filter(item => {
    const q = searchQuery.toLowerCase();
    return item.name.toLowerCase().includes(q) || 
           item.email.toLowerCase().includes(q) ||
           item.ticketTier.toLowerCase().includes(q) ||
           item.id.toLowerCase().includes(q);
  });

  const getTierLabel = (tier) => {
    if (tier === 'ga') return 'General Admission';
    if (tier === 'vip') return 'VIP Pass';
    if (tier === 'safari') return 'VIP Safari Camping';
    return tier;
  };

  return (
    <div className="coachella-app">
      <div className="coachella-container">
        
        {/* Header Section */}
        <header className="coachella-header">
          <div className="coachella-logo-wrap">
            <h1 className="coachella-logo">Coachella</h1>
            <div className="coachella-subtitle">2026 Registration Portal</div>
          </div>
          <div className="coachella-tagline">April 17-19 & April 24-26 • Indio, California</div>
        </header>

        {/* Main Application Body Grid */}
        <div className="coachella-grid">
          
          {/* Card 1: Registration Form */}
          <div className="coachella-card">
            <div className="coachella-card-title">
              Secure Your Wristband
              <span>Step 1 of 2</span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              
              {/* Form Input: Name */}
              <div className="form-group">
                <label className="form-label" htmlFor="coachella-name">Full Name</label>
                <input 
                  type="text" 
                  id="coachella-name"
                  className={`form-input ${errorsRef.current.name ? 'input-error' : ''}`}
                  placeholder="e.g. Billie Eilish"
                  onChange={handleInputChange}
                />
                {errorsRef.current.name && (
                  <span className="form-input-error-msg">❌ {errorsRef.current.name}</span>
                )}
              </div>

              {/* Form Input: Email */}
              <div className="form-group">
                <label className="form-label" htmlFor="coachella-email">Email Address</label>
                <input 
                  type="email" 
                  id="coachella-email"
                  className={`form-input ${errorsRef.current.email ? 'input-error' : ''}`}
                  placeholder="e.g. billie@coachella.com"
                  onChange={handleInputChange}
                />
                {errorsRef.current.email && (
                  <span className="form-input-error-msg">❌ {errorsRef.current.email}</span>
                )}
              </div>

              {/* Form Input: Ticket Tier Selector */}
              <div className="form-group">
                <label className="form-label">Select Ticket Tier</label>
                <div className="ticket-tiers">
                  
                  {/* Tier 1: GA */}
                  <div 
                    className={`ticket-tier-option ${formRef.current.ticketTier === 'ga' ? 'selected' : ''}`}
                    onClick={() => handleTierChange('ga')}
                  >
                    <div className="tier-name">General Admission</div>
                    <div className="tier-price">${prices.tiers.ga}</div>
                    <div className="tier-desc">Includes 3-day access to festival grounds & day parking.</div>
                  </div>

                  {/* Tier 2: VIP */}
                  <div 
                    className={`ticket-tier-option ${formRef.current.ticketTier === 'vip' ? 'selected' : ''}`}
                    onClick={() => handleTierChange('vip')}
                  >
                    <div className="tier-name">VIP Pass</div>
                    <div className="tier-price">${prices.tiers.vip}</div>
                    <div className="tier-desc">Adds access to VIP areas, air-conditioned lounges & premium food.</div>
                  </div>

                  {/* Tier 3: Safari */}
                  <div 
                    className={`ticket-tier-option ${formRef.current.ticketTier === 'safari' ? 'selected' : ''}`}
                    onClick={() => handleTierChange('safari')}
                  >
                    <div className="tier-name">Safari Camping</div>
                    <div className="tier-price">${prices.tiers.safari}</div>
                    <div className="tier-desc">All-inclusive VIP Safari Tent, golf cart transport & private stage pits.</div>
                  </div>

                </div>
              </div>

              {/* Add-ons Checklist */}
              <div className="form-group">
                <label className="form-label">Available Add-Ons</label>
                <div className="addons-container">
                  
                  {/* Add-on 1: Shuttle Pass */}
                  <div 
                    className={`addon-row ${formRef.current.addons.shuttle ? 'active' : ''}`}
                    onClick={() => handleAddonChange('shuttle')}
                  >
                    <div className="addon-label-section">
                      <div className="addon-checkbox"></div>
                      <div className="addon-details">
                        <span className="addon-name">Any Line Shuttle Pass</span>
                        <span className="addon-desc">Uncapped 3-day travel between local hotels and the venue.</span>
                      </div>
                    </div>
                    <div className="addon-price">+${prices.addons.shuttle}</div>
                  </div>

                  {/* Add-on 2: Commemorative Poster */}
                  <div 
                    className={`addon-row ${formRef.current.addons.poster ? 'active' : ''}`}
                    onClick={() => handleAddonChange('poster')}
                  >
                    <div className="addon-label-section">
                      <div className="addon-checkbox"></div>
                      <div className="addon-details">
                        <span className="addon-name">Collectible Festival Poster</span>
                        <span className="addon-desc">Limited edition silk-screen lineup poster shipped to your home.</span>
                      </div>
                    </div>
                    <div className="addon-price">+${prices.addons.poster}</div>
                  </div>

                  {/* Add-on 3: Preferred Parking */}
                  <div 
                    className={`addon-row ${formRef.current.addons.parking ? 'active' : ''}`}
                    onClick={() => handleAddonChange('parking')}
                  >
                    <div className="addon-label-section">
                      <div className="addon-checkbox"></div>
                      <div className="addon-details">
                        <span className="addon-name">Preferred VIP Parking</span>
                        <span className="addon-desc">Fast-track entry lot located adjacent to the main gate.</span>
                      </div>
                    </div>
                    <div className="addon-price">+${prices.addons.parking}</div>
                  </div>

                </div>
              </div>

              {/* Form Input: Dietary Preferences */}
              <div className="form-group">
                <label className="form-label" htmlFor="coachella-dietary">Dietary Preferences (Optional)</label>
                <select 
                  id="coachella-dietary"
                  className="form-input"
                  style={{ cursor: 'pointer' }}
                  onChange={handleInputChange}
                >
                  <option value="None">No requirements</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Gluten-Free">Gluten-Free</option>
                  <option value="Nut-Free">Allergy / Nut-Free</option>
                </select>
              </div>

              {/* Checkbox: Accept Terms */}
              <div className="form-group" style={{ marginTop: '2rem' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    id="coachella-agree"
                    style={{ marginTop: '4px', cursor: 'pointer', width: '16px', height: '16px' }}
                    onChange={handleInputChange}
                  />
                  <span style={{ fontSize: '0.82rem', color: '#b0a3c2', lineHeight: '1.4' }}>
                    I agree to the Coachella terms of entry, dynamic pricing warnings, and refund cancellation restrictions.
                  </span>
                </label>
                {errorsRef.current.agree && (
                  <span className="form-input-error-msg">❌ {errorsRef.current.agree}</span>
                )}
              </div>

              {/* Pricing Order Summary Section */}
              <div className="order-summary">
                <div className="summary-row">
                  <span>{getTierLabel(formRef.current.ticketTier)} Ticket:</span>
                  <span>${prices.tiers[formRef.current.ticketTier]}</span>
                </div>
                {formRef.current.addons.shuttle && (
                  <div className="summary-row">
                    <span>Shuttle Pass Add-on:</span>
                    <span>+${prices.addons.shuttle}</span>
                  </div>
                )}
                {formRef.current.addons.poster && (
                  <div className="summary-row">
                    <span>Lineup Poster Add-on:</span>
                    <span>+${prices.addons.poster}</span>
                  </div>
                )}
                {formRef.current.addons.parking && (
                  <div className="summary-row">
                    <span>Preferred Parking Add-on:</span>
                    <span>+${prices.addons.parking}</span>
                  </div>
                )}
                <div className="summary-row total">
                  <span>Calculated Cost:</span>
                  <span>${calculateTotal()} USD</span>
                </div>
              </div>

              {/* Submit Registration */}
              <button type="submit" className="coachella-btn coachella-btn-primary">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Complete Registration
              </button>

            </form>
          </div>

          {/* Card 2: Interactive Real-Time Wristband Pass Preview */}
          <div className="ticket-preview-container">
            <h2 className="ticket-status-heading">
              {formRef.current.name ? 'Live Pass Customization' : 'Your Digital Ticket'}
            </h2>
            
            <div className="wristband-canvas wristband-glow-animate">
              
              {/* Top part representing the physical fabric strap */}
              <div className={`wristband-band ${
                formRef.current.ticketTier === 'vip' ? 'wristband-band-vip' : 
                formRef.current.ticketTier === 'safari' ? 'wristband-band-safari' : ''
              }`}>
                <div className="wristband-band-pattern"></div>
                <span className="wristband-text-overlay">COACHELLA 2026</span>
              </div>

              {/* Fabric fastener bead representation */}
              <div className="wristband-lock"></div>

              {/* Central Intelligent RFID Chip Tag */}
              <div className={`wristband-chip ${
                formRef.current.ticketTier === 'vip' ? 'wristband-chip-vip' : 
                formRef.current.ticketTier === 'safari' ? 'wristband-chip-safari' : ''
              }`}>
                
                <div className="chip-header">
                  <span className="chip-logo">COACHELLA</span>
                  <span className={`chip-tier-badge ${
                    formRef.current.ticketTier === 'vip' ? 'vip' : 
                    formRef.current.ticketTier === 'safari' ? 'safari' : ''
                  }`}>
                    {formRef.current.ticketTier}
                  </span>
                </div>

                <div className="chip-details">
                  <div className="chip-owner">
                    {formRef.current.name.trim() || 'PASS HOLDER'}
                  </div>
                  <div className="chip-email">
                    {formRef.current.email.trim() || 'registered@domain.com'}
                  </div>
                  
                  {/* Dynamic Addon Badges */}
                  <div className="chip-addons">
                    <span className="addon-badge" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}>
                      🌿 {formRef.current.dietary}
                    </span>
                    {formRef.current.addons.shuttle && (
                      <span className="addon-badge">🚌 Shuttle</span>
                    )}
                    {formRef.current.addons.poster && (
                      <span className="addon-badge">🖼️ Poster</span>
                    )}
                    {formRef.current.addons.parking && (
                      <span className="addon-badge">🚗 Parking</span>
                    )}
                  </div>
                </div>

                <div className="chip-meta">
                  <div>
                    <div className="chip-id">TICKET_ID: Coachella2026-PENDING</div>
                    <div style={{ fontSize: '0.62rem', color: '#b0a3c2', marginTop: '0.2rem' }}>
                      GATE OPEN: April 17, 2026
                    </div>
                  </div>
                  
                  {/* Decorative QR code mockup using SVG lines */}
                  <div className="chip-qr-wrap">
                    <svg viewBox="0 0 100 100" width="100%" height="100%">
                      {/* Quiet Zone Grid */}
                      <rect width="100" height="100" fill="white" />
                      {/* Top Left Finder Pattern */}
                      <rect x="10" y="10" width="30" height="30" fill="black" />
                      <rect x="15" y="15" width="20" height="20" fill="white" />
                      <rect x="20" y="20" width="10" height="10" fill="black" />
                      {/* Top Right Finder Pattern */}
                      <rect x="60" y="10" width="30" height="30" fill="black" />
                      <rect x="65" y="15" width="20" height="20" fill="white" />
                      <rect x="70" y="20" width="10" height="10" fill="black" />
                      {/* Bottom Left Finder Pattern */}
                      <rect x="10" y="60" width="30" height="30" fill="black" />
                      <rect x="15" y="65" width="20" height="20" fill="white" />
                      <rect x="20" y="70" width="10" height="10" fill="black" />
                      {/* Bottom Right Alignment Block */}
                      <rect x="70" y="70" width="15" height="15" fill="black" />
                      <rect x="75" y="75" width="5" height="5" fill="white" />
                      {/* Pseudo Random Pixels representation */}
                      <rect x="45" y="15" width="5" height="15" fill="black" />
                      <rect x="50" y="30" width="5" height="5" fill="black" />
                      <rect x="45" y="45" width="10" height="5" fill="black" />
                      <rect x="15" y="45" width="15" height="5" fill="black" />
                      <rect x="30" y="50" width="5" height="10" fill="black" />
                      <rect x="45" y="60" width="5" height="15" fill="black" />
                      <rect x="60" y="45" width="15" height="5" fill="black" />
                      <rect x="75" y="55" width="10" height="10" fill="black" />
                      <rect x="60" y="60" width="5" height="15" fill="black" />
                      <rect x="50" y="80" width="10" height="5" fill="black" />
                    </svg>
                  </div>
                </div>

              </div>

            </div>

            <div style={{ textAlign: 'center', maxWidth: '350px' }}>
              <p style={{ fontSize: '0.8rem', color: '#b0a3c2', lineHeight: '1.4' }}>
                * A physical RFID wristband corresponding to this digital visualization will be mailed to your billing address starting March 2026.
              </p>
            </div>
          </div>

          {/* Card 3: Locally Registered Attendees (The DB-free Database Backdoor) */}
          <div className="coachella-card attendee-list-card">
            <div className="coachella-card-title">
              Festival Guest List
              <span>Local Storage ({window.coachellaRegistrations.length})</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              <div className="search-bar-wrap" style={{ flexGrow: 1, marginBottom: 0 }}>
                <input 
                  type="text" 
                  className="form-input search-input" 
                  placeholder="Search local records by name, email, tier, or ticket ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn-small" style={{ backgroundColor: 'rgba(38, 198, 218, 0.15)', color: 'var(--coachella-teal)', border: '1px solid rgba(38, 198, 218, 0.3)' }} onClick={handleAddMockUser}>
                  ➕ Inject Guest
                </button>
                <button className="btn-small btn-delete" onClick={handleResetData}>
                  ⚠️ Purge Database
                </button>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              {filteredAttendees.length === 0 ? (
                <div style={{ textCenter: 'center', padding: '3rem 1rem', color: '#b0a3c2', textAlign: 'center' }}>
                  No registrations found matching "{searchQuery}". Complete the registration form or inject a mock guest.
                </div>
              ) : (
                <table className="attendee-table">
                  <thead>
                    <tr>
                      <th>Ticket Holder</th>
                      <th>Ticket Level</th>
                      <th>Add-Ons</th>
                      <th>Diet</th>
                      <th>Total Cost</th>
                      <th>Registered</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Deliberate Anti-pattern: Using Math.random() as the react key inside maps.
                       This forces React to completely recreate the DOM elements for this table on every state/render trigger. */}
                    {filteredAttendees.map((att) => (
                      <tr key={Math.random()}>
                        <td>
                          <div className="badge-text-field">{att.name}</div>
                          <div className="badge-sub-field">{att.email}</div>
                          <div className="badge-sub-field" style={{ fontFamily: 'monospace', fontSize: '0.65rem' }}>ID: {att.id}</div>
                        </td>
                        <td>
                          <span style={{ 
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            padding: '0.15rem 0.4rem',
                            borderRadius: '4px',
                            color: '#000',
                            backgroundColor: att.ticketTier === 'vip' ? 'var(--coachella-gold)' : 
                                            att.ticketTier === 'safari' ? 'var(--coachella-teal)' : 'var(--coachella-magenta)'
                          }}>
                            {att.ticketTier.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                            {att.addons.shuttle && <span style={{ fontSize: '0.7rem', color: 'var(--coachella-teal)' }}>🚌 shuttle</span>}
                            {att.addons.poster && <span style={{ fontSize: '0.7rem', color: 'var(--coachella-teal)' }}>🖼️ Poster</span>}
                            {att.addons.parking && <span style={{ fontSize: '0.7rem', color: 'var(--coachella-teal)' }}>🚗 Parking</span>}
                            {!att.addons.shuttle && !att.addons.poster && !att.addons.parking && <span style={{ fontSize: '0.7rem', color: '#b0a3c2' }}>None</span>}
                          </div>
                        </td>
                        <td>{att.dietary}</td>
                        <td style={{ fontWeight: 700, color: 'var(--coachella-gold)' }}>
                          ${att.totalPrice}
                        </td>
                        <td className="badge-sub-field">
                          {new Date(att.date).toLocaleDateString()} <br />
                          {new Date(att.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td>
                          <button 
                            className="btn-small btn-delete"
                            onClick={() => handleDeleteAttendee(att.id)}
                          >
                            Void
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Deliberate Anti-pattern: Global floating notification popup based on state rendered in-situ */}
      {toast && (
        <div className="coachella-toast">
          <div className="toast-icon-wrap">
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div className="toast-body">
            <span className="toast-title">{toast.title}</span>
            <span className="toast-message">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
