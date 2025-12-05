import React, { useState, useEffect } from 'react';
import { MapPin, Bed, Bath, Square, Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const FeaturedProperties = () => {
  const [properties, setProperties] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [favorites, setFavorites] = useState(new Set());

  useEffect(() => {
    // TODO: Connect to the backend API when ready
    // const fetchProperties = async () => {
    //   try {
    //     const response = await fetch('http://localhost:8000/api/home');
    //     const data = await response.json();
    //     setProperties(data.featuredProperties);
    //   } catch (error) {
    //     console.error('Error fetching properties:', error);
    //   }
    // };
    // fetchProperties();

    // Using mock data for now
    const mockProperties = [
      {
        id: 1,
        title: 'Royal Heritage Villa',
        location: 'Rajasthan, Jaipur',
        price: '₹2.5 Cr',
        beds: 4,
        baths: 3,
        area: '2800 sq ft',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&h=300&fit=crop',
        rating: 4.8,
        type: 'Villa'
      },
      {
        id: 2,
        title: 'Modern Luxury Apartment',
        location: 'Mumbai, Bandra',
        price: '₹1.8 Cr',
        beds: 3,
        baths: 2,
        area: '1500 sq ft',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&h=300&fit=crop',
        rating: 4.6,
        type: 'Apartment'
      },
      {
        id: 3,
        title: 'Traditional Haveli',
        location: 'Udaipur, Rajasthan',
        price: '₹3.2 Cr',
        beds: 6,
        baths: 4,
        area: '4200 sq ft',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=300&fit=crop',
        rating: 4.9,
        type: 'Heritage'
      },
      {
        id: 4,
        title: 'Coastal Paradise',
        location: 'Goa, North Goa',
        price: '₹1.2 Cr',
        beds: 3,
        baths: 2,
        area: '1800 sq ft',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=300&fit=crop',
        rating: 4.7,
        type: 'Villa'
      },
      {
        id: 5,
        title: 'Urban Penthouse',
        location: 'Delhi, New Delhi',
        price: '₹4.5 Cr',
        beds: 4,
        baths: 3,
        area: '3200 sq ft',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=300&fit=crop',
        rating: 4.8,
        type: 'Penthouse'
      },
      {
        id: 6,
        title: 'Garden Bungalow',
        location: 'Pune, Koregaon Park',
        price: '₹1.9 Cr',
        beds: 3,
        baths: 2,
        area: '2200 sq ft',
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=300&fit=crop',
        rating: 4.5,
        type: 'Bungalow'
      }
    ];
    setProperties(mockProperties);
  }, []);

  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(properties.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(properties.length / 3)) % Math.ceil(properties.length / 3));
  };

  const getVisibleProperties = () => {
    const start = currentSlide * 3;
    return properties.slice(start, start + 3);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of premium properties that blend modern luxury with traditional Indian architecture
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Properties Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getVisibleProperties().map((property) => (
              <div
                key={property.id}
                className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-orange-100/50 group"
              >
                {/* Property Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <button
                    onClick={() => toggleFavorite(property.id)}
                    className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.has(property.id)
                          ? 'text-red-500 fill-current'
                          : 'text-gray-600'
                      } transition-colors duration-200`}
                    />
                  </button>
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm font-medium rounded-full">
                    {property.type}
                  </div>
                </div>

                {/* Property Details */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors duration-200">
                      {property.title}
                    </h3>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-gray-600">{property.rating}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1 text-orange-500" />
                    <span className="text-sm">{property.location}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Bed className="w-4 h-4 mr-1 text-orange-500" />
                        <span>{property.beds} Beds</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-4 h-4 mr-1 text-orange-500" />
                        <span>{property.baths} Baths</span>
                      </div>
                      <div className="flex items-center">
                        <Square className="w-4 h-4 mr-1 text-orange-500" />
                        <span>{property.area}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-orange-600">
                      {property.price}
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 text-sm font-medium shadow-md">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {properties.length > 3 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all duration-200 border border-orange-100/50"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all duration-200 border border-orange-100/50"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </>
          )}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl hover:from-orange-600 hover:to-red-700 transition-all duration-200 text-lg font-medium shadow-lg transform hover:scale-105">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;