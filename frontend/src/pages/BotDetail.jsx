import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Check, TrendingUp, Shield, Zap, Star, DollarSign, Target, BarChart3, Activity } from 'lucide-react';
import { botAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { frontendMockBots } from '../data/mockBots.js';

const BotDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bot, setBot] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    fetchBot();
  }, [id]);

const fetchBot = async () => {
    try {
      // Temporary fix: Use mock data directly until backend API is fixed
      const mockBot = frontendMockBots.find(bot => bot._id === id);
      if (mockBot) {
        setBot(mockBot);
      }
      
      // Try API but don't fail if it doesn't work
      try {
        const response = await botAPI.getById(id);
        if (response.data && response.data.bot) {
          setBot(response.data.bot);
        }
      } catch (apiError) {
        console.log('API unavailable, using mock data:', apiError.message);
        if (!mockBot) {
          setBot(null);
        }
      }
    } catch (error) {
      console.error('Error fetching bot:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!bot) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Bot not found</h2>
          <button onClick={() => navigate('/bots')} className="btn-primary">
            Browse Bots
          </button>
        </div>
      </div>
    );
  }

// Get category styling
  const getCategoryStyle = () => {
    switch (bot.category) {
      case 'beginner':
        return {
          bg: 'from-green-600/20 to-green-700/20',
          border: 'border-green-500/30',
          badge: 'bg-green-500/20 text-green-400 border-green-500/50',
          accent: 'text-green-400',
          icon: Activity,
          iconBg: 'from-green-500 to-green-600'
        };
      case 'pro-trader':
        return {
          bg: 'from-blue-600/20 to-blue-700/20',
          border: 'border-blue-500/30',
          badge: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
          accent: 'text-blue-400',
          icon: Target,
          iconBg: 'from-blue-500 to-blue-600'
        };
      case 'investor':
        return {
          bg: 'from-purple-600/20 to-purple-700/20',
          border: 'border-purple-500/30',
          badge: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
          accent: 'text-purple-400',
          icon: BarChart3,
          iconBg: 'from-purple-500 to-purple-600'
        };
      default:
        return {
          bg: 'from-primary/20 to-primary-dark/20',
          border: 'border-primary/30',
          badge: 'bg-primary/20 text-primary border-primary/50',
          accent: 'text-primary',
          icon: TrendingUp,
          iconBg: 'from-primary to-primary-dark'
        };
    }
  };

  const categoryStyle = getCategoryStyle();
  const CategoryIcon = categoryStyle.icon;
  const features = bot.keyFeatures || bot.features || [];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-400 hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Bots
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
{/* Left Column - Bot Image/Demo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={`card p-8 mb-6 bg-gradient-to-br ${categoryStyle.bg} border ${categoryStyle.border}`}>
              <div className={`w-32 h-32 bg-gradient-to-br ${categoryStyle.iconBg} rounded-3xl flex items-center justify-center mx-auto mb-6`}>
                <CategoryIcon size={64} className="text-white" />
              </div>
              
              {/* Level Badge */}
              <div className={`inline-block px-4 py-2 ${categoryStyle.badge} font-bold rounded-full mb-4 border`}>
                {bot.level} Bot
              </div>
              
              {bot.isActive && (
                <div className="flex items-center justify-center text-green-500 mb-4">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
                  <span className="text-sm">Currently Active</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className={`p-4 bg-dark-700/50 rounded-lg border ${categoryStyle.border}`}>
                  <p className="text-gray-400 text-sm mb-1">Win Rate</p>
                  <p className={`text-2xl font-bold ${categoryStyle.accent}`}>
                    {bot.stats?.winRate || '75'}%
                  </p>
                </div>
                <div className={`p-4 bg-dark-700/50 rounded-lg border ${categoryStyle.border}`}>
                  <p className="text-gray-400 text-sm mb-1">Avg Return</p>
                  <p className={`text-2xl font-bold ${categoryStyle.accent}`}>
                    +{bot.stats?.avgReturn || '12'}%
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Shield className="text-primary" size={24} />
                <div>
                  <p className="font-semibold">Secure & Reliable</p>
                  <p className="text-sm text-gray-400">Tested by 1000+ traders</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="text-primary" size={24} />
                <div>
                  <p className="font-semibold">Highly Rated</p>
                  <p className="text-sm text-gray-400">4.8/5 average rating</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="text-primary" size={24} />
                <div>
                  <p className="font-semibold">Instant Setup</p>
                  <p className="text-sm text-gray-400">Get started in minutes</p>
                </div>
              </div>
            </div>
          </motion.div>

{/* Right Column - Bot Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-4 mb-4">
              {bot.isTrial && (
                <div className="inline-block px-4 py-2 bg-primary text-black font-bold rounded-full">
                  FREE 7-DAY TRIAL
                </div>
              )}
              <div className={`px-4 py-2 ${categoryStyle.badge} font-bold rounded-full border`}>
                {bot.level}
              </div>
            </div>

            <h1 className="text-4xl font-bold mb-4">{bot.name}</h1>
            
            <div className="flex items-center mb-6">
              <div className="flex text-primary mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <span className="text-gray-400">(128 reviews)</span>
            </div>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {bot.description}
            </p>

            {/* Strategy Section */}
            {bot.strategy && (
              <div className="mb-8 p-6 bg-dark-800 rounded-xl border border-gray-700">
                <h3 className="text-xl font-bold mb-3 text-white">Trading Strategy</h3>
                <p className="text-gray-300 leading-relaxed">{bot.strategy}</p>
              </div>
            )}

            {/* Price */}
            <div className="mb-8 p-6 bg-dark-800 rounded-xl border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  {bot.isTrial ? (
                    <>
                      <p className="text-4xl font-bold text-primary">FREE</p>
                      <p className="text-gray-400 mt-1">7-day trial access</p>
                    </>
                  ) : (
                    <>
                      <p className="text-4xl font-bold text-white">${bot.price}</p>
                      <p className="text-gray-400 mt-1">One-time payment</p>
                    </>
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addToCart(bot)}
                  disabled={isInCart(bot._id)}
                  className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all ${
                    isInCart(bot._id)
                      ? 'bg-green-500/20 text-green-500 cursor-not-allowed'
                      : 'bg-primary text-black hover:bg-primary-dark'
                  }`}
                >
                  {isInCart(bot._id) ? (
                    <span className="flex items-center">
                      <Check size={20} className="mr-2" />
                      In Cart
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <ShoppingCart size={20} className="mr-2" />
                      Add to Cart
                    </span>
                  )}
                </motion.button>
              </div>
            </div>

{/* Key Features */}
            {features.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center"
                    >
                      <Check className={`${categoryStyle.accent} mr-3 flex-shrink-0`} size={20} />
                      <span className="text-gray-300">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Risk Management */}
            {bot.riskManagement && (
              <div className="mb-8 p-6 bg-dark-800 rounded-xl border border-gray-700">
                <h3 className="text-xl font-bold mb-4 text-white flex items-center">
                  <Shield className="mr-2" size={24} />
                  Risk Management
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Max Trades:</span>
                    <span className="text-white font-medium">{bot.riskManagement.maxTrades}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Risk Per Trade:</span>
                    <span className="text-white font-medium">{bot.riskManagement.riskPerTrade || 'Fixed'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Stop Loss:</span>
                    <span className="text-white font-medium">{bot.riskManagement.stopLoss}</span>
                  </div>
                  {bot.riskManagement.additionalFeatures?.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <p className="text-sm text-gray-400 mb-2">Additional Features:</p>
                      <div className="space-y-2">
                        {bot.riskManagement.additionalFeatures.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm">
                            <Check size={16} className={`${categoryStyle.accent} mr-2`} />
                            <span className="text-gray-300">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Recommended Capital */}
            {bot.recommendedCapital && (
              <div className="mb-8 p-6 bg-dark-800 rounded-xl border border-gray-700">
                <h3 className="text-xl font-bold mb-4 text-white flex items-center">
                  <DollarSign className="mr-2" size={24} />
                  Recommended Capital
                </h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-3xl font-bold ${categoryStyle.accent}`}>
                      ${bot.recommendedCapital.min.toLocaleString()} - ${bot.recommendedCapital.max.toLocaleString()}
                    </p>
                    <p className="text-gray-400 mt-1">{bot.recommendedCapital.currency}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Suitable for</p>
                    <p className={`font-medium ${categoryStyle.accent}`}>{bot.level} traders</p>
                  </div>
                </div>
              </div>
            )}

            {/* Platforms */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Compatible Platforms</h2>
              <div className="flex flex-wrap gap-3">
                {bot.platforms?.map((platform, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-dark-700 text-gray-300 rounded-lg border border-gray-600"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>

            {/* Version Info */}
            <div className="text-sm text-gray-400">
              <p>Version: {bot.version || '1.0.0'}</p>
              <p>Last Updated: {new Date(bot.updatedAt).toLocaleDateString()}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BotDetail;