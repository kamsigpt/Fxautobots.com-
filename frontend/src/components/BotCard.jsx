import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Check, TrendingUp, Activity, Target, Shield, Star, DollarSign, BarChart3 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const BotCard = ({ bot, index = 0 }) => {
  const { isDarkMode } = useTheme();
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(bot);
  };

  // Get bot icon based on name or category
  const getBotIcon = () => {
    const name = bot.name.toLowerCase();
    if (name.includes('trend')) return TrendingUp;
    if (name.includes('scalp') || name.includes('sniper')) return Target;
    if (name.includes('guard') || name.includes('recovery')) return Shield;
    if (name.includes('volatility') || name.includes('alpha')) return BarChart3;
    if (name.includes('range') || name.includes('session')) return Activity;
    return TrendingUp;
  };

  // Get category colors and styling
  const getCategoryStyle = () => {
    if (!isDarkMode) {
      switch (bot.category) {
        case 'beginner':
          return {
            bg: 'from-green-100 to-green-200',
            border: 'border-green-400',
            badge: 'bg-green-100 text-green-800 border-green-300',
            accent: 'text-green-600'
          };
        case 'pro-trader':
          return {
            bg: 'from-blue-100 to-blue-200',
            border: 'border-blue-400',
            badge: 'bg-blue-100 text-blue-800 border-blue-300',
            accent: 'text-blue-600'
          };
        case 'investor':
          return {
            bg: 'from-purple-100 to-purple-200',
            border: 'border-purple-400',
            badge: 'bg-purple-100 text-purple-800 border-purple-300',
            accent: 'text-purple-600'
          };
        default:
          return {
            bg: 'from-amber-100 to-amber-200',
            border: 'border-amber-400',
            badge: 'bg-amber-100 text-amber-800 border-amber-300',
            accent: 'text-amber-600'
          };
      }
    }
    
    switch (bot.category) {
      case 'beginner':
        return {
          bg: 'from-green-600/20 to-green-700/20',
          border: 'border-green-500/30',
          badge: 'bg-green-500/20 text-green-400 border-green-500/50',
          accent: 'text-green-400'
        };
      case 'pro-trader':
        return {
          bg: 'from-blue-600/20 to-blue-700/20',
          border: 'border-blue-500/30',
          badge: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
          accent: 'text-blue-400'
        };
      case 'investor':
        return {
          bg: 'from-purple-600/20 to-purple-700/20',
          border: 'border-purple-500/30',
          badge: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
          accent: 'text-purple-400'
        };
      default:
        return {
          bg: 'from-primary/20 to-primary-dark/20',
          border: 'border-primary/30',
          badge: 'bg-primary/20 text-primary border-primary/50',
          accent: 'text-primary'
        };
    }
  };

  const BotIcon = getBotIcon();
  const categoryStyle = getCategoryStyle();

  // Display key features (up to 3 on card)
  const displayFeatures = bot.keyFeatures?.slice(0, 3) || bot.features?.slice(0, 3) || [];

  return (
<motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group h-full"
    >
      <Link to={`/bots/${bot._id}`} className="block h-full">
        <div className={`card card-hover h-full relative overflow-hidden flex flex-col bg-gradient-to-br ${categoryStyle.bg} border ${categoryStyle.border}`}>
          
          {/* Level & Category Badges */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`px-3 py-1 ${categoryStyle.badge} text-xs font-bold rounded-full shadow-lg border`}
            >
              {bot.level}
            </motion.span>
            {bot.isTrial && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-3 py-1 bg-primary text-black text-xs font-bold rounded-full shadow-lg"
              >
                FREE TRIAL
              </motion.span>
            )}
          </div>

          {/* Header with Icon */}
          <div className="mb-4 relative">
            <div className="flex items-center justify-between mb-3">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.6 }}
                className={`w-14 h-14 bg-gradient-to-br ${categoryStyle.accent.replace('text-', 'from-')} to-${categoryStyle.accent.replace('text-', '').replace('-400', '-600')} rounded-xl flex items-center justify-center shadow-lg`}
              >
                <BotIcon size={28} className="text-white" />
              </motion.div>
              
              {bot.isActive && (
                <div className="flex items-center space-x-1 text-green-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-medium">Active</span>
                </div>
              )}
            </div>

          {/* Bot Name & Level */}
            <div>
              <h3 className={`text-lg font-bold group-hover:text-primary transition-colors leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {bot.name}
              </h3>
              <p className={`text-xs ${categoryStyle.accent} font-medium`}>
                {bot.level} Bot
              </p>
            </div>
          </div>

          {/* Description */}
          <p className={`text-sm mb-4 line-clamp-2 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {bot.description}
          </p>

          {/* Strategy Summary */}
          {bot.strategy && (
            <div className={`mb-4 p-3 rounded-lg border ${
              isDarkMode 
                ? 'bg-dark-700/30 border-gray-700/30' 
                : 'bg-gray-100 border-gray-200'
            }`}>
              <p className={`text-xs mb-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Strategy</p>
              <p className={`text-xs line-clamp-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{bot.strategy}</p>
            </div>
          )}

          {/* Key Features - Top 3 */}
          <div className="space-y-2 mb-4 flex-grow">
            {displayFeatures.map((feature, idx) => (
              <div key={idx} className={`flex items-start text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <Check size={14} className={`${categoryStyle.accent} mr-2 flex-shrink-0 mt-0.5`} />
                <span className="leading-tight">{feature}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          {bot.stats && (
            <div className={`grid grid-cols-2 gap-3 mb-4 p-3 rounded-lg border ${categoryStyle.border} ${
              isDarkMode ? 'bg-dark-700/30' : 'bg-gray-100'
            }`}>
              <div className="text-center">
                <p className={`text-xs mb-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Win Rate</p>
                <p className={`text-lg font-bold ${categoryStyle.accent}`}>{bot.stats.winRate}%</p>
              </div>
              <div className="text-center">
                <p className={`text-xs mb-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Avg Return</p>
                <p className={`text-lg font-bold ${categoryStyle.accent}`}>+{bot.stats.avgReturn}%</p>
              </div>
            </div>
          )}

          {/* Recommended Capital */}
          {bot.recommendedCapital && (
            <div className={`mb-4 p-3 rounded-lg border border-gray-700/30 ${
              isDarkMode ? 'bg-dark-700/30' : 'bg-gray-100'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign size={14} className={isDarkMode ? 'text-gray-400' : 'text-gray-500'} />
                  <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Recommended Capital</p>
                </div>
                <p className={`text-sm font-bold ${categoryStyle.accent}`}>
                  ${bot.recommendedCapital.min.toLocaleString()} - ${bot.recommendedCapital.max.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {/* Platform Badges */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {bot.platforms?.slice(0, 3).map((platform, idx) => (
              <span
                key={idx}
                className={`px-2 py-0.5 text-xs rounded border ${categoryStyle.border} ${
                  isDarkMode 
                    ? 'bg-dark-700/50 text-gray-400' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {platform}
              </span>
            ))}
          </div>

          {/* Price & CTA */}
          <div className={`flex items-center justify-between pt-4 border-t ${categoryStyle.border} mt-auto`}>
            <div>
              {bot.isTrial ? (
                <div>
                  <p className="text-2xl font-bold text-primary">FREE</p>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>7-day trial</p>
                </div>
              ) : (
                <div>
                  <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    ${bot.price}
                  </p>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>One-time</p>
                </div>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              disabled={isInCart(bot._id)}
              className={`px-4 py-2.5 rounded-lg font-semibold transition-all text-sm shadow-lg ${
                isInCart(bot._id)
                  ? 'bg-green-500/20 text-green-500 cursor-not-allowed border border-green-500/50'
                  : `bg-gradient-to-r ${categoryStyle.accent.replace('text-', 'from-')} to-${categoryStyle.accent.replace('text-', '').replace('-400', '-600')} text-white hover:shadow-lg`
              }`}
            >
              {isInCart(bot._id) ? (
                <span className="flex items-center gap-1">
                  <Check size={16} />
                  Added
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <ShoppingCart size={16} />
                  {bot.isTrial ? 'Try Free' : 'Buy Now'}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BotCard;