import React, { useState } from 'react';
import { CreditCard, Banknote, Smartphone, Building, Calendar, Shield, CheckCircle, Info } from 'lucide-react';

const PaymentOptions = ({ registrationData, onPaymentSubmit, isProcessing }) => {
  const [selectedPayment, setSelectedPayment] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: '',
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    upiId: '',
    emiTenure: '',
    emiAmount: ''
  });
  const [errors, setErrors] = useState({});
  const [showEmiCalculator, setShowEmiCalculator] = useState(false);

  const paymentMethods = [
    {
      id: 'credit_card',
      title: 'Credit/Debit Card',
      description: 'Secure payment using your card',
      icon: CreditCard,
      processing_fee: '2.5%',
      instant: true
    },
    {
      id: 'net_banking',
      title: 'Net Banking',
      description: 'Direct bank transfer',
      icon: Building,
      processing_fee: '1.5%',
      instant: true
    },
    {
      id: 'upi',
      title: 'UPI Payment',
      description: 'Pay using UPI apps',
      icon: Smartphone,
      processing_fee: '0%',
      instant: true
    },
    {
      id: 'emi',
      title: 'EMI Options',
      description: 'Easy monthly installments',
      icon: Calendar,
      processing_fee: '3-12%',
      instant: false
    }
  ];

  const emiTenures = [
    { months: 3, rate: 0, label: '3 Months (0% Interest)' },
    { months: 6, rate: 5, label: '6 Months (5% Interest)' },
    { months: 12, rate: 8, label: '12 Months (8% Interest)' },
    { months: 24, rate: 12, label: '24 Months (12% Interest)' }
  ];

  const registrationFee = 999; // Base registration fee

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPayment(methodId);
    setErrors({});
    
    if (methodId === 'emi') {
      setShowEmiCalculator(true);
    } else {
      setShowEmiCalculator(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Calculate EMI when tenure changes
    if (name === 'emiTenure') {
      const tenure = emiTenures.find(t => t.months.toString() === value);
      if (tenure) {
        const principal = registrationFee;
        const rate = tenure.rate / 100 / 12; // Monthly interest rate
        const months = tenure.months;
        
        let emi;
        if (rate === 0) {
          emi = principal / months;
        } else {
          emi = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
        }
        
        setPaymentDetails(prev => ({
          ...prev,
          emiAmount: Math.ceil(emi).toString()
        }));
      }
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validatePaymentDetails = () => {
    const newErrors = {};
    
    if (selectedPayment === 'credit_card') {
      if (!paymentDetails.cardNumber.replace(/\s/g, '')) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{13,19}$/.test(paymentDetails.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Invalid card number';
      }
      
      if (!paymentDetails.expiryDate) {
        newErrors.expiryDate = 'Expiry date is required';
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentDetails.expiryDate)) {
        newErrors.expiryDate = 'Invalid expiry date format (MM/YY)';
      }
      
      if (!paymentDetails.cvv) {
        newErrors.cvv = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(paymentDetails.cvv)) {
        newErrors.cvv = 'Invalid CVV';
      }
      
      if (!paymentDetails.cardHolder.trim()) {
        newErrors.cardHolder = 'Cardholder name is required';
      }
    }
    
    if (selectedPayment === 'net_banking') {
      if (!paymentDetails.bankName) {
        newErrors.bankName = 'Bank selection is required';
      }
    }
    
    if (selectedPayment === 'upi') {
      if (!paymentDetails.upiId.trim()) {
        newErrors.upiId = 'UPI ID is required';
      } else if (!/^[\w.-]+@[\w.-]+$/.test(paymentDetails.upiId)) {
        newErrors.upiId = 'Invalid UPI ID format';
      }
    }
    
    if (selectedPayment === 'emi') {
      if (!paymentDetails.emiTenure) {
        newErrors.emiTenure = 'EMI tenure selection is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }
    
    if (validatePaymentDetails()) {
      const paymentData = {
        method: selectedPayment,
        amount: registrationFee,
        details: paymentDetails,
        registrationData
      };
      
      onPaymentSubmit(paymentData);
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const indianBanks = [
    'State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank',
    'Punjab National Bank', 'Bank of Baroda', 'Canara Bank', 'Union Bank of India',
    'Bank of India', 'Central Bank of India', 'Indian Overseas Bank', 'UCO Bank',
    'Yes Bank', 'IndusInd Bank', 'Federal Bank', 'South Indian Bank', 'City Union Bank'
  ];

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
          Complete Your Registration
        </h2>
        <p className="text-gray-600">
          Choose your preferred payment method to complete the registration process
        </p>
      </div>

      {/* Registration Summary */}
      <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200">
        <h3 className="font-semibold text-gray-800 mb-2">Registration Summary</h3>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Registration Fee:</span>
            <span className="font-medium">₹{registrationFee}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">GST (18%):</span>
            <span className="font-medium">₹{Math.round(registrationFee * 0.18)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-orange-600 pt-2 border-t border-orange-200">
            <span>Total Amount:</span>
            <span>₹{registrationFee + Math.round(registrationFee * 0.18)}</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Payment Method</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((method) => {
            const IconComponent = method.icon;
            return (
              <label
                key={method.id}
                className={`block p-4 border rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md ${
                  selectedPayment === method.id
                    ? 'border-orange-500 bg-orange-50 shadow-md'
                    : 'border-gray-200 hover:border-orange-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={selectedPayment === method.id}
                  onChange={() => handlePaymentMethodSelect(method.id)}
                  className="sr-only"
                />
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${
                    selectedPayment === method.id
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-800 mb-1">{method.title}</div>
                    <div className="text-sm text-gray-600 mb-2">{method.description}</div>
                    <div className="flex items-center space-x-3 text-xs">
                      <span className={`px-2 py-1 rounded-full ${
                        method.instant ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {method.instant ? 'Instant' : 'Processing'}
                      </span>
                      <span className="text-gray-500">Fee: {method.processing_fee}</span>
                    </div>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Payment Details Form */}
      {selectedPayment && (
        <form onSubmit={handlePaymentSubmit}>
          {selectedPayment === 'credit_card' && (
            <div className="space-y-4 mb-6">
              <h4 className="font-medium text-gray-800 flex items-center">
                <CreditCard className="w-4 h-4 mr-2 text-orange-500" />
                Card Details
              </h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={paymentDetails.cardNumber}
                  onChange={(e) => handleInputChange({
                    target: {
                      name: 'cardNumber',
                      value: formatCardNumber(e.target.value)
                    }
                  })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                    errors.cardNumber ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
                {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={paymentDetails.expiryDate}
                    onChange={(e) => handleInputChange({
                      target: {
                        name: 'expiryDate',
                        value: formatExpiryDate(e.target.value)
                      }
                    })}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                      errors.expiryDate ? 'border-red-500' : 'border-gray-200'
                    }`}
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                  {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    name="cvv"
                    value={paymentDetails.cvv}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                      errors.cvv ? 'border-red-500' : 'border-gray-200'
                    }`}
                    placeholder="123"
                    maxLength="4"
                  />
                  {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  name="cardHolder"
                  value={paymentDetails.cardHolder}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                    errors.cardHolder ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="Name as on card"
                />
                {errors.cardHolder && <p className="text-red-500 text-xs mt-1">{errors.cardHolder}</p>}
              </div>
            </div>
          )}

          {selectedPayment === 'net_banking' && (
            <div className="space-y-4 mb-6">
              <h4 className="font-medium text-gray-800 flex items-center">
                <Building className="w-4 h-4 mr-2 text-orange-500" />
                Net Banking Details
              </h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Your Bank
                </label>
                <select
                  name="bankName"
                  value={paymentDetails.bankName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                    errors.bankName ? 'border-red-500' : 'border-gray-200'
                  }`}
                >
                  <option value="">Choose your bank</option>
                  {indianBanks.map((bank) => (
                    <option key={bank} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>
                {errors.bankName && <p className="text-red-500 text-xs mt-1">{errors.bankName}</p>}
              </div>
            </div>
          )}

          {selectedPayment === 'upi' && (
            <div className="space-y-4 mb-6">
              <h4 className="font-medium text-gray-800 flex items-center">
                <Smartphone className="w-4 h-4 mr-2 text-orange-500" />
                UPI Payment
              </h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  UPI ID
                </label>
                <input
                  type="text"
                  name="upiId"
                  value={paymentDetails.upiId}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                    errors.upiId ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder="yourname@paytm"
                />
                {errors.upiId && <p className="text-red-500 text-xs mt-1">{errors.upiId}</p>}
              </div>
            </div>
          )}

          {selectedPayment === 'emi' && (
            <div className="space-y-4 mb-6">
              <h4 className="font-medium text-gray-800 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-orange-500" />
                EMI Options
              </h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select EMI Tenure
                </label>
                <select
                  name="emiTenure"
                  value={paymentDetails.emiTenure}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 ${
                    errors.emiTenure ? 'border-red-500' : 'border-gray-200'
                  }`}
                >
                  <option value="">Choose EMI tenure</option>
                  {emiTenures.map((tenure) => (
                    <option key={tenure.months} value={tenure.months}>
                      {tenure.label}
                    </option>
                  ))}
                </select>
                {errors.emiTenure && <p className="text-red-500 text-xs mt-1">{errors.emiTenure}</p>}
              </div>
              
              {paymentDetails.emiAmount && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Info className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-blue-800">EMI Calculation</span>
                  </div>
                  <div className="text-sm text-blue-700">
                    Monthly EMI: <span className="font-bold">₹{paymentDetails.emiAmount}</span>
                  </div>
                  <div className="text-xs text-blue-600 mt-1">
                    First EMI will be charged today, subsequent EMIs on the same date each month
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Security Note */}
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-800">Secure Payment</span>
            </div>
            <p className="text-sm text-green-700 mt-1">
              Your payment information is encrypted and secure. We use industry-standard SSL encryption to protect your data.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 font-medium shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                Processing Payment...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Complete Registration - ₹{registrationFee + Math.round(registrationFee * 0.18)}
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default PaymentOptions;