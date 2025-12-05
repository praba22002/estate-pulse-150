import React, { useState } from 'react';
import { MapPin, Bed, Bath, Square, Heart, Star, Eye } from 'lucide-react';

const PropertyCard = ({ property, onViewDetails }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-orange-100/50 group">
      {/* Property Image */}
      <div className="relative overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-200"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite
                ? 'text-red-500 fill-current'
                : 'text-gray-600'
            } transition-colors duration-200`}
          />
        </button>
        <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm font-medium rounded-full">
          {property.type}
        </div>
        <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/70 backdrop-blur-sm text-white text-xs rounded-lg">
          {property.status}
        </div>
      </div>

      {/* Property Details */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors duration-200">
            {property.title}
          </h3>
          {property.rating && (
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm text-gray-600">{property.rating}</span>
            </div>
          )}
        </div>

        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1 text-orange-500" />
          <span className="text-sm">{property.location}, {property.state}</span>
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
          <button
            onClick={() => onViewDetails(property.id)}
            className="flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 text-sm font-medium shadow-md"
          >
            <Eye className="w-4 h-4" />
            <span>View Details</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;