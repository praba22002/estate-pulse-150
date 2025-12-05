import React, { useState } from 'react';
import { Calendar, User, Phone, Mail, CreditCard, Clock, CheckCircle } from 'lucide-react';

const BookingForm = ({ property, onBookingSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visitDate: '',
    visitTime: '',
    message: '',
    paymentType: 'token'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [activeTab, setActiveTab] = useState('schedule');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/properties/${property.id}/book`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(formData),
      // });
      // const result = await response.json();
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (onBookingSubmit) {
        onBookingSubmit(formData);
      }
      
      alert('Booking request submitted successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        visitDate: '',
        visitTime: '',
        message: '',
        paymentType: 'token'
      });
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('Error submitting booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentProceed = () => {
    if (formData.paymentType === 'token') {
      setShowPaymentOptions(true);
    } else {
      // Handle other payment types
      alert(`Processing ${formData.paymentType} payment...`);
    }
  };

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const paymentOptions = [
    { id: 'token', label: 'Token Amount', amount: '₹50,000', description: 'Secure your booking with token payment' },
    { id: 'partial', label: 'Partial Payment', amount: '₹5,00,000', description: '20% of total property value' },
    { id: 'full', label: 'Full Payment', amount: property.price, description: 'Complete payment for immediate ownership' }
  ];

  const tabs = [
    { id: 'schedule', label: 'Schedule Visit' },
    { id: 'payment', label: 'Payment Options' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 sticky top-8">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Book This Property
        </h3>
        <p className="text-gray-600">
          Schedule a visit or secure your booking today
        </p>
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
        {activeTab === 'schedule' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Personal Information */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700 flex items-center">
                <User className="w-4 h-4 mr-2 text-orange-500" />
                Personal Information
              </h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            {/* Visit Schedule */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-orange-500" />
                Schedule Visit
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Visit Date *
                  </label>
                  <input
                    type="date"
                    name="visitDate"
                    value={formData.visitDate}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preferred Time *
                  </label>
                  <select
                    name="visitTime"
                    value={formData.visitTime}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Additional Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Any specific requirements or questions..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>Schedule Visit</>
              )}
            </button>
          </form>
        )}

        {activeTab === 'payment' && (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-700 flex items-center mb-4">
                <CreditCard className="w-4 h-4 mr-2 text-orange-500" />
                Payment Options
              </h4>
              
              <div className="space-y-3">
                {paymentOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`block p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                      formData.paymentType === option.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentType"
                      value={option.id}
                      checked={formData.paymentType === option.id}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-800">
                          {option.label}
                        </div>
                        <div className="text-sm text-gray-600">
                          {option.description}
                        </div>
                      </div>
                      <div className="text-lg font-bold text-orange-600">
                        {option.amount}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Secure payment with SSL encryption</span>
              </div>
              
              <button
                onClick={handlePaymentProceed}
                className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium shadow-md flex items-center justify-center"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Proceed to Payment
              </button>
            </div>
            
            {/* Payment Benefits */}
            <div className="bg-orange-50 p-4 rounded-lg">
              <h5 className="font-medium text-gray-700 mb-2">Why book with us?</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 100% secure payment gateway</li>
                <li>• No hidden charges</li>
                <li>• Instant booking confirmation</li>
                <li>• Dedicated customer support</li>
                <li>• Verified property documentation</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Contact Info */}
      <div className="px-6 pb-6">
        <div className="border-t border-gray-200 pt-4">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">Need help? Contact our experts</p>
            <div className="flex items-center justify-center space-x-4">
              <a href="tel:+919876543210" className="flex items-center text-orange-600 hover:text-orange-700">
                <Phone className="w-4 h-4 mr-1" />
                +91 98765 43210
              </a>
              <a href="mailto:info@propertyvista.com" className="flex items-center text-orange-600 hover:text-orange-700">
                <Mail className="w-4 h-4 mr-1" />
                info@propertyvista.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;