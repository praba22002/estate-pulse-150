import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProfileDetails from '../components/ProfileDetails';
import BookingsList from '../components/BookingsList';
import TransactionHistory from '../components/TransactionHistory';
import Footer from '../components/Footer';
import { User, Home, CreditCard, Settings, ArrowLeft, Loader2 } from 'lucide-react';

const UserProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetchUserData();
  }, [id]);

  const fetchUserData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/user/${id}`);
      // if (!response.ok) {
      //   throw new Error('User not found');
      // }
      // const data = await response.json();
      // setUser(data.user);
      
      // Using mock data for now
      const mockUser = {
        id: id,
        firstName: 'Arjun',
        lastName: 'Patel',
        email: 'arjun.patel@email.com',
        phone: '9876543210',
        address: '123, Royal Gardens, Near City Mall',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380001',
        dateOfBirth: '1985-06-15',
        occupation: 'Business Owner',
        annualIncome: '₹15-25 Lakh',
        createdAt: '2024-01-05T12:00:00Z',
        totalBookings: 4,
        activeBookings: 2,
        totalSpent: '4,45,000',
        wishlistCount: 8,
        profilePicture: null,
        isVerified: true,
        lastLogin: '2024-01-25T10:30:00Z'
      };
      
      setTimeout(() => {
        setUser(mockUser);
        setLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (profileData) => {
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/user/${id}`, {
      //   method: 'PUT',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(profileData),
      // });
      // 
      // if (!response.ok) {
      //   throw new Error('Failed to update profile');
      // }
      // 
      // const result = await response.json();
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update local user state
      setUser(prev => ({
        ...prev,
        ...profileData
      }));
      
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile Details', icon: User },
    { id: 'bookings', label: 'My Bookings', icon: Home },
    { id: 'transactions', label: 'Transactions', icon: CreditCard }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-orange-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-8 max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile Not Found</h2>
              <p className="text-gray-600 mb-6">{error}</p>
              <Link
                to="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center text-orange-600 hover:text-orange-700 transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
            My Profile
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manage your account, bookings, and transaction history
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-2">
            <nav className="flex space-x-1">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-200 font-medium ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-orange-50 hover:text-orange-700'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'profile' && (
            <ProfileDetails 
              user={user} 
              onUpdateProfile={handleUpdateProfile} 
            />
          )}
          
          {activeTab === 'bookings' && (
            <BookingsList userId={user.id} />
          )}
          
          {activeTab === 'transactions' && (
            <TransactionHistory userId={user.id} />
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/properties"
                className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100 hover:shadow-md transition-all duration-200 group"
              >
                <div className="p-2 bg-blue-500 text-white rounded-lg group-hover:scale-110 transition-transform duration-200">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-gray-800">Browse Properties</div>
                  <div className="text-sm text-gray-600">Find your next home</div>
                </div>
              </Link>
              
              <button className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl border border-green-100 hover:shadow-md transition-all duration-200 group">
                <div className="p-2 bg-green-500 text-white rounded-lg group-hover:scale-110 transition-transform duration-200">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-gray-800">Account Settings</div>
                  <div className="text-sm text-gray-600">Manage preferences</div>
                </div>
              </button>
              
              <button className="flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-100 hover:shadow-md transition-all duration-200 group">
                <div className="p-2 bg-purple-500 text-white rounded-lg group-hover:scale-110 transition-transform duration-200">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-gray-800">Payment Methods</div>
                  <div className="text-sm text-gray-600">Manage payments</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserProfile;