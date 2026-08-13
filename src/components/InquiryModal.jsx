import React, { useState } from 'react';

const InquiryModal = ({ property, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(`Hello Odoba Real Estate, I am interested in renting/buying "${property.title}" located in ${property.location}. Please let me know if it's available for view.`);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (onSubmit) {
      onSubmit({
        propertyName: property.title,
        propertyId: property.id,
        clientName: name,
        clientPhone: phone,
        clientMessage: message
      });
    }

    const formattedPrice = new Intl.NumberFormat('en-GH', {
      style: 'currency',
      currency: 'GHS',
      maximumFractionDigits: 0
    }).format(property.price);

    const waBase = "https://wa.me/233248778557";
    const text = `*New Property Inquiry - Odoba Real Estate*
----------------------------------------
*Property:* ${property.title}
*Category:* ${property.category}
*Status:* For ${property.status}
*Price:* ${formattedPrice}${property.status === 'Rent' ? '/' + property.pricePeriod : ''}
*Location:* ${property.location}
*Link:* (ID: ${property.id})

*Client Details:*
*Name:* ${name}
*Phone:* ${phone}
*Message:* ${message}`;

    const waUrl = `${waBase}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <h2 className="inquiry-title">Inquire About Listing</h2>
        <p className="inquiry-subtitle">Connecting you directly with the property agent.</p>

        <div className="inquiry-property-summary">
          <img src={property.images[0]} alt={property.title} className="summary-img" />
          <div>
            <h4>{property.title}</h4>
            <p className="summary-location">{property.location}</p>
            <p className="summary-price">
              {new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS', maximumFractionDigits: 0 }).format(property.price)}
              {property.status === 'Rent' ? '/' + property.pricePeriod : ''}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="inquiry-form">
          <div className="form-group">
            <label htmlFor="client-name">Your Full Name *</label>
            <input 
              type="text" 
              id="client-name" 
              className="form-control" 
              placeholder="Enter your name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="client-phone">Your Phone / WhatsApp Number *</label>
            <input 
              type="tel" 
              id="client-phone" 
              className="form-control" 
              placeholder="e.g. 024XXXXXXX" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="client-message">Message / Special Requests</label>
            <textarea 
              id="client-message" 
              rows="4" 
              className="form-control" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-secondary">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ marginRight: '6px' }}>
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.116-2.905-6.993-1.876-1.878-4.36-2.911-7.004-2.912-5.442 0-9.869 4.42-9.873 9.864-.001 1.959.516 3.868 1.5 5.58l-.989 3.605 3.692-.969zm10.77-5.076c-.297-.15-1.758-.868-2.031-.967-.272-.099-.47-.15-.668.15-.198.298-.767.967-.94 1.165-.173.199-.347.223-.644.074-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.15-.174.2-.298.3-.496.099-.198.05-.372-.025-.521-.075-.15-.668-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.199 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z"/>
              </svg>
              Send WhatsApp Inquiry
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .inquiry-title {
          font-size: 1.6rem;
          color: var(--blue-dark);
          margin-bottom: 4px;
        }
        .inquiry-subtitle {
          font-size: 0.95rem;
          color: var(--gray-text);
          margin-bottom: 24px;
        }
        .inquiry-property-summary {
          display: flex;
          gap: 16px;
          padding: 16px;
          background-color: var(--gray-light);
          border-radius: var(--radius-md);
          border: 1px solid var(--gray-border);
          margin-bottom: 24px;
        }
        .summary-img {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }
        .inquiry-property-summary h4 {
          font-size: 1.05rem;
          color: var(--dark);
          margin-bottom: 4px;
        }
        .summary-location {
          font-size: 0.85rem;
          color: var(--gray-text);
          margin-bottom: 4px;
        }
        .summary-price {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--orange);
        }
        .inquiry-form textarea {
          resize: vertical;
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 24px;
        }
      `}</style>
    </div>
  );
};

export default InquiryModal;
