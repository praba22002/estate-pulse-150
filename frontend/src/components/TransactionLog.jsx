import React, { useState, useEffect } from 'react';
import { DollarSign, Calendar, User, Home, Filter, Download, ChevronDown, ChevronUp, Search, TrendingUp, CreditCard, Banknote } from 'lucide-react';

const TransactionLog = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [expandedTransaction, setExpandedTransaction] = useState(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    filterAndSortTransactions();
  }, [transactions, searchTerm, filterType, filterStatus, sortBy, sortOrder]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch('http://localhost:8000/api/admin/transactions');
      // const data = await response.json();
      // setTransactions(data.transactions);
      
      // Using mock data for now
      const mockTransactions = [
        {
          id: 'TXN001',
          propertyId: 1,
          propertyTitle: 'Royal Heritage Villa',
          customerName: 'Arjun Patel',
          customerEmail: 'arjun.patel@email.com',
          amount: '₹50,00,000',
          type: 'partial_payment',
          status: 'completed',
          paymentMethod: 'bank_transfer',
          date: '2024-01-20T10:30:00Z',
          description: 'Partial payment for property booking',
          transactionFee: '₹2,500',
          agentCommission: '₹1,25,000'
        },
        {
          id: 'TXN002',
          propertyId: 2,
          propertyTitle: 'Modern Luxury Apartment',
          customerName: 'Priya Sharma',
          customerEmail: 'priya.sharma@email.com',
          amount: '₹50,000',
          type: 'token_amount',
          status: 'completed',
          paymentMethod: 'credit_card',
          date: '2024-01-19T15:45:00Z',
          description: 'Token amount for property booking',
          transactionFee: '₹1,000',
          agentCommission: '₹2,500'
        },
        {
          id: 'TXN003',
          propertyId: 3,
          propertyTitle: 'Traditional Haveli',
          customerName: 'Rajesh Kumar',
          customerEmail: 'rajesh.kumar@email.com',
          amount: '₹3,20,00,000',
          type: 'full_payment',
          status: 'pending',
          paymentMethod: 'bank_transfer',
          date: '2024-01-18T09:15:00Z',
          description: 'Full payment for property purchase',
          transactionFee: '₹16,000',
          agentCommission: '₹8,00,000'
        },
        {
          id: 'TXN004',
          propertyId: 4,
          propertyTitle: 'Urban Penthouse',
          customerName: 'Sneha Gupta',
          customerEmail: 'sneha.gupta@email.com',
          amount: '₹90,00,000',
          type: 'partial_payment',
          status: 'failed',
          paymentMethod: 'net_banking',
          date: '2024-01-17T14:20:00Z',
          description: 'Partial payment attempt failed',
          transactionFee: '₹0',
          agentCommission: '₹0'
        },
        {
          id: 'TXN005',
          propertyId: 5,
          propertyTitle: 'Garden Bungalow',
          customerName: 'Vikram Singh',
          customerEmail: 'vikram.singh@email.com',
          amount: '₹50,000',
          type: 'token_amount',
          status: 'completed',
          paymentMethod: 'upi',
          date: '2024-01-16T11:30:00Z',
          description: 'Token amount for property booking',
          transactionFee: '₹500',
          agentCommission: '₹2,500'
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
        transaction.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase())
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
        case 'customer':
          aValue = a.customerName.toLowerCase();
          bValue = b.customerName.toLowerCase();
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
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'full_payment':
        return 'bg-blue-100 text-blue-800';
      case 'partial_payment':
        return 'bg-purple-100 text-purple-800';
      case 'token_amount':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch (method) {
      case 'credit_card':
        return <CreditCard className="w-4 h-4" />;
      case 'bank_transfer':
      case 'net_banking':
        return <Banknote className="w-4 h-4" />;
      case 'upi':
        return <DollarSign className="w-4 h-4" />;
      default:
        return <DollarSign className="w-4 h-4" />;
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

  const exportTransactions = () => {
    // TODO: Implement export functionality
    alert('Export functionality will be implemented with backend integration');
  };

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-teal-100/50 p-6">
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
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-teal-100/50 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Transaction Log
          </h2>
          <p className="text-gray-600">Monitor all payment transactions and sales</p>
        </div>
        
        <button
          onClick={exportTransactions}
          className="mt-4 md:mt-0 flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 transition-all duration-200 shadow-md"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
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
              placeholder="Search by transaction ID, customer, or property..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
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
            className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
          >
            <option value="date-desc">Latest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
            <option value="customer-asc">Customer A-Z</option>
          </select>
          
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Transaction Type
                </label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  <option value="all">All Types</option>
                  <option value="full_payment">Full Payment</option>
                  <option value="partial_payment">Partial Payment</option>
                  <option value="token_amount">Token Amount</option>
                </select>
              </div>
              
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
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Transaction Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-50 to-teal-50 p-4 rounded-xl border border-green-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-500 text-white rounded-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800">₹8.2 Cr</div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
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
        
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-xl border border-purple-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-500 text-white rounded-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800">₹1.8 Cr</div>
              <div className="text-sm text-gray-600">This Month</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-4 rounded-xl border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-500 text-white rounded-lg">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800">89</div>
              <div className="text-sm text-gray-600">Active Buyers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl border border-teal-100 overflow-hidden"
            >
              {/* Main Transaction Row */}
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-teal-500 text-white rounded-lg">
                      {getPaymentMethodIcon(transaction.paymentMethod)}
                    </div>
                    
                    <div>
                      <div className="font-semibold text-gray-800">
                        {transaction.id}
                      </div>
                      <div className="text-sm text-gray-600">
                        {transaction.customerName} • {transaction.propertyTitle}
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(transaction.type)}`}>
                          {transaction.type.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
                          {transaction.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-xl font-bold text-teal-600">
                      {transaction.amount}
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatDate(transaction.date)}
                    </div>
                    <button
                      onClick={() => setExpandedTransaction(
                        expandedTransaction === transaction.id ? null : transaction.id
                      )}
                      className="mt-1 text-sm text-teal-600 hover:text-teal-700 flex items-center"
                    >
                      {expandedTransaction === transaction.id ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Expanded Details */}
              {expandedTransaction === transaction.id && (
                <div className="border-t border-teal-200 p-4 bg-white/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Transaction Details</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Payment Method:</span>
                          <span className="font-medium capitalize">{transaction.paymentMethod.replace('_', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Transaction Fee:</span>
                          <span className="font-medium">{transaction.transactionFee}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Agent Commission:</span>
                          <span className="font-medium">{transaction.agentCommission}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Description:</span>
                          <span className="font-medium text-right max-w-[200px]">{transaction.description}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Customer Information</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Name:</span>
                          <span className="font-medium">{transaction.customerName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Email:</span>
                          <span className="font-medium text-right">{transaction.customerEmail}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Property:</span>
                          <span className="font-medium text-right max-w-[200px]">{transaction.propertyTitle}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 max-w-md mx-auto">
              <DollarSign className="w-12 h-12 text-teal-500 mx-auto mb-4" />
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

export default TransactionLog;