import React, { useState, useEffect } from 'react';
import { Home, Calendar, MapPin, Clock, CheckCircle, XCircle, Eye, Download, Filter, Search } from 'lucide-react';

const BookingsList = ({ userId }) => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, [userId]);

  useEffect(() => {
    filterBookings();
  }, [bookings, filterStatus, searchTerm]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/user/${userId}/bookings`);
      // const data = await response.json();
      // setBookings(data.bookings);
      
      // Using mock data for now
      const mockBookings = [
        {
          id: 'BK001',
          propertyId: 1,
          propertyTitle: 'Royal Heritage Villa',
          propertyImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=300&h=200&fit=crop',
          location: 'Jaipur, Rajasthan',
          bookingDate: '2024-01-15T10:30:00Z',
          visitDate: '2024-01-25T14:00:00Z',
          status: 'confirmed',
          amount: '₹50,000',
          paymentType: 'token',
          agent: {
            name: 'Raj Kumar',
            phone: '+91 98765 43210'
          },
          notes: 'Interested in the heritage property with modern amenities'
        },
        {
          id: 'BK002',
          propertyId: 2,
          propertyTitle: 'Modern Luxury Apartment',
          propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300&h=200&fit=crop',
          location: 'Mumbai, Maharashtra',
          bookingDate: '2024-01-18T15:45:00Z',
          visitDate: '2024-01-28T11:00:00Z',
          status: 'pending',
          amount: '₹75,000',
          paymentType: 'partial',
          agent: {
            name: 'Priya Sharma',
            phone: '+91 87654 32109'
          },
          notes: 'Looking for a 3 BHK apartment with good connectivity'
        },
        {
          id: 'BK003',
          propertyId: 3,
          propertyTitle: 'Traditional Haveli',
          propertyImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300&h=200&fit=crop',
          location: 'Udaipur, Rajasthan',
          bookingDate: '2024-01-10T09:15:00Z',
          visitDate: '2024-01-20T16:30:00Z',
          status: 'completed',
          amount: '₹3,20,00,000',
          paymentType: 'full',
          agent: {
            name: 'Anil Gupta',
            phone: '+91 76543 21098'
          },
          notes: 'Heritage property purchase completed successfully'
        },
        {
          id: 'BK004',
          propertyId: 4,
          propertyTitle: 'Urban Penthouse',
          propertyImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=300&h=200&fit=crop',
          location: 'Delhi, Delhi',
          bookingDate: '2024-01-20T14:20:00Z',
          visitDate: '2024-01-30T10:00:00Z',
          status: 'cancelled',
          amount: '₹1,00,000',
          paymentType: 'token',
          agent: {
            name: 'Sunita Verma',
            phone: '+91 65432 10987'
          },
          notes: 'Booking cancelled due to financing issues'
        }
      ];
      
      setTimeout(() => {
        setBookings(mockBookings);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setLoading(false);
    }
  };

  const filterBookings = () => {
    let filtered = bookings;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((booking) =>
        booking.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((booking) => booking.status === filterStatus);
    }

    setFilteredBookings(filtered);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleViewDetails = (bookingId) => {
    // TODO: Navigate to booking details or open modal
    console.log('View booking details:', bookingId);
  };

  const handleDownloadReceipt = (bookingId) => {
    // TODO: Download booking receipt
    alert('Receipt download functionality will be implemented');
  };

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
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
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
            My Bookings
          </h2>
          <p className="text-gray-600">Track your property bookings and visit schedules</p>
        </div>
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
              placeholder="Search bookings by property or booking ID..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
            />
          </div>
          
          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-orange-50 transition-colors duration-200 text-gray-700"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bookings Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-xl border border-green-100">
          <div className="text-lg font-bold text-green-600">{bookings.filter(b => b.status === 'confirmed').length}</div>
          <div className="text-sm text-gray-600">Confirmed</div>
        </div>
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border border-yellow-100">
          <div className="text-lg font-bold text-yellow-600">{bookings.filter(b => b.status === 'pending').length}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
          <div className="text-lg font-bold text-blue-600">{bookings.filter(b => b.status === 'completed').length}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-xl border border-red-100">
          <div className="text-lg font-bold text-red-600">{bookings.filter(b => b.status === 'cancelled').length}</div>
          <div className="text-sm text-gray-600">Cancelled</div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="flex items-center space-x-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100 hover:shadow-md transition-all duration-200"
            >
              {/* Property Image */}
              <div className="flex-shrink-0">
                <img
                  src={booking.propertyImage}
                  alt={booking.propertyTitle}
                  className="w-20 h-16 object-cover rounded-lg"
                />
              </div>
              
              {/* Booking Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 truncate">
                      {booking.propertyTitle}
                    </h3>
                    <div className="flex items-center text-gray-600 mt-1">
                      <MapPin className="w-4 h-4 mr-1 text-orange-500" />
                      <span className="text-sm">{booking.location}</span>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-orange-500" />
                        <span>Booked: {formatDate(booking.bookingDate)}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-orange-500" />
                        <span>Visit: {formatDate(booking.visitDate)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-bold text-orange-600">
                      {booking.amount}
                    </div>
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      <span className="capitalize">{booking.status}</span>
                    </div>
                  </div>
                </div>
                
                {/* Booking Details */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-orange-200">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Booking ID:</span> {booking.id} • 
                    <span className="font-medium">Agent:</span> {booking.agent.name} ({booking.agent.phone})
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleViewDetails(booking.id)}
                      className="flex items-center space-x-1 px-3 py-1 bg-white text-orange-600 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors duration-200 text-sm"
                    >
                      <Eye className="w-3 h-3" />
                      <span>View</span>
                    </button>
                    
                    {(booking.status === 'confirmed' || booking.status === 'completed') && (
                      <button
                        onClick={() => handleDownloadReceipt(booking.id)}
                        className="flex items-center space-x-1 px-3 py-1 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-200 text-sm"
                      >
                        <Download className="w-3 h-3" />
                        <span>Receipt</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 max-w-md mx-auto">
              <Home className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                No Bookings Found
              </h3>
              <p className="text-gray-600">
                You haven't made any property bookings yet. Start browsing our premium properties to make your first booking.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingsList;