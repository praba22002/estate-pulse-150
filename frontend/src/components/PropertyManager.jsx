import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit, Trash2, Eye, MapPin, Bed, Bath, Square, MoreVertical, CheckCircle, XCircle, Clock } from 'lucide-react';

const PropertyManager = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showActions, setShowActions] = useState(null);

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    filterProperties();
  }, [properties, searchTerm, filterStatus]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/admin/properties');
      // const data = await response.json();
      // setProperties(data.properties);
      
      // Using mock data for now
      const mockProperties = [
        {
          id: 1,
          title: 'Royal Heritage Villa',
          location: 'Jaipur, Rajasthan',
          price: '₹2.5 Cr',
          beds: 4,
          baths: 3,
          area: '2800 sq ft',
          image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=300&h=200&fit=crop',
          type: 'Villa',
          status: 'approved',
          dateAdded: '2024-01-15',
          agent: 'Raj Kumar',
          views: 245,
          inquiries: 12
        },
        {
          id: 2,
          title: 'Modern Luxury Apartment',
          location: 'Mumbai, Maharashtra',
          price: '₹1.8 Cr',
          beds: 3,
          baths: 2,
          area: '1500 sq ft',
          image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300&h=200&fit=crop',
          type: 'Apartment',
          status: 'pending',
          dateAdded: '2024-01-18',
          agent: 'Priya Sharma',
          views: 189,
          inquiries: 8
        },
        {
          id: 3,
          title: 'Traditional Haveli',
          location: 'Udaipur, Rajasthan',
          price: '₹3.2 Cr',
          beds: 6,
          baths: 4,
          area: '4200 sq ft',
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300&h=200&fit=crop',
          type: 'Heritage',
          status: 'approved',
          dateAdded: '2024-01-10',
          agent: 'Anil Gupta',
          views: 312,
          inquiries: 18
        },
        {
          id: 4,
          title: 'Urban Penthouse',
          location: 'Delhi, Delhi',
          price: '₹4.5 Cr',
          beds: 4,
          baths: 3,
          area: '3200 sq ft',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=300&h=200&fit=crop',
          type: 'Penthouse',
          status: 'rejected',
          dateAdded: '2024-01-20',
          agent: 'Sunita Verma',
          views: 78,
          inquiries: 3
        },
        {
          id: 5,
          title: 'Garden Bungalow',
          location: 'Pune, Maharashtra',
          price: '₹1.9 Cr',
          beds: 3,
          baths: 2,
          area: '2200 sq ft',
          image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop',
          type: 'Bungalow',
          status: 'pending',
          dateAdded: '2024-01-22',
          agent: 'Vikram Singh',
          views: 134,
          inquiries: 6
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

  const filterProperties = () => {
    let filtered = properties;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((property) =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.agent.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((property) => property.status === filterStatus);
    }

    setFilteredProperties(filtered);
  };

  const handleStatusUpdate = async (propertyId, newStatus) => {
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/admin/properties/${propertyId}/status`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ status: newStatus }),
      // });
      
      // Update local state
      setProperties(prev => 
        prev.map(property => 
          property.id === propertyId 
            ? { ...property, status: newStatus }
            : property
        )
      );
      
      alert(`Property ${newStatus} successfully!`);
    } catch (error) {
      console.error('Error updating property status:', error);
      alert('Error updating property status');
    }
    setShowActions(null);
  };

  const handleDelete = async (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        // TODO: Connect to the backend API when ready
        // await fetch(`http://localhost:8000/api/admin/properties/${propertyId}`, {
        //   method: 'DELETE',
        // });
        
        // Update local state
        setProperties(prev => prev.filter(property => property.id !== propertyId));
        alert('Property deleted successfully!');
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Error deleting property');
      }
    }
    setShowActions(null);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-teal-100/50 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 bg-gray-100 rounded-xl">
                <div className="w-20 h-16 bg-gray-200 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-teal-100/50 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Property Management
          </h2>
          <p className="text-gray-600">Manage and monitor all property listings</p>
        </div>
        
        <button className="mt-4 md:mt-0 flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 transition-all duration-200 shadow-md">
          <Plus className="w-4 h-4" />
          <span>Add Property</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search properties, locations, or agents..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
            />
          </div>
          
          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-teal-50 transition-colors duration-200 text-gray-700"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="p-4 bg-teal-50 rounded-lg border border-teal-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Properties List */}
      <div className="space-y-4">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <div
              key={property.id}
              className="flex items-center space-x-4 p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl border border-teal-100 hover:shadow-md transition-all duration-200"
            >
              {/* Property Image */}
              <div className="flex-shrink-0">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-20 h-16 object-cover rounded-lg"
                />
              </div>
              
              {/* Property Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 truncate">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-gray-600 mt-1">
                      <MapPin className="w-4 h-4 mr-1 text-teal-500" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Bed className="w-4 h-4 mr-1 text-teal-500" />
                        <span>{property.beds}</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-4 h-4 mr-1 text-teal-500" />
                        <span>{property.baths}</span>
                      </div>
                      <div className="flex items-center">
                        <Square className="w-4 h-4 mr-1 text-teal-500" />
                        <span>{property.area}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xl font-bold text-teal-600">
                      {property.price}
                    </div>
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(property.status)}`}>
                      {getStatusIcon(property.status)}
                      <span className="capitalize">{property.status}</span>
                    </div>
                  </div>
                </div>
                
                {/* Property Stats */}
                <div className="flex items-center space-x-6 mt-3 text-sm text-gray-600">
                  <span>Agent: <span className="font-medium">{property.agent}</span></span>
                  <span>Views: <span className="font-medium">{property.views}</span></span>
                  <span>Inquiries: <span className="font-medium">{property.inquiries}</span></span>
                  <span>Added: <span className="font-medium">{property.dateAdded}</span></span>
                </div>
              </div>
              
              {/* Actions */}
              <div className="relative">
                <button
                  onClick={() => setShowActions(showActions === property.id ? null : property.id)}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white rounded-lg transition-colors duration-200"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>
                
                {showActions === property.id && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                    <div className="py-1">
                      <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>
                      <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <Edit className="w-4 h-4" />
                        <span>Edit Property</span>
                      </button>
                      
                      {property.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(property.id, 'approved')}
                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-green-700 hover:bg-green-50"
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(property.id, 'rejected')}
                            className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4" />
                            <span>Reject</span>
                          </button>
                        </>
                      )}
                      
                      <button
                        onClick={() => handleDelete(property.id)}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 max-w-md mx-auto">
              <Home className="w-12 h-12 text-teal-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                No Properties Found
              </h3>
              <p className="text-gray-600">
                No properties match your current search and filter criteria.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyManager;