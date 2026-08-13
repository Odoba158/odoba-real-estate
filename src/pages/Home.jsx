import React, { useState, useEffect, useContext } from 'react';
import { PropertyContext } from '../context/PropertyContext';
import PropertyCard from '../components/PropertyCard';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    title: 'Find Your Perfect Space',
    subtitle: 'Connecting renters, buyers, and property owners through a trusted agent.'
  },
  {
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    title: 'Cozy Rooms & Apartments',
    subtitle: 'Browse affordable single rooms, apartments, and residential spaces.'
  },
  {
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    title: 'Premium Retail & Shops',
    subtitle: 'Secure the best commercial locations for your business to thrive.'
  }
];

const Home = ({ onNavigate, setFilters }) => {
  const { properties } = useContext(PropertyContext);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const [searchCategory, setSearchCategory] = useState('');
  const [searchStatus, setSearchStatus] = useState('');
  const [searchLocation, setSearchLocation] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters({
      category: searchCategory,
      status: searchStatus,
      location: searchLocation,
      searchQuery: ''
    });
    onNavigate('catalog');
  };

  const featuredListings = properties.filter(p => p.featured).slice(0, 3);

  return (
    <div className="home-page">
      {/* LEFT TO RIGHT MOVING COMPANY NAME TICKER */}
      <div className="moving-ticker">
        <div className="moving-ticker-track">
          <div className="moving-ticker-content">
            ODOBA REAL ESTATE &bull; <span>TRUSTED AGENT</span> &bull; RENT ROOMS, SHOPS, HOUSES &bull; SELL PROPERTIES &bull; ODOBA REAL ESTATE &bull; <span>TRUSTED AGENT</span> &bull; RENT ROOMS, SHOPS, HOUSES &bull; SELL PROPERTIES &bull; ODOBA REAL ESTATE &bull; <span>TRUSTED AGENT</span> &bull; RENT ROOMS, SHOPS, HOUSES &bull; SELL PROPERTIES
          </div>
          <div className="moving-ticker-content" aria-hidden="true">
            ODOBA REAL ESTATE &bull; <span>TRUSTED AGENT</span> &bull; RENT ROOMS, SHOPS, HOUSES &bull; SELL PROPERTIES &bull; ODOBA REAL ESTATE &bull; <span>TRUSTED AGENT</span> &bull; RENT ROOMS, SHOPS, HOUSES &bull; SELL PROPERTIES &bull; ODOBA REAL ESTATE &bull; <span>TRUSTED AGENT</span> &bull; RENT ROOMS, SHOPS, HOUSES &bull; SELL PROPERTIES
          </div>
        </div>
      </div>

      {/* HERO SLIDER SECTION */}
      <div className="hero-slider-container">
        {HERO_SLIDES.map((slide, idx) => (
          <div 
            key={idx} 
            className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `linear-gradient(rgba(0, 0, 100, 0.4), rgba(0, 0, 50, 0.6)), url(${slide.image})` }}
          >
            <div className="container hero-content-wrap">
              <div className="hero-content">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="slide-indicators">
          {HERO_SLIDES.map((_, idx) => (
            <button 
              key={idx} 
              className={`indicator ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Floating Search Form */}
        <div className="hero-search-overlay">
          <div className="container">
            <form onSubmit={handleSearchSubmit} className="search-form-card">
              <div className="search-fields-grid">
                <div className="search-field">
                  <label>Looking For</label>
                  <select 
                    value={searchStatus} 
                    onChange={(e) => setSearchStatus(e.target.value)}
                    className="form-control"
                  >
                    <option value="">Any Status (Rent / Sale)</option>
                    <option value="Rent">For Rent</option>
                    <option value="Sale">For Sale</option>
                  </select>
                </div>
                <div className="search-field">
                  <label>Property Type</label>
                  <select 
                    value={searchCategory} 
                    onChange={(e) => setSearchCategory(e.target.value)}
                    className="form-control"
                  >
                    <option value="">All Categories</option>
                    <option value="Room">Room (Self-contain/Single)</option>
                    <option value="Shop">Shop / Retail Store</option>
                    <option value="House">House / Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Office">Office Space</option>
                    <option value="Other">Other Properties</option>
                  </select>
                </div>
                <div className="search-field">
                  <label>Preferred Location</label>
                  <input 
                    type="text" 
                    placeholder="e.g. East Legon, Madina" 
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="form-control"
                  />
                </div>
                <button type="submit" className="btn btn-secondary search-btn-submit">
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* FEATURED PROPERTIES SECTION */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured <span>Properties</span></h2>
          <p className="section-subtitle">Handpicked premium houses, rooms, and retail spaces managed directly by us.</p>
          
          <div className="featured-grid">
            {featuredListings.map(prop => (
              <PropertyCard 
                key={prop.id} 
                property={prop} 
                onSelect={() => {
                  setFilters({ selectedPropertyId: prop.id });
                  onNavigate('detail', prop.id);
                }} 
              />
            ))}
          </div>

          <div className="featured-cta">
            <button className="btn btn-primary" onClick={() => {
              setFilters({ category: '', status: '', location: '', searchQuery: '' });
              onNavigate('catalog');
            }}>
              Browse All Properties
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginLeft: '4px' }}>
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* CEO PROFILE SECTION (NEW & HIGH-VALUE ADDITION) */}
      <section className="ceo-section">
        <div className="container ceo-grid">
          <div className="ceo-image-wrapper">
            <div className="ceo-border-frame">
              <img src="/manager.jpg" alt="CEO of Odoba Real Estate" className="ceo-photo" />
            </div>
            <div className="ceo-badge">Principal Agent</div>
          </div>
          <div className="ceo-info">
            <span className="ceo-intro-tag">Meet Our Founder</span>
            <h2 className="ceo-name">The Manager</h2>
            <p className="ceo-education">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginRight: '6px', verticalAlign: 'middle' }}>
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
              </svg>
              Pentecost University Graduate (Accra)
            </p>
            <p className="ceo-bio">
              With a strong background in IT and software development, our founder brings technical precision and transparency to Accra's dynamic real estate landscape. In addition to property brokerage, he is an active serial entrepreneur involved in software development, car dealing, custom shirts printing, and professional picture framing.
            </p>
            <div className="ceo-services-tags flex">
              <span className="ceo-tag">IT Specialist</span>
              <span className="ceo-tag">Software Developer</span>
              <span className="ceo-tag">Real Estate Agent</span>
              <span className="ceo-tag">Car Dealer</span>
              <span className="ceo-tag">Shirts Printing & Framing</span>
            </div>
            <div className="ceo-quote">
              <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24" className="quote-icon">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
              <p>My goal is to combine technology, entrepreneurship, and integrity to ensure every client gets exactly what they pay for—smooth transitions, verified properties, and outstanding support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Why Choose <span>Odoba Real Estate</span>?</h2>
          <p className="section-subtitle">We act as your professional property agent, ensuring trust, reliability, and security.</p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <h3>Wide Range of Properties</h3>
              <p>Whether you need a small single room, a vibrant retail shop space for your business, or a spacious family house, we list verified options.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3>Hassle-Free Agent Services</h3>
              <p>No more dealing with untrustworthy brokers. We vet every landlord, verify the property availability, and guide you through payment.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
              </div>
              <h3>List Your Property</h3>
              <p>Are you a property owner looking to rent out rooms/shops or sell a house? Partner with us, and we will market your listing to thousands of seekers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It <span>Works</span></h2>
          <p className="section-subtitle">Your simple 3-step journey to finding or listing a property.</p>

          <div className="steps-grid">
            <div className="step-item">
              <div className="step-number">1</div>
              <h4>Browse Listings</h4>
              <p>Explore our updated catalog of shops, rooms, apartments, and houses.</p>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <h4>Submit Inquiry</h4>
              <p>Click "Inquire Now" to send details directly to the agent over WhatsApp.</p>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <h4>Inspect & Move In</h4>
              <p>We organize a physical viewing, handle legalities, and hand over the keys!</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-banner">
        <div className="container cta-container">
          <div className="cta-text">
            <h2>Have a Property to Rent or Sell?</h2>
            <p>Connect with Odoba Real Estate today. We help you find verified tenants and buyers fast.</p>
          </div>
          <div className="cta-btn-wrap">
            <a href="https://wa.me/233248778557" target="_blank" rel="noopener noreferrer" className="btn btn-white">
              Contact Landlord Agent
            </a>
          </div>
        </div>
      </section>

      <style>{`
        /* Moving company name ticker (moving left to right) */
        .moving-ticker {
          background-color: var(--blue-dark);
          color: var(--white);
          overflow: hidden;
          white-space: nowrap;
          padding: 12px 0;
          border-bottom: 3px solid var(--orange);
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 2px;
        }
        .moving-ticker-track {
          display: flex;
          width: max-content;
        }
        .moving-ticker-content {
          display: inline-block;
          padding-right: 2rem;
          animation: marquee-lr 25s linear infinite;
        }
        .moving-ticker-content span {
          color: var(--orange);
        }
        @keyframes marquee-lr {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0%, 0, 0);
          }
        }

        /* Hero Slideshow styles */
        .hero-slider-container {
          position: relative;
          height: 600px;
          overflow: hidden;
          background-color: var(--dark);
        }
        .hero-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          z-index: 1;
          transition: opacity 1.2s ease-in-out;
          display: flex;
          align-items: center;
        }
        .hero-slide.active {
          opacity: 1;
          z-index: 2;
        }
        .hero-content-wrap {
          z-index: 3;
          position: relative;
          margin-top: -60px;
        }
        .hero-content {
          max-width: 650px;
          color: var(--white);
          animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 20px;
          text-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 30px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .slide-indicators {
          position: absolute;
          bottom: 220px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 12px;
          z-index: 4;
        }
        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.4);
          transition: var(--transition);
        }
        .indicator.active {
          background-color: var(--orange);
          transform: scale(1.3);
        }

        /* Search Overlay */
        .hero-search-overlay {
          position: absolute;
          bottom: 40px;
          left: 0;
          right: 0;
          z-index: 5;
        }
        .search-form-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-lg);
          padding: 28px;
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .search-fields-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr auto;
          gap: 20px;
          align-items: flex-end;
        }
        .search-field label {
          display: block;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--blue-dark);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        .search-btn-submit {
          height: 48px;
          padding: 0 32px;
          font-size: 1rem;
        }

        /* Featured section */
        .featured-section {
          padding: 100px 0;
          background-color: var(--gray-light);
        }
        .featured-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }
        .featured-cta {
          text-align: center;
        }

        /* CEO Profile Section Styling */
        .ceo-section {
          padding: 100px 0;
          background-color: var(--white);
          border-bottom: 1px solid var(--gray-border);
        }
        .ceo-grid {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 60px;
          align-items: center;
        }
        .ceo-image-wrapper {
          position: relative;
          width: 100%;
        }
        .ceo-border-frame {
          padding: 15px;
          border: 6px solid var(--blue);
          border-radius: var(--radius-lg);
          background-color: var(--white);
          box-shadow: var(--shadow-lg);
        }
        .ceo-photo {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: var(--radius-md);
          display: block;
        }
        .ceo-badge {
          position: absolute;
          bottom: -15px;
          right: 20px;
          background-color: var(--orange);
          color: var(--white);
          padding: 8px 20px;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.9rem;
          border-radius: 50px;
          box-shadow: 0 4px 10px rgba(255,109,0,0.3);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .ceo-info {
          display: flex;
          flex-direction: column;
        }
        .ceo-intro-tag {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 0.9rem;
          color: var(--orange);
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }
        .ceo-name {
          font-size: 2.8rem;
          color: var(--blue-dark);
          margin-bottom: 8px;
          font-weight: 800;
        }
        .ceo-education {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--gray-text);
          margin-bottom: 24px;
          display: flex;
          align-items: center;
        }
        .ceo-education svg {
          color: var(--blue);
        }
        .ceo-bio {
          font-size: 1.05rem;
          color: var(--gray-text);
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .ceo-services-tags {
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 30px;
        }
        .ceo-tag {
          background-color: var(--blue-light);
          color: var(--blue-dark);
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid rgba(0,0,179,0.1);
        }
        .ceo-quote {
          background-color: var(--gray-light);
          padding: 24px 30px 24px 50px;
          border-radius: var(--radius-md);
          border-left: 4px solid var(--orange);
          position: relative;
        }
        .quote-icon {
          position: absolute;
          top: 20px;
          left: 15px;
          color: rgba(255, 109, 0, 0.12);
        }
        .ceo-quote p {
          font-style: italic;
          font-size: 0.95rem;
          color: var(--dark);
          line-height: 1.6;
          position: relative;
          z-index: 1;
        }

        /* Services section */
        .services-section {
          padding: 100px 0;
          background-color: var(--gray-light);
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
        }
        .service-card {
          padding: 40px 30px;
          background-color: var(--white);
          border-radius: var(--radius-md);
          border: 1px solid var(--gray-border);
          transition: var(--transition);
        }
        .service-card:hover {
          transform: translateY(-5px);
          border-color: var(--blue);
          box-shadow: var(--shadow-md);
        }
        .service-icon {
          width: 64px;
          height: 64px;
          background-color: var(--blue-light);
          color: var(--blue);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }
        .service-card:hover .service-icon {
          background-color: var(--orange-light);
          color: var(--orange);
        }
        .service-card h3 {
          font-size: 1.35rem;
          color: var(--blue-dark);
          margin-bottom: 16px;
        }
        .service-card p {
          color: var(--gray-text);
          font-size: 0.95rem;
        }

        /* How it works */
        .how-it-works {
          padding: 100px 0;
          background-color: var(--white);
          border-top: 1px solid var(--gray-border);
        }
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
        }
        .step-item {
          text-align: center;
          position: relative;
        }
        .step-number {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: var(--blue);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: 700;
          font-family: var(--font-heading);
          margin: 0 auto 24px auto;
          box-shadow: 0 4px 8px rgba(0,0,179,0.2);
        }
        .step-item h4 {
          font-size: 1.25rem;
          color: var(--blue-dark);
          margin-bottom: 12px;
        }
        .step-item p {
          color: var(--gray-text);
          font-size: 0.95rem;
          max-width: 280px;
          margin: 0 auto;
        }

        /* CTA Banner */
        .cta-banner {
          background-color: var(--blue);
          color: var(--white);
          padding: 80px 0;
          background-image: linear-gradient(135deg, var(--blue) 0%, var(--blue-dark) 100%);
        }
        .cta-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 40px;
        }
        .cta-text h2 {
          font-size: 2.2rem;
          margin-bottom: 12px;
        }
        .cta-text p {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.85);
        }
        .cta-btn-wrap {
          flex-shrink: 0;
        }

        /* Responsive Styles */
        @media (max-width: 992px) {
          .hero-slider-container {
            height: 650px;
          }
          .hero-title {
            font-size: 2.8rem;
          }
          .search-fields-grid {
            grid-template-columns: 1fr 1fr;
          }
          .search-btn-submit {
            grid-column: span 2;
            width: 100%;
          }
          .slide-indicators {
            bottom: 300px;
          }
          .cta-container {
            flex-direction: column;
            text-align: center;
          }
          .ceo-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .ceo-photo {
            height: 350px;
          }
        }
        @media (max-width: 768px) {
          .featured-grid {
            grid-template-columns: 1fr;
          }
          .hero-title {
            font-size: 2.2rem;
          }
          .hero-subtitle {
            font-size: 1.05rem;
          }
          .ceo-name {
            font-size: 2.2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
