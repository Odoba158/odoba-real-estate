import React, { useContext, useState, useEffect } from 'react';
import { PropertyContext } from '../context/PropertyContext';
import PropertyCard from '../components/PropertyCard';
import InquiryModal from '../components/InquiryModal';

const PropertyDetail = ({ filters, setFilters, onNavigate }) => {
  const { properties, addInquiry } = useContext(PropertyContext);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showInquiryModal, setShowInquiryModal] = useState(false);

  const property = properties.find(p => p.id === filters.selectedPropertyId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImageIdx(0);
  }, [filters.selectedPropertyId]);

  if (!property) {
    return (
      <div className="container error-detail-container">
        <h2>Listing Not Found</h2>
        <p>The property you are looking for does not exist or has been removed.</p>
        <button className="btn btn-primary" onClick={() => onNavigate('catalog')}>Back to Catalog</button>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    maximumFractionDigits: 0
  }).format(property.price);

  const similarProperties = properties
    .filter(p => p.category === property.category && p.id !== property.id)
    .slice(0, 3);

  const handleSimilarSelect = (selected) => {
    setFilters({
      ...filters,
      selectedPropertyId: selected.id
    });
    onNavigate('detail', selected.id);
  };

  return (
    <div className="detail-page-wrapper">
      <div className="container back-nav-wrap">
        <button className="back-btn flex" onClick={() => onNavigate('catalog')}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginRight: '6px' }}>
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Listings
        </button>
      </div>

      <div className="container detail-grid">
        {/* Left: Gallery Column */}
        <div className="detail-gallery-col">
          <div className="main-image-wrap">
            <img src={property.images[activeImageIdx]} alt={property.title} className="main-image animate-fade" />
            <div className="detail-badges">
              <span className={`badge badge-${property.status.toLowerCase()}`}>{property.status}</span>
              <span className="badge badge-type">{property.category}</span>
            </div>
          </div>
          
          {property.images.length > 1 && (
            <div className="thumbnails-grid">
              {property.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumbnail-card ${idx === activeImageIdx ? 'active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                >
                  <img src={img} alt={`${property.title} preview ${idx + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info and Inquiry Column */}
        <div className="detail-info-col">
          <span className="detail-location-badge flex">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginRight: '6px' }}>
              <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {property.location}
          </span>
          <h1 className="detail-title">{property.title}</h1>
          
          <div className="detail-price-box">
            <span className="price-label">Asking Price</span>
            <div className="price-tag flex">
              <h2>{formattedPrice}</h2>
              {property.status === 'Rent' && <span className="price-period">/ {property.pricePeriod}</span>}
            </div>
          </div>

          <div className="detail-divider"></div>

          <div className="detail-section">
            <h3>Description</h3>
            <p className="detail-description">{property.description}</p>
          </div>

          <div className="detail-section">
            <h3>Property Specifications</h3>
            <div className="specs-table">
              {Object.entries(property.details).map(([key, val]) => (
                <div key={key} className="specs-row flex">
                  <span className="spec-name">{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</span>
                  <span className="spec-val">{val}</span>
                </div>
              ))}
              <div className="specs-row flex">
                <span className="spec-name">Listing Date</span>
                <span className="spec-val">{property.createdAt}</span>
              </div>
            </div>
          </div>

          <div className="detail-divider"></div>

          {/* Call to Action Card */}
          <div className="contact-cta-card">
            <h3>Interested in this property?</h3>
            <p>Connect with our agent at Odoba Real Estate to schedule a physical viewing or start paperwork.</p>
            
            <div className="cta-buttons-wrap">
              <button 
                className="btn btn-secondary btn-full"
                onClick={() => setShowInquiryModal(true)}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style={{ marginRight: '8px' }}>
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.116-2.905-6.993-1.876-1.878-4.36-2.911-7.004-2.912-5.442 0-9.869 4.42-9.873 9.864-.001 1.959.516 3.868 1.5 5.58l-.989 3.605 3.692-.969zm10.77-5.076c-.297-.15-1.758-.868-2.031-.967-.272-.099-.47-.15-.668.15-.198.298-.767.967-.94 1.165-.173.199-.347.223-.644.074-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.15-.174.2-.298.3-.496.099-.198.05-.372-.025-.521-.075-.15-.668-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.199 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z"/>
                </svg>
                Inquire on WhatsApp
              </button>
              
              <a href="tel:0248778557" className="btn btn-outline btn-full">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginRight: '8px' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Call Agent: 0248778557
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Properties Section */}
      {similarProperties.length > 0 && (
        <section className="similar-properties-section">
          <div className="container">
            <h2 className="similar-title">Similar Listings</h2>
            <div className="similar-grid">
              {similarProperties.map(prop => (
                <PropertyCard 
                  key={prop.id} 
                  property={prop} 
                  onSelect={handleSimilarSelect} 
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Popup Inquiry Modal */}
      {showInquiryModal && (
        <InquiryModal 
          property={property} 
          onClose={() => setShowInquiryModal(false)}
          onSubmit={addInquiry}
        />
      )}

      <style>{`
        .detail-page-wrapper {
          background-color: var(--gray-light);
          padding-bottom: 100px;
        }
        .back-nav-wrap {
          padding-top: 32px;
          padding-bottom: 16px;
        }
        .back-btn {
          font-family: var(--font-heading);
          font-weight: 600;
          color: var(--blue);
          font-size: 0.95rem;
          transition: var(--transition);
        }
        .back-btn:hover {
          color: var(--blue-dark);
          transform: translateX(-4px);
        }
        
        .detail-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 48px;
          background-color: var(--white);
          border-radius: var(--radius-lg);
          padding: 40px;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--gray-border);
        }

        /* Gallery styling */
        .main-image-wrap {
          position: relative;
          height: 450px;
          border-radius: var(--radius-md);
          overflow: hidden;
          background-color: var(--gray-light);
          border: 1px solid var(--gray-border);
        }
        .main-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .detail-badges {
          position: absolute;
          top: 20px;
          left: 20px;
          display: flex;
          gap: 10px;
          z-index: 2;
        }
        .thumbnails-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
          gap: 12px;
          margin-top: 16px;
        }
        .thumbnail-card {
          height: 80px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          border: 2px solid transparent;
          transition: var(--transition);
        }
        .thumbnail-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .thumbnail-card.active, .thumbnail-card:hover {
          border-color: var(--blue);
        }

        /* Info Styling */
        .detail-location-badge {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--gray-text);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 12px;
        }
        .detail-location-badge svg {
          color: var(--orange);
        }
        .detail-title {
          font-size: 2.2rem;
          color: var(--blue-dark);
          margin-bottom: 20px;
          font-weight: 800;
        }
        .detail-price-box {
          background-color: var(--orange-light);
          padding: 20px 24px;
          border-radius: var(--radius-md);
          border-left: 5px solid var(--orange);
          margin-bottom: 30px;
        }
        .price-label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--orange-dark);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .price-tag h2 {
          font-size: 2.2rem;
          color: var(--orange-dark);
          font-weight: 800;
        }
        .price-tag .price-period {
          font-size: 1rem;
          color: var(--gray-text);
          margin-left: 8px;
          align-self: flex-end;
          margin-bottom: 8px;
        }
        .detail-divider {
          height: 1px;
          background-color: var(--gray-border);
          margin: 30px 0;
        }
        .detail-section {
          margin-bottom: 30px;
        }
        .detail-section h3 {
          font-size: 1.25rem;
          color: var(--blue-dark);
          margin-bottom: 12px;
        }
        .detail-description {
          color: var(--gray-text);
          font-size: 1rem;
          line-height: 1.7;
        }
        
        /* Specs table */
        .specs-table {
          display: flex;
          flex-direction: column;
          border: 1px solid var(--gray-border);
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        .specs-row {
          justify-content: space-between;
          padding: 12px 20px;
          background-color: var(--white);
          border-bottom: 1px solid var(--gray-border);
          font-size: 0.95rem;
        }
        .specs-row:nth-child(even) {
          background-color: var(--gray-light);
        }
        .specs-row:last-child {
          border-bottom: none;
        }
        .spec-name {
          font-weight: 600;
          color: var(--dark);
        }
        .spec-val {
          color: var(--gray-text);
          font-weight: 500;
        }

        /* Call To Action Card */
        .contact-cta-card {
          background-color: var(--blue-light);
          padding: 30px;
          border-radius: var(--radius-md);
          border: 1px solid rgba(0, 0, 179, 0.1);
        }
        .contact-cta-card h3 {
          font-size: 1.3rem;
          color: var(--blue-dark);
          margin-bottom: 8px;
        }
        .contact-cta-card p {
          font-size: 0.95rem;
          color: var(--gray-text);
          margin-bottom: 24px;
        }
        .cta-buttons-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .btn-full {
          width: 100%;
          justify-content: center;
        }

        /* Similar section */
        .similar-properties-section {
          margin-top: 60px;
        }
        .similar-title {
          font-size: 1.8rem;
          color: var(--blue-dark);
          margin-bottom: 24px;
          font-family: var(--font-heading);
        }
        .similar-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 30px;
        }

        .error-detail-container {
          text-align: center;
          padding: 100px 20px;
        }
        .error-detail-container h2 {
          color: var(--blue-dark);
          margin-bottom: 12px;
        }
        .error-detail-container p {
          color: var(--gray-text);
          margin-bottom: 24px;
        }

        .animate-fade {
          animation: fadeIn 0.4s ease-out;
        }

        @media (max-width: 992px) {
          .detail-grid {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 24px;
          }
          .main-image-wrap {
            height: 350px;
          }
        }
      `}</style>
    </div>
  );
};

export default PropertyDetail;
