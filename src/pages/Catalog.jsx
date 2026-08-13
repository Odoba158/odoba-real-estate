import React, { useContext, useState, useEffect } from 'react';
import { PropertyContext } from '../context/PropertyContext';
import PropertyCard from '../components/PropertyCard';

const Catalog = ({ filters, setFilters, onNavigate }) => {
  const { properties } = useContext(PropertyContext);
  
  // Local filter states synced with global state
  const [searchQuery, setSearchQuery] = useState(filters.searchQuery || '');
  const [category, setCategory] = useState(filters.category || '');
  const [status, setStatus] = useState(filters.status || '');
  const [location, setLocation] = useState(filters.location || '');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Update local filters if global filters change (e.g. from Home page search)
  useEffect(() => {
    setSearchQuery(filters.searchQuery || '');
    setCategory(filters.category || '');
    setStatus(filters.status || '');
    setLocation(filters.location || '');
  }, [filters]);

  const filteredProperties = properties.filter(prop => {
    // 1. Text Search query (title, description, location)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchTitle = prop.title.toLowerCase().includes(query);
      const matchDesc = prop.description.toLowerCase().includes(query);
      const matchLoc = prop.location.toLowerCase().includes(query);
      if (!matchTitle && !matchDesc && !matchLoc) return false;
    }

    // 2. Category Filter
    if (category && prop.category !== category) return false;

    // 3. Status Filter (Rent vs Sale)
    if (status && prop.status !== status) return false;

    // 4. Location Filter (strict location input match if specified)
    if (location && !prop.location.toLowerCase().includes(location.toLowerCase())) return false;

    // 5. Price Min Filter
    if (minPrice && prop.price < parseFloat(minPrice)) return false;

    // 6. Price Max Filter
    if (maxPrice && prop.price > parseFloat(maxPrice)) return false;

    return true;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setCategory('');
    setStatus('');
    setLocation('');
    setMinPrice('');
    setMaxPrice('');
    setFilters({
      searchQuery: '',
      category: '',
      status: '',
      location: '',
      selectedPropertyId: null
    });
  };

  const handlePropertySelect = (property) => {
    setFilters({
      ...filters,
      selectedPropertyId: property.id
    });
    onNavigate('detail', property.id);
  };

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <div className="container">
          <h1>Browse <span>Properties</span></h1>
          <p>Find the best rooms, shops, and houses listed by Odoba Real Estate.</p>
        </div>
      </div>

      <div className="container catalog-layout">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <div className="sidebar-header">
            <h3>Filter Listings</h3>
            <button className="clear-btn" onClick={clearFilters}>Reset All</button>
          </div>

          {/* Search text */}
          <div className="filter-group">
            <label>Search keyword</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. pool, modern, shop" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Status */}
          <div className="filter-group">
            <label>Listing Status</label>
            <div className="status-toggle-btns">
              <button 
                type="button" 
                className={`status-btn ${status === '' ? 'active' : ''}`}
                onClick={() => setStatus('')}
              >
                All
              </button>
              <button 
                type="button" 
                className={`status-btn ${status === 'Rent' ? 'active' : ''}`}
                onClick={() => setStatus('Rent')}
              >
                For Rent
              </button>
              <button 
                type="button" 
                className={`status-btn ${status === 'Sale' ? 'active' : ''}`}
                onClick={() => setStatus('Sale')}
              >
                For Sale
              </button>
            </div>
          </div>

          {/* Category */}
          <div className="filter-group">
            <label>Property Category</label>
            <select 
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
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

          {/* Location */}
          <div className="filter-group">
            <label>Location / Neighborhood</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. Cantonments, Madina" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <label>Price Range (GHS)</label>
            <div className="price-inputs">
              <input 
                type="number" 
                className="form-control price-input" 
                placeholder="Min" 
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <span>-</span>
              <input 
                type="number" 
                className="form-control price-input" 
                placeholder="Max" 
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>
        </aside>

        {/* Catalog Main Content */}
        <main className="catalog-main">
          {/* Results Summary */}
          <div className="catalog-summary">
            <p className="results-count">
              Found <strong>{filteredProperties.length}</strong> {filteredProperties.length === 1 ? 'property' : 'properties'} matching your filters.
            </p>
          </div>

          {/* Grid list */}
          {filteredProperties.length > 0 ? (
            <div className="catalog-grid">
              {filteredProperties.map(prop => (
                <PropertyCard 
                  key={prop.id} 
                  property={prop} 
                  onSelect={handlePropertySelect} 
                />
              ))}
            </div>
          ) : (
            <div className="no-results-card">
              <svg width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
              <h3>No Properties Found</h3>
              <p>We couldn't find any properties matching your current filter selections. Try clearing your filters or widening your search range.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Reset All Filters</button>
            </div>
          )}
        </main>
      </div>

      <style>{`
        .catalog-header {
          background-color: var(--blue-dark);
          color: var(--white);
          padding: 60px 0;
          text-align: center;
          background-image: linear-gradient(rgba(0, 0, 100, 0.8), var(--blue-dark)), url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80');
          background-size: cover;
          background-position: center;
        }
        .catalog-header h1 {
          font-size: 2.8rem;
          margin-bottom: 8px;
        }
        .catalog-header h1 span {
          color: var(--orange);
        }
        .catalog-header p {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.85);
          max-width: 500px;
          margin: 0 auto;
        }

        .catalog-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 40px;
          padding-top: 60px;
          padding-bottom: 80px;
        }

        /* Sidebar Filter Styles */
        .filters-sidebar {
          background-color: var(--white);
          border: 1px solid var(--gray-border);
          border-radius: var(--radius-md);
          padding: 24px;
          height: fit-content;
          position: sticky;
          top: 100px;
          box-shadow: var(--shadow-sm);
        }
        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 2px solid var(--gray-border);
        }
        .sidebar-header h3 {
          font-size: 1.15rem;
          color: var(--blue-dark);
        }
        .clear-btn {
          font-size: 0.85rem;
          color: var(--orange);
          font-weight: 600;
        }
        .clear-btn:hover {
          color: var(--orange-dark);
          text-decoration: underline;
        }
        .filter-group {
          margin-bottom: 20px;
        }
        .filter-group label {
          display: block;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--dark);
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .status-toggle-btns {
          display: flex;
          border: 1.5px solid var(--gray-border);
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        .status-btn {
          flex: 1;
          padding: 10px 0;
          text-align: center;
          font-size: 0.85rem;
          font-weight: 600;
          background-color: var(--gray-light);
          color: var(--gray-text);
          border-right: 1.5px solid var(--gray-border);
          transition: var(--transition);
        }
        .status-btn:last-child {
          border-right: none;
        }
        .status-btn.active {
          background-color: var(--blue);
          color: var(--white);
        }
        .price-inputs {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .price-input {
          padding: 8px 12px;
        }
        .price-inputs span {
          color: var(--gray-muted);
        }

        /* Catalog Main Area */
        .catalog-main {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .catalog-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--gray-border);
        }
        .results-count {
          font-size: 0.95rem;
          color: var(--gray-text);
        }
        .catalog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 30px;
        }

        /* No Results UI */
        .no-results-card {
          text-align: center;
          padding: 80px 40px;
          background-color: var(--white);
          border: 1px solid var(--gray-border);
          border-radius: var(--radius-md);
          color: var(--gray-text);
          max-width: 500px;
          margin: 40px auto;
        }
        .no-results-card svg {
          color: var(--gray-muted);
          margin-bottom: 20px;
        }
        .no-results-card h3 {
          font-size: 1.5rem;
          color: var(--blue-dark);
          margin-bottom: 12px;
        }
        .no-results-card p {
          font-size: 0.95rem;
          margin-bottom: 24px;
        }

        @media (max-width: 992px) {
          .catalog-layout {
            grid-template-columns: 1fr;
          }
          .filters-sidebar {
            position: relative;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Catalog;
