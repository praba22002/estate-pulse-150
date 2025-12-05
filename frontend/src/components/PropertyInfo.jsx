import React, { useState } from 'react';
import { MapPin, Bed, Bath, Square, Calendar, FileText, Shield, Award, Home, Users, Car, Wifi, Droplets, Zap, ChevronDown, ChevronUp } from 'lucide-react';

const PropertyInfo = ({ property }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showLandRecords, setShowLandRecords] = useState(false);

  const amenityIcons = {
    'Swimming Pool': Droplets,
    'Gymnasium': Users,
    'Parking': Car,
    'WiFi': Wifi,
    'Power Backup': Zap,
    'Security': Shield,
    'Garden': Home
  };

  const getAmenityIcon = (amenity) => {
    const IconComponent = amenityIcons[amenity] || Home;
    return <IconComponent className="w-5 h-5" />;
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'features', label: 'Features & Amenities' },
    { id: 'location', label: 'Location' },
    { id: 'documents', label: 'Documents' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50">
      {/* Property Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              {property.title}
            </h1>
            <div className="flex items-center text-gray-600 mb-3">
              <MapPin className="w-5 h-5 mr-2 text-orange-500" />
              <span className="text-lg">{property.location}, {property.state}</span>
            </div>
            <div className="flex items-center space-x-6 text-gray-600">
              <div className="flex items-center">
                <Bed className="w-5 h-5 mr-1 text-orange-500" />
                <span>{property.beds} Beds</span>
              </div>
              <div className="flex items-center">
                <Bath className="w-5 h-5 mr-1 text-orange-500" />
                <span>{property.baths} Baths</span>
              </div>
              <div className="flex items-center">
                <Square className="w-5 h-5 mr-1 text-orange-500" />
                <span>{property.area}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
              {property.price}
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm rounded-full">
                {property.type}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                {property.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="px-6">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium transition-colors duration-200 border-b-2 ${
                activeTab === tab.id
                  ? 'text-orange-600 border-orange-600'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Property Description
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {property.description || `This stunning ${property.type.toLowerCase()} offers modern luxury living with traditional Indian architectural elements. Located in the heart of ${property.location}, this property provides easy access to major landmarks while maintaining a peaceful residential atmosphere. The spacious layout and premium finishes make it perfect for families looking for their dream home.`}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-800">Property Highlights</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <Award className="w-4 h-4 mr-2 text-orange-500" />
                    Prime location in {property.location}
                  </li>
                  <li className="flex items-center">
                    <Home className="w-4 h-4 mr-2 text-orange-500" />
                    Ready to move property
                  </li>
                  <li className="flex items-center">
                    <Shield className="w-4 h-4 mr-2 text-orange-500" />
                    Verified ownership documents
                  </li>
                  <li className="flex items-center">
                    <FileText className="w-4 h-4 mr-2 text-orange-500" />
                    Clear title and legal approvals
                  </li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-800">Key Details</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Property ID:</span>
                    <span className="font-medium">PV{property.id.toString().padStart(4, '0')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Year Built:</span>
                    <span className="font-medium">{property.yearBuilt || '2020'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Facing:</span>
                    <span className="font-medium">{property.facing || 'East'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Floors:</span>
                    <span className="font-medium">{property.floors || '2'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features & Amenities Tab */}
        {activeTab === 'features' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Property Amenities
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {(property.amenities || ['Swimming Pool', 'Gymnasium', 'Parking', 'WiFi', 'Power Backup', 'Security', 'Garden', 'Club House']).slice(0, showAllAmenities ? undefined : 8).map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-2 p-3 bg-orange-50 rounded-lg">
                    {getAmenityIcon(amenity)}
                    <span className="text-sm font-medium text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
              {property.amenities && property.amenities.length > 8 && (
                <button
                  onClick={() => setShowAllAmenities(!showAllAmenities)}
                  className="mt-4 flex items-center space-x-1 text-orange-600 hover:text-orange-700 transition-colors duration-200"
                >
                  <span>{showAllAmenities ? 'Show Less' : 'Show More'}</span>
                  {showAllAmenities ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              )}
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Room Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-lg font-medium text-gray-700">Interior Features</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Modular kitchen with premium appliances</li>
                    <li>• Marble flooring in living areas</li>
                    <li>• Designer false ceiling</li>
                    <li>• Premium bathroom fittings</li>
                    <li>• Built-in wardrobes</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-medium text-gray-700">Exterior Features</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Private balconies</li>
                    <li>• Landscaped gardens</li>
                    <li>• Covered parking</li>
                    <li>• 24/7 security</li>
                    <li>• CCTV surveillance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Location Tab */}
        {activeTab === 'location' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Location Highlights
              </h3>
              <p className="text-gray-600 mb-4">
                {property.location} is a prime residential area in {property.state}, known for its excellent connectivity and modern infrastructure.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-gray-700">Nearby Landmarks</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Metro Station</span>
                    <span className="font-medium">0.5 km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Shopping Mall</span>
                    <span className="font-medium">1.2 km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Hospital</span>
                    <span className="font-medium">0.8 km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">School</span>
                    <span className="font-medium">0.3 km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Airport</span>
                    <span className="font-medium">15 km</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-gray-700">Transportation</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="font-medium text-gray-700">Public Transport</div>
                    <div className="text-sm text-gray-600">Excellent bus connectivity</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="font-medium text-gray-700">Road Connectivity</div>
                    <div className="text-sm text-gray-600">Direct access to major highways</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="font-medium text-gray-700">Metro Line</div>
                    <div className="text-sm text-gray-600">Blue Line connectivity</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Legal Documentation
              </h3>
              <p className="text-gray-600 mb-4">
                All property documents have been verified and are legally compliant.
              </p>
            </div>
            
            <div>
              <button
                onClick={() => setShowLandRecords(!showLandRecords)}
                className="flex items-center justify-between w-full p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors duration-200"
              >
                <span className="font-medium text-gray-700">Land Records & Ownership Details</span>
                {showLandRecords ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              
              {showLandRecords && (
                <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Property Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Survey Number:</span>
                          <span className="font-medium">123/4A</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sub-Division:</span>
                          <span className="font-medium">Plot 45</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Land Area:</span>
                          <span className="font-medium">{property.landArea || '2400 sq ft'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Registration Date:</span>
                          <span className="font-medium">{property.registrationDate || '15/06/2020'}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Ownership</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Owner Name:</span>
                          <span className="font-medium">{property.ownerName || 'PropertyVista Developers'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Title Status:</span>
                          <span className="font-medium text-green-600">Clear Title</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Encumbrance:</span>
                          <span className="font-medium text-green-600">No Encumbrance</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Mortgage:</span>
                          <span className="font-medium text-green-600">No Mortgage</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <FileText className="w-6 h-6 text-orange-500" />
                  <h4 className="font-medium text-gray-700">Sale Deed</h4>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Original sale deed with proper registration
                </p>
                <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                  ✓ Verified
                </span>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <Shield className="w-6 h-6 text-orange-500" />
                  <h4 className="font-medium text-gray-700">NOC Documents</h4>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  All necessary NOCs from authorities
                </p>
                <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                  ✓ Verified
                </span>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <Calendar className="w-6 h-6 text-orange-500" />
                  <h4 className="font-medium text-gray-700">Tax Receipts</h4>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Up-to-date property tax payments
                </p>
                <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                  ✓ Verified
                </span>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <Home className="w-6 h-6 text-orange-500" />
                  <h4 className="font-medium text-gray-700">Building Plans</h4>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Approved building plans and permits
                </p>
                <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                  ✓ Verified
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyInfo;