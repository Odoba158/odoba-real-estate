import React, { useContext, useState } from 'react';
import { PropertyContext } from '../context/PropertyContext';

const AdminDashboard = () => {
  const { 
    properties, 
    inquiries, 
    addProperty, 
    updateProperty, 
    deleteProperty, 
    deleteInquiry 
  } = useContext(PropertyContext);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('listings'); // 'listings' or 'inquiries'
  const [searchQuery, setSearchQuery] = useState('');

  const [showFormModal, setShowFormModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Room');
  const [formStatus, setFormStatus] = useState('Rent');
  const [formPrice, setFormPrice] = useState('');
  const [formPricePeriod, setFormPricePeriod] = useState('month');
  const [formLocation, setFormLocation] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);
  const [formImages, setFormImages] = useState([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  
  const [specSize, setSpecSize] = useState('');
  const [specBedrooms, setSpecBedrooms] = useState('');
  const [specBathrooms, setSpecBathrooms] = useState('');
  const [specWater, setSpecWater] = useState('');
  const [specExtra, setSpecExtra] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === 'odoba123') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid passcode. Please try again.');
    }
  };

  const openAddModal = () => {
    setEditingProperty(null);
    setFormTitle('');
    setFormCategory('Room');
    setFormStatus('Rent');
    setFormPrice('');
    setFormPricePeriod('month');
    setFormLocation('');
    setFormDescription('');
    setFormFeatured(false);
    setFormImages([]);
    setImageUrlInput('');
    setSpecSize('');
    setSpecBedrooms('');
    setSpecBathrooms('');
    setSpecWater('');
    setSpecExtra('');
    setShowFormModal(true);
  };

  const openEditModal = (prop) => {
    setEditingProperty(prop);
    setFormTitle(prop.title);
    setFormCategory(prop.category);
    setFormStatus(prop.status);
    setFormPrice(prop.price);
    setFormPricePeriod(prop.pricePeriod || 'month');
    setFormLocation(prop.location);
    setFormDescription(prop.description);
    setFormFeatured(prop.featured || false);
    setFormImages(prop.images || []);
    setImageUrlInput('');
    setSpecSize(prop.details?.size || '');
    setSpecBedrooms(prop.details?.bedrooms || '');
    setSpecBathrooms(prop.details?.bathrooms || '');
    setSpecWater(prop.details?.water || '');
    setSpecExtra(prop.details?.extra || '');
    setShowFormModal(true);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormImages(prev => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const addImageUrl = () => {
    if (imageUrlInput.trim()) {
      setFormImages(prev => [...prev, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const removeFormImage = (indexToRemove) => {
    setFormImages(formImages.filter((_, idx) => idx !== indexToRemove));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const details = {};
    if (specSize) details.size = specSize;
    if (specBedrooms) details.bedrooms = specBedrooms;
    if (specBathrooms) details.bathrooms = specBathrooms;
    if (specWater) details.water = specWater;
    if (specExtra) details.extra = specExtra;

    const propertyData = {
      title: formTitle,
      category: formCategory,
      status: formStatus,
      price: parseFloat(formPrice),
      pricePeriod: formStatus === 'Rent' ? formPricePeriod : 'total',
      location: formLocation,
      description: formDescription,
      featured: formFeatured,
      images: formImages,
      details
    };

    if (editingProperty) {
      updateProperty(editingProperty.id, propertyData);
      alert('Property listing updated successfully!');
    } else {
      addProperty(propertyData);
      alert('New property listing created successfully!');
    }

    setShowFormModal(false);
  };

  const totalListings = properties.length;
  const totalRent = properties.filter(p => p.status === 'Rent').length;
  const totalSale = properties.filter(p => p.status === 'Sale').length;
  const totalFeatured = properties.filter(p => p.featured).length;

  const adminFilteredProps = properties.filter(p => {
    const q = searchQuery.toLowerCase();
    return p.title.toLowerCase().includes(q) || 
           p.location.toLowerCase().includes(q) || 
           p.category.toLowerCase().includes(q);
  });

  if (!isAuthenticated) {
    return (
      <div className="admin-login-container">
        <div className="login-card animate-fade">
          <div className="login-logo-wrap">
            <h2 className="login-logo">Odoba Admin Gate</h2>
            <p>Access is restricted to authorized real estate agents.</p>
          </div>
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="admin-passcode">Enter Admin Passcode</label>
              <input 
                type="password" 
                id="admin-passcode" 
                className="form-control" 
                placeholder="default is odoba123" 
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required 
              />
            </div>
            {authError && <p className="error-msg">{authError}</p>}
            <button type="submit" className="btn btn-primary btn-login">
              Authenticate
            </button>
          </form>
        </div>
        <style>{`
          .admin-login-container {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 70vh;
            background-color: var(--gray-light);
            padding: 24px;
          }
          .login-card {
            background-color: var(--white);
            border-radius: var(--radius-lg);
            padding: 40px;
            box-shadow: var(--shadow-lg);
            max-width: 420px;
            width: 100%;
            border: 1px solid var(--gray-border);
          }
          .login-logo-wrap {
            text-align: center;
            margin-bottom: 30px;
          }
          .login-logo {
            font-size: 1.8rem;
            color: var(--blue-dark);
            font-family: var(--font-heading);
            margin-bottom: 8px;
          }
          .login-logo-wrap p {
            font-size: 0.9rem;
            color: var(--gray-text);
          }
          .error-msg {
            color: #C53030;
            font-size: 0.85rem;
            margin-top: -12px;
            margin-bottom: 16px;
            font-weight: 600;
          }
          .btn-login {
            width: 100%;
            height: 48px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      <div className="dashboard-header">
        <div className="container header-flex flex">
          <div>
            <h1>Admin <span>Dashboard</span></h1>
            <p>Welcome back, Odoba Agent! Manage your property marketplace inventory.</p>
          </div>
          <button className="btn btn-outline" onClick={() => setIsAuthenticated(false)}>Logout</button>
        </div>
      </div>

      <div className="container dashboard-layout">
        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Properties</span>
            <h2 className="stat-number">{totalListings}</h2>
          </div>
          <div className="stat-card">
            <span className="stat-label">For Rent Listings</span>
            <h2 className="stat-number">{totalRent}</h2>
          </div>
          <div className="stat-card">
            <span className="stat-label">For Sale Listings</span>
            <h2 className="stat-number">{totalSale}</h2>
          </div>
          <div className="stat-card">
            <span className="stat-label">Inquiry Logs</span>
            <h2 className="stat-number">{inquiries.length}</h2>
          </div>
        </section>

        <div className="dashboard-tabs flex">
          <button 
            className={`dashboard-tab-btn ${activeTab === 'listings' ? 'active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            Manage Listings ({totalListings})
          </button>
          <button 
            className={`dashboard-tab-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
            onClick={() => setActiveTab('inquiries')}
          >
            Inquiry Logs ({inquiries.length})
          </button>
        </div>

        {activeTab === 'listings' && (
          <div className="listings-management-card">
            <div className="management-controls flex">
              <input 
                type="text" 
                placeholder="Search properties by title, location..." 
                className="form-control admin-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="btn btn-secondary add-listing-btn flex" onClick={openAddModal}>
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add Listing
              </button>
            </div>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Listing Preview</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Price</th>
                    <th>Location</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {adminFilteredProps.length > 0 ? (
                    adminFilteredProps.map(prop => (
                      <tr key={prop.id}>
                        <td>
                          <div className="table-prop-info flex">
                            <img src={prop.images[0]} alt="" className="table-thumb" />
                            <span className="table-title">{prop.title}</span>
                          </div>
                        </td>
                        <td><span className="badge badge-type">{prop.category}</span></td>
                        <td><span className={`badge badge-${prop.status.toLowerCase()}`}>{prop.status}</span></td>
                        <td>
                          <strong>
                            {new Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS', maximumFractionDigits: 0 }).format(prop.price)}
                          </strong>
                          {prop.status === 'Rent' && <span className="admin-table-period">/{prop.pricePeriod}</span>}
                        </td>
                        <td><span className="admin-table-location">{prop.location}</span></td>
                        <td>
                          <span className={`featured-dot ${prop.featured ? 'active' : ''}`}></span>
                          {prop.featured ? 'Yes' : 'No'}
                        </td>
                        <td>
                          <div className="table-actions flex">
                            <button className="table-btn edit-btn" onClick={() => openEditModal(prop)} title="Edit">
                              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                              </svg>
                            </button>
                            <button 
                              className="table-btn delete-btn" 
                              onClick={() => { if(confirm('Delete this listing?')) deleteProperty(prop.id) }} 
                              title="Delete"
                            >
                              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="table-empty">No properties found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="inquiry-logs-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Property Title</th>
                    <th>Client Name</th>
                    <th>Client Phone</th>
                    <th>Message</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.length > 0 ? (
                    inquiries.map(inq => (
                      <tr key={inq.id}>
                        <td><span className="inq-date">{inq.date}</span></td>
                        <td><strong>{inq.propertyName}</strong> <span className="inq-id">({inq.propertyId})</span></td>
                        <td>{inq.clientName}</td>
                        <td><a href={`tel:${inq.clientPhone}`} className="inq-phone">{inq.clientPhone}</a></td>
                        <td><p className="inq-message">{inq.clientMessage}</p></td>
                        <td>
                          <button 
                            className="table-btn delete-btn" 
                            onClick={() => deleteInquiry(inq.id)}
                            title="Delete Log"
                          >
                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="table-empty">No inquiry logs recorded yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showFormModal && (
        <div className="modal-overlay" onClick={() => setShowFormModal(false)}>
          <div className="modal-content admin-form-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowFormModal(false)}>&times;</button>
            
            <h2>{editingProperty ? 'Edit Property Listing' : 'Add New Property Listing'}</h2>
            <p className="modal-intro">Complete details to publish the property on the homepage and catalog.</p>

            <form onSubmit={handleFormSubmit} className="admin-form">
              
              <div className="form-row">
                <div className="form-group flex-1">
                  <label htmlFor="form-title">Property Listing Title *</label>
                  <input 
                    type="text" 
                    id="form-title" 
                    className="form-control" 
                    placeholder="e.g. Spacious Shop Space / Single Bed Self-Contain" 
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="form-grid-3">
                <div className="form-group">
                  <label htmlFor="form-category">Category *</label>
                  <select 
                    id="form-category" 
                    className="form-control"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                  >
                    <option value="Room">Room</option>
                    <option value="Shop">Shop</option>
                    <option value="House">House</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Office">Office</option>
                    <option value="Other">Other Property</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="form-status">Listing Type *</label>
                  <select 
                    id="form-status" 
                    className="form-control"
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                  >
                    <option value="Rent">For Rent</option>
                    <option value="Sale">For Sale</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="form-price">Price (GHS) *</label>
                  <input 
                    type="number" 
                    id="form-price" 
                    className="form-control" 
                    placeholder="e.g. 800" 
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    required 
                  />
                </div>
              </div>

              {formStatus === 'Rent' && (
                <div className="form-group">
                  <label htmlFor="form-period">Price Billing Cycle</label>
                  <select 
                    id="form-period" 
                    className="form-control"
                    value={formPricePeriod}
                    onChange={(e) => setFormPricePeriod(e.target.value)}
                  >
                    <option value="month">Per Month</option>
                    <option value="year">Per Year</option>
                    <option value="total">One-Time Advance</option>
                  </select>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="form-location">Location / Area *</label>
                <input 
                  type="text" 
                  id="form-location" 
                  className="form-control" 
                  placeholder="e.g. East Legon, Accra" 
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="form-desc">Full Property Description *</label>
                <textarea 
                  id="form-desc" 
                  rows="4" 
                  className="form-control" 
                  placeholder="Provide detailed description of facilities, water, lighting, and neighborhood details..." 
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="specs-section">
                <h4>Property Specifications / Details (Optional)</h4>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Property Size (e.g. 50 sqm / 3 plots)</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="e.g. 45 sqm" 
                      value={specSize}
                      onChange={(e) => setSpecSize(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Water Supply details</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="e.g. Ghana Water, 24/7 borehole" 
                      value={specWater}
                      onChange={(e) => setSpecWater(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Bedrooms Count (For residential)</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="e.g. 1 Bedroom / 3 Bedrooms" 
                      value={specBedrooms}
                      onChange={(e) => setSpecBedrooms(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Bathrooms Count (For residential)</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="e.g. 1 Private Washroom" 
                      value={specBathrooms}
                      onChange={(e) => setSpecBathrooms(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="image-uploader-section">
                <h4>Listing Images *</h4>
                
                <div className="image-inputs-flex flex">
                  <div className="file-uploader-box">
                    <label className="file-uploader-label btn btn-outline">
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginRight: '6px' }}>
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21 15 16 10 5 21"/>
                      </svg>
                      Upload from Device
                      <input 
                        type="file" 
                        multiple 
                        accept="image/*" 
                        onChange={handleImageUpload} 
                        style={{ display: 'none' }} 
                      />
                    </label>
                  </div>
                  <span>OR</span>
                  <div className="url-uploader-box flex">
                    <input 
                      type="url" 
                      placeholder="Paste Image URL" 
                      className="form-control" 
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                    />
                    <button type="button" className="btn btn-outline" onClick={addImageUrl}>Add URL</button>
                  </div>
                </div>

                {formImages.length > 0 && (
                  <div className="uploaded-previews-grid">
                    {formImages.map((img, idx) => (
                      <div key={idx} className="preview-thumbnail-card">
                        <img src={img} alt="" />
                        <button type="button" className="remove-preview-btn" onClick={() => removeFormImage(idx)}>&times;</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="featured-checkbox-wrap flex">
                <input 
                  type="checkbox" 
                  id="form-featured" 
                  checked={formFeatured} 
                  onChange={(e) => setFormFeatured(e.target.checked)} 
                />
                <label htmlFor="form-featured">Feature this listing on the homepage</label>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowFormModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-secondary">
                  {editingProperty ? 'Save Changes' : 'Publish Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .admin-dashboard-page {
          background-color: var(--gray-light);
          padding-bottom: 80px;
          min-height: 80vh;
        }
        .dashboard-header {
          background-color: var(--blue-dark);
          color: var(--white);
          padding: 40px 0;
          border-bottom: 2px solid var(--orange);
        }
        .header-flex {
          justify-content: space-between;
        }
        .dashboard-header h1 {
          font-size: 2.2rem;
          margin-bottom: 4px;
        }
        .dashboard-header h1 span {
          color: var(--orange);
        }
        .dashboard-header p {
          font-size: 0.95rem;
          color: var(--gray-muted);
        }

        .dashboard-layout {
          margin-top: 40px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }
        .stat-card {
          background-color: var(--white);
          border: 1px solid var(--gray-border);
          border-radius: var(--radius-md);
          padding: 24px;
          box-shadow: var(--shadow-sm);
          text-align: center;
        }
        .stat-label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--gray-text);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .stat-number {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          color: var(--blue-dark);
          margin-top: 8px;
        }

        .dashboard-tabs {
          border-bottom: 2px solid var(--gray-border);
          margin-bottom: 24px;
          gap: 16px;
        }
        .dashboard-tab-btn {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--gray-text);
          padding: 12px 16px;
          border-bottom: 3px solid transparent;
          transition: var(--transition);
          margin-bottom: -2px;
        }
        .dashboard-tab-btn.active, .dashboard-tab-btn:hover {
          color: var(--blue);
          border-bottom-color: var(--orange);
        }

        .listings-management-card, .inquiry-logs-card {
          background-color: var(--white);
          border: 1px solid var(--gray-border);
          border-radius: var(--radius-md);
          padding: 28px;
          box-shadow: var(--shadow-sm);
        }
        .management-controls {
          justify-content: space-between;
          margin-bottom: 24px;
          gap: 16px;
        }
        .admin-search {
          max-width: 400px;
        }
        .add-listing-btn {
          font-size: 0.95rem;
          padding: 10px 20px;
        }

        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-table th {
          padding: 16px;
          border-bottom: 2px solid var(--gray-border);
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--blue-dark);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          background-color: var(--gray-light);
        }
        .admin-table td {
          padding: 16px;
          border-bottom: 1px solid var(--gray-border);
          font-size: 0.95rem;
          vertical-align: middle;
        }
        .admin-table tr:hover td {
          background-color: rgba(0, 0, 179, 0.01);
        }
        .table-prop-info {
          gap: 12px;
        }
        .table-thumb {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid var(--gray-border);
          flex-shrink: 0;
        }
        .table-title {
          font-weight: 600;
          color: var(--dark);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .admin-table-period {
          font-size: 0.75rem;
          color: var(--gray-text);
        }
        .admin-table-location {
          color: var(--gray-text);
          font-weight: 500;
        }
        .featured-dot {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--gray-muted);
          margin-right: 6px;
        }
        .featured-dot.active {
          background-color: #48BB78;
        }
        
        .table-actions {
          gap: 8px;
        }
        .table-btn {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1.5px solid var(--gray-border);
          color: var(--gray-text);
          transition: var(--transition);
        }
        .edit-btn:hover {
          color: var(--blue);
          border-color: var(--blue);
          background-color: var(--blue-light);
        }
        .delete-btn:hover {
          color: #E53E3E;
          border-color: #E53E3E;
          background-color: #FFF5F5;
        }
        .table-empty {
          text-align: center;
          color: var(--gray-muted);
          padding: 40px !important;
          font-weight: 500;
        }

        .inq-date {
          font-size: 0.85rem;
          color: var(--gray-text);
          font-weight: 500;
        }
        .inq-id {
          font-size: 0.75rem;
          color: var(--gray-muted);
        }
        .inq-phone {
          color: var(--blue);
          font-weight: 600;
        }
        .inq-phone:hover {
          text-decoration: underline;
        }
        .inq-message {
          max-width: 300px;
          font-size: 0.85rem;
          color: var(--gray-text);
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .admin-form-modal {
          max-width: 750px;
        }
        .modal-intro {
          font-size: 0.95rem;
          color: var(--gray-text);
          margin-bottom: 24px;
        }
        .admin-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-row {
          display: flex;
          gap: 20px;
        }
        .flex-1 {
          flex: 1;
        }
        .form-grid-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
        }
        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        
        .specs-section {
          background-color: var(--gray-light);
          padding: 20px;
          border-radius: var(--radius-md);
          border: 1px solid var(--gray-border);
          margin-bottom: 8px;
        }
        .specs-section h4 {
          font-size: 0.95rem;
          color: var(--blue-dark);
          margin-bottom: 16px;
          border-bottom: 1px solid var(--gray-border);
          padding-bottom: 8px;
        }

        .image-uploader-section {
          background-color: var(--gray-light);
          padding: 20px;
          border-radius: var(--radius-md);
          border: 1px solid var(--gray-border);
        }
        .image-uploader-section h4 {
          font-size: 0.95rem;
          color: var(--blue-dark);
          margin-bottom: 16px;
          border-bottom: 1px solid var(--gray-border);
          padding-bottom: 8px;
        }
        .image-inputs-flex {
          gap: 16px;
          margin-bottom: 16px;
        }
        .file-uploader-label {
          padding: 10px 16px;
          font-size: 0.85rem;
          border-radius: var(--radius-sm);
        }
        .url-uploader-box {
          gap: 8px;
          flex-grow: 1;
        }
        .url-uploader-box input {
          font-size: 0.85rem;
        }
        .url-uploader-box button {
          font-size: 0.85rem;
          padding: 0 16px;
          height: 42px;
          border-radius: var(--radius-md);
        }
        .uploaded-previews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
          gap: 12px;
          margin-top: 12px;
        }
        .preview-thumbnail-card {
          height: 80px;
          position: relative;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--gray-border);
        }
        .preview-thumbnail-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .remove-preview-btn {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background-color: rgba(229, 62, 98, 0.9);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          font-weight: bold;
        }

        .featured-checkbox-wrap {
          gap: 10px;
          margin-top: 10px;
        }
        .featured-checkbox-wrap label {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--dark);
        }
        .featured-checkbox-wrap input {
          width: 18px;
          height: 18px;
        }

        @media (max-width: 768px) {
          .management-controls {
            flex-direction: column;
            align-items: flex-start;
          }
          .admin-search {
            width: 100%;
            max-width: none;
          }
          .add-listing-btn {
            width: 100%;
            justify-content: center;
          }
          .form-grid-3, .form-grid-2 {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .image-inputs-flex {
            flex-direction: column;
            align-items: stretch;
          }
          .url-uploader-box {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
