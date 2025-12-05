import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ImageCarousel from '../components/ImageCarousel';
import PropertyInfo from '../components/PropertyInfo';
import BookingForm from '../components/BookingForm';
import Footer from '../components/Footer';
import { Loader2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPropertyDetails();
  }, [id]);

  const fetchPropertyDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/properties/${id}`);
      // if (!response.ok) {
      //   throw new Error('Property not found');
      // }
      // const data = await response.json();
      // setProperty(data.property);
      
      // Using mock data for now
      const mockProperties = {
        1: {
          id: 1,
          title: 'Royal Heritage Villa',
          location: 'Jaipur',
          state: 'Rajasthan',
          price: '₹2.5 Cr',
          beds: 4,
          baths: 3,
          area: '2800 sq ft',
          images: [
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop'
          ],
          rating: 4.8,
          type: 'Villa',
          status: 'For Sale',
          description: 'This magnificent heritage villa combines traditional Rajasthani architecture with modern amenities. Located in the heart of Jaipur, it offers stunning views and premium living spaces perfect for luxury lifestyle.',
          amenities: ['Swimming Pool', 'Gymnasium', 'Parking', 'WiFi', 'Power Backup', 'Security', 'Garden', 'Club House', 'Tennis Court', 'Spa'],
          yearBuilt: '2019',
          facing: 'East',
          floors: '3',
          landArea: '3200 sq ft',
          registrationDate: '15/06/2020',
          ownerName: 'Royal Developers Pvt Ltd'
        },
        2: {
          id: 2,
          title: 'Modern Luxury Apartment',
          location: 'Bandra',
          state: 'Maharashtra',
          price: '₹1.8 Cr',
          beds: 3,
          baths: 2,
          area: '1500 sq ft',
          images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'
          ],
          rating: 4.6,
          type: 'Apartment',
          status: 'For Sale',
          description: 'A contemporary luxury apartment in the prime location of Bandra. Features modern design, premium fittings, and excellent connectivity to Mumbai\'s business districts.',
          amenities: ['Swimming Pool', 'Gymnasium', 'Parking', 'WiFi', 'Power Backup', 'Security', 'Elevator', 'CCTV'],
          yearBuilt: '2021',
          facing: 'West',
          floors: '1',
          landArea: '1500 sq ft',
          registrationDate: '10/03/2021',
          ownerName: 'Mumbai Properties Ltd'
        }
      };
      
      const mockProperty = mockProperties[id];
      if (!mockProperty) {
        throw new Error('Property not found');
      }
      
      setTimeout(() => {
        setProperty(mockProperty);
        setLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Error fetching property details:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  const handleBookingSubmit = (bookingData) => {
    console.log('Booking submitted:', bookingData);
    // Handle booking submission logic here
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-orange-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading property details...</p>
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
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Property Not Found</h2>
              <p className="text-gray-600 mb-6">{error}</p>
              <Link
                to="/properties"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Properties
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link
            to="/properties"
            className="inline-flex items-center text-orange-600 hover:text-orange-700 transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Properties
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Carousel */}
            <ImageCarousel 
              images={property.images} 
              propertyTitle={property.title} 
            />
            
            {/* Property Information */}
            <PropertyInfo property={property} />
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <BookingForm 
              property={property} 
              onBookingSubmit={handleBookingSubmit} 
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyDetail;