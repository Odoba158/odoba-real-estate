import React, { useState, useEffect } from 'react';
import { PropertyProvider } from './context/PropertyContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import PropertyDetail from './pages/PropertyDetail';
import AdminDashboard from './pages/AdminDashboard';

const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    location: '',
    searchQuery: '',
    selectedPropertyId: null
  });

  // Simple Hash Routing to support secret Admin URL (/#admin)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#admin') {
        setCurrentPage('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#catalog') {
        setCurrentPage('catalog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash.startsWith('#detail/')) {
        const propId = hash.split('/')[1];
        setFilters(prev => ({ ...prev, selectedPropertyId: propId }));
        setCurrentPage('detail');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentPage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    handleHashChange(); // Check hash on load
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page, propId = null) => {
    if (page === 'admin') {
      window.location.hash = 'admin';
    } else if (page === 'catalog') {
      window.location.hash = 'catalog';
    } else if (page === 'detail' && propId) {
      window.location.hash = `detail/${propId}`;
    } else {
      window.location.hash = '';
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            onNavigate={(page) => navigateTo(page)} 
            setFilters={setFilters} 
          />
        );
      case 'catalog':
        return (
          <Catalog 
            filters={filters} 
            setFilters={setFilters} 
            onNavigate={(page, id) => navigateTo(page, id)} 
          />
        );
      case 'detail':
        return (
          <PropertyDetail 
            filters={filters} 
            setFilters={setFilters} 
            onNavigate={(page) => navigateTo(page)} 
          />
        );
      case 'admin':
        return <AdminDashboard />;
      default:
        return (
          <Home 
            onNavigate={(page) => navigateTo(page)} 
            setFilters={setFilters} 
          />
        );
    }
  };

  return (
    <div className="app-container">
      <Navbar currentPage={currentPage} onNavigate={(page) => navigateTo(page)} />
      <div className="main-content">
        {renderPage()}
      </div>
      <Footer onNavigate={(page) => {
        setFilters({
          category: '',
          status: '',
          location: '',
          searchQuery: '',
          selectedPropertyId: null
        });
        navigateTo(page);
      }} />
      
      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main-content {
          flex-grow: 1;
        }
      `}</style>
    </div>
  );
};

const App = () => {
  return (
    <PropertyProvider>
      <AppContent />
    </PropertyProvider>
  );
};

export default App;
