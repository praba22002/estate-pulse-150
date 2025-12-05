import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Home, Users, DollarSign, Calendar, BarChart3, Eye } from 'lucide-react';

const StatsOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  useEffect(() => {
    fetchStats();
  }, [selectedPeriod]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      // TODO: Connect to the backend API when ready
      // const response = await fetch(`http://localhost:8000/api/admin/stats?period=${selectedPeriod}`);
      // const data = await response.json();
      // setStats(data.stats);
      
      // Using mock data for now
      const mockStats = {
        totalProperties: {
          value: 247,
          change: 12.5,
          trend: 'up'
        },
        totalSales: {
          value: '₹15.2 Cr',
          change: 8.3,
          trend: 'up'
        },
        activeUsers: {
          value: 1834,
          change: -2.1,
          trend: 'down'
        },
        monthlyRevenue: {
          value: '₹2.8 Cr',
          change: 15.7,
          trend: 'up'
        },
        pendingApprovals: {
          value: 23,
          change: -18.4,
          trend: 'down'
        },
        propertyViews: {
          value: '45.2K',
          change: 24.6,
          trend: 'up'
        }
      };
      
      setTimeout(() => {
        setStats(mockStats);
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, change, trend, icon: Icon, bgColor, iconColor }) => (
    <div className={`${bgColor} backdrop-blur-md rounded-2xl shadow-lg border border-teal-100/50 p-6 hover:shadow-xl transition-all duration-300`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 ${iconColor} rounded-xl shadow-md`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center space-x-1 text-sm font-medium ${
          trend === 'up' ? 'text-green-600' : 'text-red-600'
        }`}>
          {trend === 'up' ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
        <p className="text-gray-600 font-medium">{title}</p>
        <p className="text-sm text-gray-500">
          {trend === 'up' ? '+' : ''}{change}% from last {selectedPeriod}
        </p>
      </div>
    </div>
  );

  const periodOptions = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-teal-100/50 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-2xl p-6">
                <div className="h-12 bg-gray-200 rounded-xl mb-4"></div>
                <div className="space-y-2">
                  <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3"></div>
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
            Dashboard Overview
          </h2>
          <p className="text-gray-600">Real-time insights into your property business</p>
        </div>
        
        <div className="mt-4 md:mt-0">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm"
          >
            {periodOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Total Properties"
            value={stats.totalProperties.value}
            change={stats.totalProperties.change}
            trend={stats.totalProperties.trend}
            icon={Home}
            bgColor="bg-gradient-to-br from-blue-50 to-teal-50"
            iconColor="bg-gradient-to-r from-blue-500 to-teal-500"
          />
          
          <StatCard
            title="Total Sales"
            value={stats.totalSales.value}
            change={stats.totalSales.change}
            trend={stats.totalSales.trend}
            icon={DollarSign}
            bgColor="bg-gradient-to-br from-teal-50 to-green-50"
            iconColor="bg-gradient-to-r from-teal-500 to-green-500"
          />
          
          <StatCard
            title="Active Users"
            value={stats.activeUsers.value}
            change={stats.activeUsers.change}
            trend={stats.activeUsers.trend}
            icon={Users}
            bgColor="bg-gradient-to-br from-cyan-50 to-blue-50"
            iconColor="bg-gradient-to-r from-cyan-500 to-blue-500"
          />
          
          <StatCard
            title="Monthly Revenue"
            value={stats.monthlyRevenue.value}
            change={stats.monthlyRevenue.change}
            trend={stats.monthlyRevenue.trend}
            icon={BarChart3}
            bgColor="bg-gradient-to-br from-emerald-50 to-teal-50"
            iconColor="bg-gradient-to-r from-emerald-500 to-teal-500"
          />
          
          <StatCard
            title="Pending Approvals"
            value={stats.pendingApprovals.value}
            change={stats.pendingApprovals.change}
            trend={stats.pendingApprovals.trend}
            icon={Calendar}
            bgColor="bg-gradient-to-br from-indigo-50 to-blue-50"
            iconColor="bg-gradient-to-r from-indigo-500 to-blue-500"
          />
          
          <StatCard
            title="Property Views"
            value={stats.propertyViews.value}
            change={stats.propertyViews.change}
            trend={stats.propertyViews.trend}
            icon={Eye}
            bgColor="bg-gradient-to-br from-sky-50 to-cyan-50"
            iconColor="bg-gradient-to-r from-sky-500 to-cyan-500"
          />
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-gradient-to-br from-teal-500 to-blue-500 text-white rounded-xl hover:from-teal-600 hover:to-blue-600 transition-all duration-200 shadow-md transform hover:scale-105">
            <Home className="w-5 h-5 mx-auto mb-2" />
            <span className="text-sm font-medium">Add Property</span>
          </button>
          <button className="p-4 bg-gradient-to-br from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 shadow-md transform hover:scale-105">
            <Users className="w-5 h-5 mx-auto mb-2" />
            <span className="text-sm font-medium">Manage Users</span>
          </button>
          <button className="p-4 bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 shadow-md transform hover:scale-105">
            <BarChart3 className="w-5 h-5 mx-auto mb-2" />
            <span className="text-sm font-medium">View Reports</span>
          </button>
          <button className="p-4 bg-gradient-to-br from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-md transform hover:scale-105">
            <Calendar className="w-5 h-5 mx-auto mb-2" />
            <span className="text-sm font-medium">Appointments</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;