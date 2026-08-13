import React from 'react';

const Logo = ({ width = 160, height = 75, className = '' }) => {
  return (
    <img 
      src="/logo.png" 
      alt="Odoba Real Estate Logo" 
      style={{ 
        width: width, 
        height: height, 
        objectFit: 'contain',
        display: 'block'
      }} 
      className={className} 
    />
  );
};

export default Logo;
