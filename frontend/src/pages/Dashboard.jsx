import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { botAPI, orderAPI, trialAPI } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import { 
  ShoppingBag, 
  Package, 
  Clock, 
  Download, 
  LogOut,
  ChevronRight,
  Zap,
  CreditCard,
  HelpCircle
} from 'lucide-react';

const Dashboard = () => {
  const { isDarkMode } = useTheme();
  const [bots, setBots] = useState([]);
  const [orders, setOrders] = useState([]);
  const [trialStatus, setTrialStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const purchasedBotsCount = orders.reduce((count, order) => count + (order.items?.length || 0), 0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [botsRes, ordersRes, trialRes] = await Promise.all([
        botAPI.getAll(),
        orderAPI.getMyOrders(),
        trialAPI.getStatus()
      ]);
      
      setBots(botsRes.data.bots || []);
      const completedOrders = (ordersRes.data.orders || []).filter(order => order.status === 'completed');
      setOrders(completedOrders);
      setTrialStatus(trialRes.data);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleActivateTrial = () => {
    navigate('/bots?trial=true');
  };

  const handleDownloadBot = async () => {
    try {
      const response = await trialAPI.download();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'fxbot-trial.zip');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      setError('Failed to download bot');
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        isDarkMode ? 'bg-black' : 'bg-white'
      }`}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-black text-white' : 'bg-white text-gray-900'
    }`}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                Welcome back
              </h1>
              <p className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                {user?.name}
              </p>
            </div>
            <button
              onClick={logout}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isDarkMode 
                  ? 'text-gray-400 hover:text-white hover:bg-dark-800' 
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
              }`}
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>

          {error && (
            <div className={`mb-6 p-4 rounded-lg ${
              isDarkMode 
                ? 'bg-red-500/20 border border-red-500 text-red-400' 
                : 'bg-red-50 border border-red-200 text-red-600'
            }`}>
              {error}
            </div>
          )}

          {/* Minimal Stats Row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className={`p-5 rounded-2xl transition-all ${
              isDarkMode 
                ? 'bg-dark-800 border border-gray-800 hover:border-primary/30' 
                : 'bg-white border-2 border-primary/30 shadow-sm hover:border-primary hover:shadow-md hover:shadow-primary/10'
            }`}>
              <Package className="text-primary mb-2" size={20} />
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {purchasedBotsCount}
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Purchased Bots
              </p>
            </div>
            <div className={`p-5 rounded-2xl transition-all ${
              isDarkMode 
                ? 'bg-dark-800 border border-gray-800 hover:border-primary/30' 
                : 'bg-white border-2 border-primary/30 shadow-sm hover:border-primary hover:shadow-md hover:shadow-primary/10'
            }`}>
              <ShoppingBag className="text-primary mb-2" size={20} />
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {orders.length}
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {orders.length === 1 ? 'Completed Order' : 'Completed Orders'}
              </p>
            </div>
            <div className={`p-5 rounded-2xl transition-all ${
              isDarkMode 
                ? 'bg-dark-800 border border-gray-800 hover:border-primary/30' 
                : 'bg-white border-2 border-primary/30 shadow-sm hover:border-primary hover:shadow-md hover:shadow-primary/10'
            }`}>
              <Zap className="text-primary mb-2" size={20} />
              <p className={`text-2xl font-bold ${
                trialStatus?.isActive ? 'text-green-500' : (isDarkMode ? 'text-white' : 'text-gray-900')
              }`}>
                {trialStatus?.isActive ? 'Active' : 'Free'}
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Trial Status
              </p>
            </div>
          </div>

          {/* Trial Section - Compact */}
          {trialStatus && (
            <div className={`mb-8 p-5 rounded-2xl border-2 ${
              isDarkMode 
                ? 'bg-dark-800 border-gray-800' 
                : 'bg-white border-primary/30 shadow-sm'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${
                    trialStatus.isActive ? 'bg-green-500/20' : 'bg-primary/20'
                  }`}>
                    <Zap className={trialStatus.isActive ? 'text-green-500' : 'text-primary'} size={20} />
                  </div>
                  <div>
                    <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {trialStatus.isActive ? 'Trial Active' : 'Free 7-Day Trial'}
                    </h3>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {trialStatus.isActive 
                        ? `${trialStatus.daysRemaining} days remaining` 
                        : 'Try our premium trading bot free for 7 days'
                      }
                    </p>
                  </div>
                </div>
                {trialStatus.isActive ? (
                  <button
                    onClick={handleDownloadBot}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Download size={18} />
                    Download
                  </button>
                ) : (
                  <button
                    onClick={handleActivateTrial}
                    className="btn-primary"
                  >
                    Activate
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Recent Orders - Minimal List */}
          {orders.length > 0 && (
            <div className={`mb-8 rounded-2xl border-2 overflow-hidden ${
              isDarkMode 
                ? 'bg-dark-800 border-gray-800' 
                : 'bg-white border-primary/30 shadow-sm'
            }`}>
              <div className={`px-5 py-4 border-b ${
                isDarkMode ? 'border-gray-800' : 'border-gray-200'
              }`}>
                <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Recent Orders
                </h2>
              </div>
              <div className={`divide-y ${isDarkMode ? 'divide-gray-800' : 'divide-gray-200'}`}>
                {orders.slice(0, 4).map((order) => (
                  <div 
                    key={order._id} 
                    className={`px-5 py-4 flex items-center justify-between ${
                      isDarkMode ? 'hover:bg-dark-700' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${
                        isDarkMode ? 'bg-dark-700' : 'bg-gray-100'
                      }`}>
                        <CreditCard size={16} className="text-primary" />
                      </div>
                      <div>
                        <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {order.items?.length || 0} {order.items?.length === 1 ? 'Bot' : 'Bots'} Purchased
                        </p>
                        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          Order #{order._id.slice(-6)} • {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-primary">${order.totalAmount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions - Minimal */}
          <div>
            <h2 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => navigate('/bots')}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  isDarkMode 
                    ? 'bg-dark-800 border-gray-800 hover:border-primary/50' 
                    : 'bg-white border-primary/30 hover:border-primary shadow-sm hover:shadow-md hover:shadow-primary/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag size={18} className="text-primary" />
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    Browse Bots
                  </span>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
              <button
                onClick={() => navigate('/checkout')}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  isDarkMode 
                    ? 'bg-dark-800 border-gray-800 hover:border-primary/50' 
                    : 'bg-white border-primary/30 hover:border-primary shadow-sm hover:shadow-md hover:shadow-primary/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CreditCard size={18} className="text-primary" />
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    View Cart
                  </span>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
              <button
                onClick={() => navigate('/help-center')}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  isDarkMode 
                    ? 'bg-dark-800 border-gray-800 hover:border-primary/50' 
                    : 'bg-white border-primary/30 hover:border-primary shadow-sm hover:shadow-md hover:shadow-primary/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <HelpCircle size={18} className="text-primary" />
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    Get Support
                  </span>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
              <button
                onClick={() => navigate('/documentation')}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  isDarkMode 
                    ? 'bg-dark-800 border-gray-800 hover:border-primary/50' 
                    : 'bg-white border-primary/30 hover:border-primary shadow-sm hover:shadow-md hover:shadow-primary/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-primary" />
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    Documentation
                  </span>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
