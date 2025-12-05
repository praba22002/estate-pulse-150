import React from 'react';
import { CheckCircle, User, CreditCard, Mail, Phone, Download, Home, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ConfirmationMessage = ({ registrationData, paymentData }) => {
  const generateTransactionId = () => {
    return 'TXN' + Date.now().toString().slice(-8).toUpperCase();
  };

  const transactionId = generateTransactionId();
  const registrationId = 'REG' + Date.now().toString().slice(-6).toUpperCase();

  const downloadReceipt = () => {
    // TODO: Generate and download PDF receipt
    alert('Receipt download functionality will be implemented with backend integration');
  };

  const sendConfirmationEmail = () => {
    // TODO: Send confirmation email
    alert('Confirmation email sent successfully!');
  };

  const getPaymentMethodDisplay = (method) => {
    switch (method) {
      case 'credit_card':
        return 'Credit/Debit Card';
      case 'net_banking':
        return 'Net Banking';
      case 'upi':
        return 'UPI Payment';
      case 'emi':
        return 'EMI Payment';
      default:
        return method;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Registration Successful!
        </h1>
        <p className="text-lg text-gray-600">
          Welcome to PropertyVista! Your account has been created successfully.
        </p>
      </div>

      {/* Registration Details */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-green-100/50 p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <User className="w-5 h-5 mr-2 text-green-500" />
          Registration Details
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">Registration ID:</span>
              <div className="font-mono text-lg font-bold text-green-600">{registrationId}</div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Full Name:</span>
              <div className="font-medium text-gray-800">
                {registrationData.firstName} {registrationData.lastName}
              </div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Email:</span>
              <div className="font-medium text-gray-800">{registrationData.email}</div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Phone:</span>
              <div className="font-medium text-gray-800">+91 {registrationData.phone}</div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">Registration Date:</span>
              <div className="font-medium text-gray-800">
                {new Date().toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Location:</span>
              <div className="font-medium text-gray-800">
                {registrationData.city}, {registrationData.state}
              </div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Account Status:</span>
              <div className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                <CheckCircle className="w-3 h-3 mr-1" />
                Active
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Details */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <CreditCard className="w-5 h-5 mr-2 text-orange-500" />
          Payment Details
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">Transaction ID:</span>
              <div className="font-mono text-lg font-bold text-orange-600">{transactionId}</div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Payment Method:</span>
              <div className="font-medium text-gray-800">
                {getPaymentMethodDisplay(paymentData.method)}
              </div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Amount Paid:</span>
              <div className="font-bold text-2xl text-gray-800">₹{paymentData.amount}</div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">Payment Status:</span>
              <div className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                <CheckCircle className="w-3 h-3 mr-1" />
                Successful
              </div>
            </div>
            
            <div>
              <span className="text-sm font-medium text-gray-600">Payment Date:</span>
              <div className="font-medium text-gray-800">
                {new Date().toLocaleString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
            
            {paymentData.method === 'emi' && paymentData.details.emiAmount && (
              <div>
                <span className="text-sm font-medium text-gray-600">Monthly EMI:</span>
                <div className="font-medium text-gray-800">₹{paymentData.details.emiAmount}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-blue-100/50 p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          What's Next?
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
              <span className="text-xs font-bold text-blue-600">1</span>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Email Verification</h3>
              <p className="text-sm text-gray-600">
                Check your email for a verification link. Please verify your email to activate all features.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
              <span className="text-xs font-bold text-blue-600">2</span>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Profile Setup</h3>
              <p className="text-sm text-gray-600">
                Complete your profile with additional preferences and requirements.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
              <span className="text-xs font-bold text-blue-600">3</span>
            </div>
            <div>
              <h3 className="font-medium text-gray-800">Start Browsing</h3>
              <p className="text-sm text-gray-600">
                Explore our premium property listings and find your dream home.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button
          onClick={downloadReceipt}
          className="flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
        >
          <Download className="w-4 h-4" />
          <span>Download Receipt</span>
        </button>
        
        <button
          onClick={sendConfirmationEmail}
          className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200 font-medium"
        >
          <Mail className="w-4 h-4" />
          <span>Email Confirmation</span>
        </button>
        
        <Link
          to="/properties"
          className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium shadow-md"
        >
          <Home className="w-4 h-4" />
          <span>Browse Properties</span>
        </Link>
      </div>

      {/* Support Information */}
      <div className="text-center p-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200">
        <h3 className="font-semibold text-gray-800 mb-2">Need Help?</h3>
        <p className="text-sm text-gray-600 mb-4">
          Our support team is here to help you get started. Contact us if you have any questions.
        </p>
        <div className="flex items-center justify-center space-x-6 text-sm">
          <a href="tel:+919876543210" className="flex items-center text-orange-600 hover:text-orange-700">
            <Phone className="w-4 h-4 mr-1" />
            +91 98765 43210
          </a>
          <a href="mailto:support@propertyvista.com" className="flex items-center text-orange-600 hover:text-orange-700">
            <Mail className="w-4 h-4 mr-1" />
            support@propertyvista.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationMessage;