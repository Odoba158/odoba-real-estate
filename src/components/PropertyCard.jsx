import React from 'react';

const PropertyCard = ({ property, onSelect }) => {
  const { title, category, status, price, pricePeriod, location, images } = property;

  const formattedPrice = new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    maximumFractionDigits: 0
  }).format(price);

  return (
    <div className="property-card card-hover" onClick={() => onSelect(property)}>
      <div className="card-image-wrap">
        <img src={images[0]} alt={title} className="card-image" loading="lazy" />
        <div className="card-badges">
          <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>
          <span className="badge badge-type">{category}</span>
        </div>
      </div>
      <div className="card-body">
        <span className="card-location">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginRight: '4px', verticalAlign: 'middle' }}>
            <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {location}
        </span>
        <h3 className="card-title">{title}</h3>
        <div className="card-footer">
          <div className="card-price">
            <span className="price-amount">{formattedPrice}</span>
            {status === 'Rent' && <span className="price-period">/{pricePeriod}</span>}
          </div>
          <button className="btn btn-outline card-btn">View Details</button>
        </div>
      </div>

      <style>{`
        .property-card {
          background-color: var(--white);
          border: 1px solid var(--gray-border);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .card-image-wrap {
          position: relative;
          height: 220px;
          overflow: hidden;
          background-color: var(--gray-light);
        }
        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .property-card:hover .card-image {
          transform: scale(1.08);
        }
        .card-badges {
          position: absolute;
          top: 12px;
          left: 12px;
          display: flex;
          gap: 8px;
        }
        .card-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .card-location {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--gray-text);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
        }
        .card-title {
          font-size: 1.15rem;
          color: var(--blue-dark);
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          height: 2.85em;
          line-height: 1.4;
        }
        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid var(--gray-border);
        }
        .card-price {
          display: flex;
          flex-direction: column;
        }
        .price-amount {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--orange);
          line-height: 1.1;
        }
        .price-period {
          font-size: 0.8rem;
          color: var(--gray-text);
          align-self: flex-end;
        }
        .card-btn {
          font-size: 0.85rem;
          padding: 8px 14px;
          border-radius: var(--radius-sm);
        }
      `}</style>
    </div>
  );
};

export default PropertyCard;
