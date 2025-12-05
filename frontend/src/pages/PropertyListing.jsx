import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import PropertyCard from '../components/PropertyCard';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import Footer from '../components/Footer';
import { Loader2 } from 'lucide-react';

const PropertyListing = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ type: '', state: '', priceRange: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const propertiesPerPage = 12;

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    applyFiltersAndSearch();
  }, [properties, filters, searchTerm]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/properties');
      // const data = await response.json();
      // setProperties(data.properties);
      
      // Using mock data for now
      const mockProperties = [
        {
          id: 1,
          title: 'Royal Heritage Villa',
          location: 'Jaipur',
          state: 'Rajasthan',
          price: '₹2.5 Cr',
          beds: 4,
          baths: 3,
          area: '2800 sq ft',
          image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&h=300&fit=crop',
          rating: 4.8,
          type: 'Villa',
          status: 'For Sale'
        },
        {
          id: 2,
          title: 'Modern Luxury Apartment',
          location: 'Bandra',
          state: 'Maharashtra',
          price: '₹1.8 Cr',
          beds: 3,
          baths: 2,
          area: '1500 sq ft',
          image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&h=300&fit=crop',
          rating: 4.6,
          type: 'Apartment',
          status: 'For Sale'
        },
        {
          id: 3,
          title: 'Traditional Haveli',
          location: 'Udaipur',
          state: 'Rajasthan',
          price: '₹3.2 Cr',
          beds: 6,
          baths: 4,
          area: '4200 sq ft',
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=300&fit=crop',
          rating: 4.9,
          type: 'Heritage',
          status: 'For Sale'
        },
        {
          id: 4,
          title: 'Coastal Paradise',
          location: 'North Goa',
          state: 'Goa',
          price: '₹1.2 Cr',
          beds: 3,
          baths: 2,
          area: '1800 sq ft',
          image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=300&fit=crop',
          rating: 4.7,
          type: 'Villa',
          status: 'For Rent'
        },
        {
          id: 5,
          title: 'Urban Penthouse',
          location: 'New Delhi',
          state: 'Delhi',
          price: '₹4.5 Cr',
          beds: 4,
          baths: 3,
          area: '3200 sq ft',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=300&fit=crop',
          rating: 4.8,
          type: 'Penthouse',
          status: 'For Sale'
        },
        {
          id: 6,
          title: 'Garden Bungalow',
          location: 'Koregaon Park',
          state: 'Maharashtra',
          price: '₹1.9 Cr',
          beds: 3,
          baths: 2,
          area: '2200 sq ft',
          image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=300&fit=crop',
          rating: 4.5,
          type: 'Bungalow',
          status: 'For Sale'
        },
        {
          id: 7,
          title: 'Luxury Studio',
          location: 'Bangalore',
          state: 'Karnataka',
          price: '₹65 Lakh',
          beds: 1,
          baths: 1,
          area: '800 sq ft',
          image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=300&fit=crop',
          rating: 4.3,
          type: 'Studio',
          status: 'For Rent'
        },
        {
          id: 8,
          title: 'Duplex Home',
          location: 'Hyderabad',
          state: 'Telangana',
          price: '₹1.5 Cr',
          beds: 4,
          baths: 3,
          area: '2400 sq ft',
          image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=500&h=300&fit=crop',
          rating: 4.4,
          type: 'Duplex',
          status: 'For Sale'
        },
        {
          id: 9,
          title: 'Seaside Villa',
          location: 'Chennai',
          state: 'Tamil Nadu',
          price: '₹2.8 Cr',
          beds: 5,
          baths: 4,
          area: '3500 sq ft',
          image: 'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=500&h=300&fit=crop',
          rating: 4.7,
          type: 'Villa',
          status: 'For Sale'
        },
        {
          id: 10,
          title: 'Mountain Retreat',
          location: 'Shimla',
          state: 'Himachal Pradesh',
          price: '₹95 Lakh',
          beds: 3,
          baths: 2,
          area: '1600 sq ft',
          image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=300&fit=crop',
          rating: 4.6,
          type: 'Villa',
          status: 'For Sale'
        },
        {
          id: 11,
          title: 'City Center Apartment',
          location: 'Kolkata',
          state: 'West Bengal',
          price: '₹85 Lakh',
          beds: 2,
          baths: 2,
          area: '1200 sq ft',
          image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&h=300&fit=crop',
          rating: 4.2,
          type: 'Apartment',
          status: 'For Rent'
        },
        {
          id: 12,
          title: 'Heritage Palace',
          location: 'Mysore',
          state: 'Karnataka',
          price: '₹8.5 Cr',
          beds: 8,
          baths: 6,
          area: '6000 sq ft',
          image: 'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=500&h=300&fit=crop',
          rating: 4.9,
          type: 'Heritage',
          status: 'For Sale'
        }
      ];
      
      setTimeout(() => {
        setProperties(mockProperties);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  const applyFiltersAndSearch = () => {
    let filtered = properties;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((property) =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.state.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (filters.type) {
      filtered = filtered.filter((property) => property.type === filters.type);
    }

    // Apply state filter
    if (filters.state) {
      filtered = filtered.filter((property) => property.state === filters.state);
    }

    // Apply price range filter
    if (filters.priceRange) {
      filtered = filtered.filter((property) => {
        const price = parseFloat(property.price.replace(/[^0-9.]/g, ''));
        switch (filters.priceRange) {
          case 'Under ₹50 Lakh':
            return price < 0.5;
          case '₹50 Lakh - ₹1 Cr':
            return price >= 0.5 && price <= 1;
          case '₹1 Cr - ₹2 Cr':
            return price > 1 && price <= 2;
          case '₹2 Cr - ₹5 Cr':
            return price > 2 && price <= 5;
          case 'Above ₹5 Cr':
            return price > 5;
          default:
            return true;
        }
      });
    }

    setFilteredProperties(filtered);
    setCurrentPage(1);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleViewDetails = (propertyId) => {
    // TODO: Navigate to property details page
    console.log('View details for property:', propertyId);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate pagination
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  const startIndex = (currentPage - 1) * propertiesPerPage;
  const currentProperties = filteredProperties.slice(startIndex, startIndex + propertiesPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
            Property Listings
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover your perfect property from our extensive collection of premium homes across India
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Bar */}
        <FilterBar onFilter={handleFilter} onSearch={handleSearch} />

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-orange-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading properties...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Properties Grid */}
            {currentProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {currentProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-8 max-w-md mx-auto">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    No Properties Found
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search criteria or filters to find more properties.
                  </p>
                </div>
              </div>
            )}

            {/* Pagination */}
            {filteredProperties.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalProperties={filteredProperties.length}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default PropertyListing;