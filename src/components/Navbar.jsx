import React, { useState } from 'react';
import Logo from './Logo';

const Navbar = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-logo" onClick={() => handleNavClick('home')}>
          <Logo width={140} height={60} />
        </div>

        {/* Mobile Toggle */}
        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            {isOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Navigation Links */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <button 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${currentPage === 'catalog' ? 'active' : ''}`}
            onClick={() => handleNavClick('catalog')}
          >
            Browse Properties
          </button>
          
          <div className="nav-actions">
            <a 
              href="https://wa.me/233248778557" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary btn-nav-contact"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Chat Agent
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .navbar {
          background-color: var(--white);
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid var(--gray-border);
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 80px;
        }
        .nav-logo {
          cursor: pointer;
          display: flex;
          align-items: center;
        }
        .nav-toggle {
          display: none;
          color: var(--blue-dark);
        }
        .nav-menu {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .nav-link {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1rem;
          color: var(--gray-text);
          padding: 8px 4px;
          border-bottom: 2px solid transparent;
          transition: var(--transition);
        }
        .nav-link:hover, .nav-link.active {
          color: var(--blue);
          border-bottom-color: var(--orange);
        }
        .btn-nav-contact {
          font-size: 0.9rem;
          padding: 10px 18px;
        }
        @media (max-width: 768px) {
          .nav-toggle {
            display: block;
          }
          .nav-menu {
            position: absolute;
            top: 80px;
            left: 0;
            right: 0;
            background-color: var(--white);
            flex-direction: column;
            gap: 20px;
            padding: 24px;
            box-shadow: var(--shadow-md);
            border-top: 1px solid var(--gray-border);
            transform: translateY(-110%);
            opacity: 0;
            pointer-events: none;
            transition: var(--transition);
          }
          .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }
          .nav-link {
            width: 100%;
            text-align: center;
            padding: 12px 0;
          }
          .nav-actions {
            width: 100%;
            display: flex;
            justify-content: center;
          }
          .btn-nav-contact {
            width: 100%;
            max-width: 280px;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
