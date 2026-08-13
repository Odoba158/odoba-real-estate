import React, { createContext, useState, useEffect } from 'react';

export const PropertyContext = createContext();

const DEFAULT_PROPERTIES = [
  {
    id: 'prop-1',
    title: 'Modern Retail Shop Space',
    description: 'Highly visible retail shop space located in the heart of the business district. Perfect for a boutique, pharmacy, or convenience store. Features glass double doors, modern lighting, and a private restroom. Ample parking for customers.',
    category: 'Shop',
    status: 'Rent',
    price: 1500,
    pricePeriod: 'month',
    location: 'East Legon, Accra',
    images: [
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
    ],
    details: {
      size: '45 sqm',
      floors: 'Ground Floor',
      parking: 'Yes, Shared',
      electricity: 'Prepaid Meter'
    },
    featured: true,
    createdAt: '2026-08-01'
  },
  {
    id: 'prop-2',
    title: 'Luxury 4-Bedroom Family Villa',
    description: 'Stunning modern villa with 4 spacious bedrooms, a swimming pool, and a beautifully landscaped garden. Features a fully-fitted kitchen, spacious living room, boys quarters, and high-security electric fencing.',
    category: 'House',
    status: 'Sale',
    price: 320000,
    pricePeriod: 'total',
    location: 'Airport Residential Area, Accra',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    details: {
      size: '350 sqm',
      bedrooms: '4 Bedrooms',
      bathrooms: '4.5 Bathrooms',
      parking: '4 Cars',
      pool: 'Yes'
    },
    featured: true,
    createdAt: '2026-08-05'
  },
  {
    id: 'prop-3',
    title: 'Cozy Single Room Self-Contain',
    description: 'Perfect for young professionals or students. A newly built single room self-contain with a private modern kitchen, washroom, and balcony. Located in a secure gated compound with water flowing 24/7.',
    category: 'Room',
    status: 'Rent',
    price: 450,
    pricePeriod: 'month',
    location: 'Madina, Accra',
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
    ],
    details: {
      size: '22 sqm',
      bedrooms: '1 Bedroom',
      bathrooms: '1 Bathroom',
      kitchen: 'Private Kitchen',
      water: 'Yes, Borehole & Ghana Water'
    },
    featured: true,
    createdAt: '2026-08-08'
  },
  {
    id: 'prop-4',
    title: 'Modern 2-Bedroom Apartment',
    description: 'Fully furnished 2-bedroom executive apartment. High-speed Wi-Fi, smart TV, standby generator, and 24/7 onsite security. Located close to restaurants, malls, and supermarkets. Ideal for short stays or long-term rent.',
    category: 'Apartment',
    status: 'Rent',
    price: 1200,
    pricePeriod: 'month',
    location: 'Cantonments, Accra',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80'
    ],
    details: {
      size: '95 sqm',
      bedrooms: '2 Bedrooms',
      bathrooms: '2 Bathrooms',
      generator: 'Automatic Standby',
      security: '24/7 Security Guards'
    },
    featured: false,
    createdAt: '2026-08-10'
  },
  {
    id: 'prop-5',
    title: 'Prime Office Space / Business Suite',
    description: 'Corporate office space ready for occupancy. Partitioned into a reception area, main open office, conference room, and manager\'s office. Features high-speed internet, central air conditioning, and fire exits.',
    category: 'Office',
    status: 'Rent',
    price: 2200,
    pricePeriod: 'month',
    location: 'Ridge, Accra',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80'
    ],
    details: {
      size: '120 sqm',
      ac: 'Central AC System',
      elevator: 'Yes, Multi-passenger',
      parking: 'Reserved Underground'
    },
    featured: false,
    createdAt: '2026-08-11'
  },
  {
    id: 'prop-6',
    title: 'Spacious Commercial Warehouse',
    description: 'Industrial warehouse suitable for storage, light manufacturing, or distribution center. Includes high ceilings, secure loading docks, a dedicated office area, and heavy duty vehicle turning space.',
    category: 'Other',
    status: 'Sale',
    price: 450000,
    pricePeriod: 'total',
    location: 'Spintex Road, Accra',
    images: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
    ],
    details: {
      size: '800 sqm',
      ceilingHeight: '8 meters',
      powerSupply: '3-Phase Electricity',
      security: 'Gated & Fenced'
    },
    featured: false,
    createdAt: '2026-08-12'
  }
];

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState(() => {
    const saved = localStorage.getItem('odoba_properties');
    return saved ? JSON.parse(saved) : DEFAULT_PROPERTIES;
  });

  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('odoba_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('odoba_properties', JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem('odoba_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  // CRUD Operations
  const addProperty = (property) => {
    const newProp = {
      ...property,
      id: `prop-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      price: parseFloat(property.price),
      featured: property.featured || false,
      images: property.images.length > 0 ? property.images : [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
      ]
    };
    setProperties([newProp, ...properties]);
  };

  const updateProperty = (id, updatedData) => {
    setProperties(properties.map(p => {
      if (p.id === id) {
        return {
          ...p,
          ...updatedData,
          price: parseFloat(updatedData.price),
          images: updatedData.images.length > 0 ? updatedData.images : p.images
        };
      }
      return p;
    }));
  };

  const deleteProperty = (id) => {
    setProperties(properties.filter(p => p.id !== id));
  };

  const addInquiry = (inquiry) => {
    const newInquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      date: new Date().toLocaleDateString()
    };
    setInquiries([newInquiry, ...inquiries]);
  };

  const deleteInquiry = (id) => {
    setInquiries(inquiries.filter(i => i.id !== id));
  };

  return (
    <PropertyContext.Provider value={{
      properties,
      inquiries,
      addProperty,
      updateProperty,
      deleteProperty,
      addInquiry,
      deleteInquiry
    }}>
      {children}
    </PropertyContext.Provider>
  );
};
