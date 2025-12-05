import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import RegistrationForm from '../components/RegistrationForm';
import PaymentOptions from '../components/PaymentOptions';
import ConfirmationMessage from '../components/ConfirmationMessage';

const RegistrationPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [registrationData, setRegistrationData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/register', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(formData),
      // });
      // 
      // if (!response.ok) {
      //   throw new Error('Registration failed');
      // }
      // 
      // const result = await response.json();
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setRegistrationData(formData);
      setCurrentStep(2);
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentSubmit = async (payment) => {
    setIsProcessingPayment(true);
    
    try {
      // TODO: Connect to the payment gateway and backend API
      // const response = await fetch('http://localhost:8000/api/process-payment', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(payment),
      // });
      // 
      // if (!response.ok) {
      //   throw new Error('Payment processing failed');
      // }
      // 
      // const result = await response.json();
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setPaymentData(payment);
      setCurrentStep(3);
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment processing failed. Please try again.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const renderStepIndicator = () => {
    const steps = [
      { number: 1, title: 'Registration', description: 'Personal Details' },
      { number: 2, title: 'Payment', description: 'Complete Registration' },
      { number: 3, title: 'Confirmation', description: 'Success' }
    ];

    return (
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-8">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mb-2 ${
                  currentStep >= step.number
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 shadow-md'
                    : 'bg-gray-300'
                }`}>
                  {step.number}
                </div>
                <div className="text-sm">
                  <div className={`font-medium ${
                    currentStep >= step.number ? 'text-orange-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {step.description}
                  </div>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className={`w-16 h-1 mx-4 rounded-full ${
                  currentStep > step.number
                    ? 'bg-gradient-to-r from-orange-500 to-red-600'
                    : 'bg-gray-300'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                PropertyVista
              </span>
            </Link>
            
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
            Join PropertyVista
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create your account to access exclusive property listings and personalized recommendations
          </p>
        </div>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Step Content */}
        <div className="max-w-2xl mx-auto">
          {currentStep === 1 && (
            <RegistrationForm
              onFormSubmit={handleFormSubmit}
              isSubmitting={isSubmitting}
            />
          )}
          
          {currentStep === 2 && (
            <PaymentOptions
              registrationData={registrationData}
              onPaymentSubmit={handlePaymentSubmit}
              isProcessing={isProcessingPayment}
            />
          )}
          
          {currentStep === 3 && (
            <ConfirmationMessage
              registrationData={registrationData}
              paymentData={paymentData}
            />
          )}
        </div>

        {/* Footer */}
        {currentStep < 3 && (
          <div className="text-center mt-8 text-sm text-gray-500">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="text-orange-600 hover:text-orange-700 font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default RegistrationPage;