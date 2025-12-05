import React, { useState, useEffect } from 'react';
import { DollarSign, Calendar, CreditCard, Download, Filter, Search, TrendingUp, RefreshCw, CheckCircle, XCircle, Clock } from 'lucide-react';

const TransactionHistory = ({ userId }) => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, [userId]);

  useEffect(() => {
    filterAndSortTransactions();
  }, [transactions, searchTerm, filterType, filterStatus, sortBy, sortOrder]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/user/${userId}/transactions`);
      // const data = await response.json();
      // setTransactions(data.transactions);
      
      // Using mock data for now
      const mockTransactions = [
        {
          id: 'TXN001',
          bookingId: 'BK001',
          propertyTitle: 'Royal Heritage Villa',
          amount: '₹50,000',
          type: 'token_amount',
          status: 'completed',
          paymentMethod: 'credit_card',
          date: '2024-01-15T10:30:00Z',
          description: 'Token amount for property booking',
          transactionFee: '₹1,000',
          refundable: true
        },
        {
          id: 'TXN002',
          bookingId: 'BK002',
          propertyTitle: 'Modern Luxury Apartment',
          amount: '₹75,000',
          type: 'partial_payment',
          status: 'completed',
          paymentMethod: 'net_banking',
          date: '2024-01-18T15:45:00Z',
          description: 'Partial payment for apartment booking',
          transactionFee: '₹1,500',
          refundable: false
        },
        {
          id: 'TXN003',
          bookingId: 'BK003',
          propertyTitle: 'Traditional Haveli',
          amount: '₹3,20,00,000',
          type: 'full_payment',
          status: 'completed',
          paymentMethod: 'bank_transfer',
          date: '2024-01-10T09:15:00Z',
          description: 'Full payment for haveli purchase',
          transactionFee: '₹16,000',
          refundable: false
        },
        {
          id: 'TXN004',
          bookingId: 'BK004',
          propertyTitle: 'Urban Penthouse',
          amount: '₹1,00,000',
          type: 'token_amount',
          status: 'refunded',
          paymentMethod: 'upi',
          date: '2024-01-20T14:20:00Z',
          description: 'Token refund due to booking cancellation',
          transactionFee: '₹0',
          refundable: false
        },
        {
          id: 'TXN005',
          bookingId: 'REG001',
          propertyTitle: 'Registration Fee',
          amount: '₹999',
          type: 'registration',
          status: 'completed',
          paymentMethod: 'credit_card',
          date: '2024-01-05T12:00:00Z',
          description: 'Platform registration fee',
          transactionFee: '₹50',
          refundable: false
        },
        {
          id: 'TXN006',
          bookingId: 'BK005',
          propertyTitle: 'Garden Bungalow',
          amount: '₹25,000',
          type: 'emi_payment',
          status: 'pending',
          paymentMethod: 'auto_debit',
          date: '2024-01-25T00:00:00Z',
          description: 'Monthly EMI payment (1/12)',
          transactionFee: '₹250',
          refundable: false
        }
      ];
      
      setTimeout(() => {
        setTransactions(mockTransactions);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      setLoading(false);
    }
  };

  const filterAndSortTransactions = () => {
    let filtered = transactions;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((transaction) =>
        transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.bookingId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter((transaction) => transaction.type === filterType);
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((transaction) => transaction.status === filterStatus);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'date':
          aValue = new Date(a.date);
          bValue = new Date(b.date);
          break;
        case 'amount':
          aValue = parseFloat(a.amount.replace(/[^0-9.]/g, ''));
          bValue = parseFloat(b.amount.replace(/[^0-9.]/g, ''));
          break;
        case 'type':
          aValue = a.type;
          bValue = b.type;
          break;
        default:
          aValue = a.id;
          bValue = b.id;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredTransactions(filtered);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'refunded':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'refunded':
        return <RefreshCw className="w-4 h-4 text-blue-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'full_payment':
        return 'bg-purple-100 text-purple-800';
      case 'partial_payment':
        return 'bg-blue-100 text-blue-800';
      case 'token_amount':
        return 'bg-orange-100 text-orange-800';
      case 'emi_payment':
        return 'bg-indigo-100 text-indigo-800';
      case 'registration':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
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

  const formatPaymentMethod = (method) => {
    const methods = {
      'credit_card': 'Credit Card',
      'net_banking': 'Net Banking',
      'bank_transfer': 'Bank Transfer',
      'upi': 'UPI',
      'auto_debit': 'Auto Debit'
    };
    return methods[method] || method;
  };

  const getTotalSpent = () => {
    return transactions
      .filter(t => t.status === 'completed' && !t.type.includes('refund'))
      .reduce((total, t) => total + parseFloat(t.amount.replace(/[^0-9.]/g, '')), 0)
      .toLocaleString('en-IN');
  };

  const downloadReceipt = (transactionId) => {
    // TODO: Download transaction receipt
    alert(`Receipt download for ${transactionId} will be implemented`);
  };

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-orange-100/50 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="p-4 bg-gray-100 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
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
            Transaction History
          </h2>
          <p className="text-gray-600">Track all your payments and financial activities</p>
        </div>
      </div>

      {/* Transaction Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-xl border border-green-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-500 text-white rounded-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800">₹{getTotalSpent()}</div>
              <div className="text-sm text-gray-600">Total Spent</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-500 text-white rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800">{transactions.length}</div>
              <div className="text-sm text-gray-600">Total Transactions</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-xl border border-purple-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-500 text-white rounded-lg">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800">{transactions.filter(t => t.status === 'completed').length}</div>
              <div className="text-sm text-gray-600">Successful</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-xl border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-500 text-white rounded-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800">₹{transactions.filter(t => t.status === 'pending').reduce((sum, t) => sum + parseFloat(t.amount.replace(/[^0-9.]/g, '')), 0).toLocaleString('en-IN')}</div>
              <div className="text-sm text-gray-600">Pending Amount</div>
            </div>
          </div>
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
              placeholder="Search by transaction ID, property, or booking..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
            />
          </div>
          
          {/* Sort */}
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field);
              setSortOrder(order);
            }}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
          >
            <option value="date-desc">Latest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
          </select>
          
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Type
                </label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  <option value="all">All Types</option>
                  <option value="full_payment">Full Payment</option>
                  <option value="partial_payment">Partial Payment</option>
                  <option value="token_amount">Token Amount</option>
                  <option value="emi_payment">EMI Payment</option>
                  <option value="registration">Registration</option>
                </select>
              </div>
              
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
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100 p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  
                  <div>
                    <div className="font-semibold text-gray-800">
                      {transaction.id}
                    </div>
                    <div className="text-sm text-gray-600">
                      {transaction.propertyTitle}
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(transaction.type)}`}>
                        {transaction.type.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className={`inline-flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
                        {getStatusIcon(transaction.status)}
                        <span className="capitalize">{transaction.status}</span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-xl font-bold text-orange-600">
                    {transaction.amount}
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatDate(transaction.date)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatPaymentMethod(transaction.paymentMethod)}
                  </div>
                </div>
              </div>
              
              {/* Transaction Details */}
              <div className="mt-3 pt-3 border-t border-orange-200 flex items-center justify-between text-sm">
                <div className="text-gray-600">
                  <span className="font-medium">Description:</span> {transaction.description}
                  {transaction.transactionFee && transaction.transactionFee !== '₹0' && (
                    <span className="ml-4"><span className="font-medium">Fee:</span> {transaction.transactionFee}</span>
                  )}
                </div>
                
                {(transaction.status === 'completed' || transaction.status === 'refunded') && (
                  <button
                    onClick={() => downloadReceipt(transaction.id)}
                    className="flex items-center space-x-1 px-3 py-1 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-200 text-xs"
                  >
                    <Download className="w-3 h-3" />
                    <span>Receipt</span>
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 max-w-md mx-auto">
              <DollarSign className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                No Transactions Found
              </h3>
              <p className="text-gray-600">
                No transactions match your current search and filter criteria.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;