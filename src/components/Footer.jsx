import React from 'react';
import Logo from './Logo';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* About Company */}
        <div className="footer-col">
          {/* Easter egg: Double click footer logo to secretly navigate to Admin Dashboard */}
          <div 
            className="footer-logo" 
            onClick={() => onNavigate('home')}
            onDoubleClick={() => onNavigate('admin')}
            title="Double-click logo for Admin Access"
          >
            <Logo width={140} height={60} />
          </div>
          <p className="footer-desc">
            Odoba Real Estate acts as your trusted agent in securing rooms, shops, warehouses, houses, and apartments. We bridge the gap between property owners and renters/buyers for a hassle-free, secure transaction.
          </p>
          <div className="social-links">
            {/* Instagram Link */}
            <a 
              href="https://www.instagram.com/odoba.realestate?igsh=MTd3NGVkMnZueHNzeA==" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-btn" 
              aria-label="Instagram"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* TikTok Link */}
            <a 
              href="https://tiktok.com/@odoba.real.estate" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-btn" 
              aria-label="TikTok"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>

            {/* WhatsApp Link */}
            <a 
              href="https://wa.me/233248778557" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-btn social-wa" 
              aria-label="WhatsApp"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.116-2.905-6.993-1.876-1.878-4.36-2.911-7.004-2.912-5.442 0-9.869 4.42-9.873 9.864-.001 1.959.516 3.868 1.5 5.58l-.989 3.605 3.692-.969zm10.77-5.076c-.297-.15-1.758-.868-2.031-.967-.272-.099-.47-.15-.668.15-.198.298-.767.967-.94 1.165-.173.199-.347.223-.644.074-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.15-.174.2-.298.3-.496.099-.198.05-.372-.025-.521-.075-.15-.668-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.199 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><button onClick={() => onNavigate('home')}>Home</button></li>
            <li><button onClick={() => onNavigate('catalog')}>Browse Properties</button></li>
            <li><button onClick={() => onNavigate('catalog')}>Properties for Rent</button></li>
            <li><button onClick={() => onNavigate('catalog')}>Properties for Sale</button></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <ul className="contact-info-list">
            <li className="flex">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <a href="tel:0248778557">0248778557</a>
            </li>
            <li className="flex">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M22 2H2v20h20V2z" strokeWidth="2"/>
                <path d="M2 2l10 11L22 2" strokeWidth="2"/>
              </svg>
              <a href="mailto:info@odobarealestate.com">info@odobarealestate.com</a>
            </li>
            <li className="flex">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Accra, Ghana</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-col">
          <h3>Subscribe</h3>
          <p className="newsletter-text">Stay updated on new rooms, shops, and apartments listed in your area.</p>
          <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); e.target.reset(); }}>
            <input type="email" placeholder="Your Email Address" className="form-control" required />
            <button type="submit" className="btn btn-secondary btn-newsletter">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container flex footer-bottom-flex">
          <p>&copy; {new Date().getFullYear()} Odoba Real Estate. All rights reserved.</p>
          <p>Created by joylite</p>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--dark);
          color: var(--white);
          padding: 80px 0 0 0;
          margin-top: auto;
          border-top: 4px solid var(--orange);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2.2fr 1fr 1.2fr 1.6fr;
          gap: 40px;
          padding-bottom: 60px;
        }
        .footer-col h3 {
          font-family: var(--font-heading);
          color: var(--white);
          font-size: 1.2rem;
          margin-bottom: 24px;
          position: relative;
        }
        .footer-col h3::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 35px;
          height: 3px;
          background-color: var(--orange);
        }
        .footer-logo {
          cursor: pointer;
          margin-bottom: 20px;
          display: inline-block;
          background: rgba(255, 255, 255, 0.05);
          padding: 6px;
          border-radius: var(--radius-md);
        }
        .footer-desc {
          font-size: 0.95rem;
          color: var(--gray-muted);
          margin-bottom: 24px;
          max-width: 340px;
        }
        .social-links {
          display: flex;
          gap: 12px;
        }
        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background-color: var(--dark-hover);
          color: var(--white);
          transition: var(--transition);
        }
        .social-btn:hover {
          background-color: var(--orange);
          color: var(--white);
          transform: translateY(-3px);
        }
        .social-btn.social-wa:hover {
          background-color: #25D366;
        }
        .footer-links {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: 12px;
        }
        .footer-links button {
          font-size: 0.95rem;
          color: var(--gray-muted);
          transition: var(--transition);
          text-align: left;
        }
        .footer-links button:hover {
          color: var(--orange);
          padding-left: 6px;
        }
        .contact-info-list {
          list-style: none;
        }
        .contact-info-list li {
          margin-bottom: 16px;
          gap: 12px;
          color: var(--gray-muted);
          font-size: 0.95rem;
        }
        .contact-info-list li svg {
          color: var(--orange);
          flex-shrink: 0;
        }
        .contact-info-list li a:hover {
          color: var(--white);
        }
        .newsletter-text {
          font-size: 0.9rem;
          color: var(--gray-muted);
          margin-bottom: 16px;
        }
        .newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .newsletter-form input {
          background-color: var(--dark-hover);
          border-color: rgba(255, 255, 255, 0.1);
          color: var(--white);
        }
        .newsletter-form input::placeholder {
          color: var(--gray-muted);
        }
        .newsletter-form input:focus {
          border-color: var(--orange);
          box-shadow: 0 0 0 3px rgba(255, 109, 0, 0.2);
        }
        .btn-newsletter {
          width: 100%;
          font-size: 0.95rem;
          padding: 10px;
        }
        .footer-bottom {
          background-color: #0F1319;
          padding: 24px 0;
          font-size: 0.9rem;
          color: var(--gray-muted);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .footer-bottom-flex {
          justify-content: space-between;
        }
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
        }
        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .footer-bottom-flex {
            flex-direction: column;
            gap: 10px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
