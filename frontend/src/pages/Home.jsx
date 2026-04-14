import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp, Shield, Zap, BarChart3, ArrowRight, Check, Star } from 'lucide-react';
import BotCard from '../components/BotCard';
import TrialBanner from '../components/TrialBanner';
import { botAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const { isDarkMode } = useTheme();
  const [featuredBots, setFeaturedBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [livePerformance, setLivePerformance] = useState({
    todayProfit: 0,
    winRate: 0,
    trades: 0
  });
  const [dynamicStats, setDynamicStats] = useState({
    activeTraders: 0,
    tradesExecuted: 0,
    averageWinRate: 0,
    totalVolume: 0
  });
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

useEffect(() => {
    fetchFeaturedBots();
    initializeLivePerformance();
    
    const interval = setInterval(updateLivePerformance, 5000);
    return () => clearInterval(interval);
  }, []);

const fetchFeaturedBots = async () => {
    try {
      const response = await botAPI.getAll();
      if (response.data && response.data.bots) {
        setFeaturedBots(response.data.bots.slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching bots:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateDayProgress = () => {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const progress = (now - startOfDay) / (endOfDay - startOfDay);
    return Math.max(0, Math.min(1, progress));
  };

  const initializeLivePerformance = () => {
    const dayProgress = calculateDayProgress();
    const baseProfit = 500;
    const maxProfit = 5000;
    const liveBaseWinRate = 65;
    const liveMaxWinRate = 85;
    const baseTrades = 20;
    const maxTrades = 200;

    setLivePerformance({
      todayProfit: Math.floor(baseProfit + (maxProfit - baseProfit) * dayProgress),
      winRate: Math.floor(liveBaseWinRate + (liveMaxWinRate - liveBaseWinRate) * dayProgress),
      trades: Math.floor(baseTrades + (maxTrades - baseTrades) * dayProgress)
    });

    const baseActiveTraders = 7000;
    const maxActiveTraders = 12000;
    const baseTradesExecuted = 800000;
    const maxTradesExecuted = 1500000;
    const statsBaseWinRate = 70;
    const statsMaxWinRate = 85;
    const baseVolume = 400000000;
    const maxVolume = 700000000;

    setDynamicStats({
      activeTraders: Math.floor(baseActiveTraders + (maxActiveTraders - baseActiveTraders) * dayProgress),
      tradesExecuted: Math.floor(baseTradesExecuted + (maxTradesExecuted - baseTradesExecuted) * dayProgress),
      averageWinRate: Math.floor(statsBaseWinRate + (statsMaxWinRate - statsBaseWinRate) * dayProgress),
      totalVolume: Math.floor(baseVolume + (maxVolume - baseVolume) * dayProgress)
    });
  };

  const updateLivePerformance = () => {
    const dayProgress = calculateDayProgress();
    const targetProfit = 500 + (5000 - 500) * dayProgress;
    const liveTargetWinRate = 65 + (85 - 65) * dayProgress;
    const targetTrades = 20 + (200 - 20) * dayProgress;

    setLivePerformance(prev => {
      const profitChange = (targetProfit - prev.todayProfit) * 0.1;
      const winRateChange = (liveTargetWinRate - prev.winRate) * 0.1;
      const tradesChange = (targetTrades - prev.trades) * 0.1;

      return {
        todayProfit: Math.floor(prev.todayProfit + profitChange + (Math.random() - 0.5) * 100),
        winRate: Math.min(100, Math.max(0, Math.floor(prev.winRate + winRateChange + (Math.random() - 0.5) * 2))),
        trades: Math.max(0, Math.floor(prev.trades + tradesChange + (Math.random() - 0.5) * 3))
      };
    });

    const targetActiveTraders = 7000 + (12000 - 7000) * dayProgress;
    const targetTradesExecuted = 800000 + (1500000 - 800000) * dayProgress;
    const statsTargetWinRate = 70 + (85 - 70) * dayProgress;
    const targetVolume = 400000000 + (700000000 - 400000000) * dayProgress;

    setDynamicStats(prev => {
      const activeTradersChange = (targetActiveTraders - prev.activeTraders) * 0.05;
      const tradesExecutedChange = (targetTradesExecuted - prev.tradesExecuted) * 0.05;
      const winRateChange = (statsTargetWinRate - prev.averageWinRate) * 0.05;
      const volumeChange = (targetVolume - prev.totalVolume) * 0.05;

      return {
        activeTraders: Math.max(0, Math.floor(prev.activeTraders + activeTradersChange + (Math.random() - 0.5) * 50)),
        tradesExecuted: Math.max(0, Math.floor(prev.tradesExecuted + tradesExecutedChange + (Math.random() - 0.5) * 5000)),
        averageWinRate: Math.min(100, Math.max(0, Math.floor(prev.averageWinRate + winRateChange + (Math.random() - 0.5) * 1))),
        totalVolume: Math.max(0, Math.floor(prev.totalVolume + volumeChange + (Math.random() - 0.5) * 1000000))
      };
    });
  };

  const handleStartFreeTrial = () => {
    if (isAuthenticated) {
      navigate('/free-trial');
    } else {
      navigate('/register');
    }
  };

  const features = [
    {
      icon: TrendingUp,
      title: 'Automated Trading',
      description: 'Let our advanced algorithms handle your trades 24/7 while you focus on strategy.',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Built-in safeguards and stop-loss mechanisms to protect your investments.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Execute trades in milliseconds with our optimized trading infrastructure.',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Track performance with comprehensive analytics and detailed reporting.',
    },
  ];

const formatStatValue = (label, value) => {
    switch (label) {
      case 'Active Traders':
        return `${(value / 1000).toFixed(1)}K+`;
      case 'Trades Executed':
        return value >= 1000000 ? `${(value / 1000000).toFixed(1)}M+` : `${(value / 1000).toFixed(0)}K+`;
      case 'Average Win Rate':
        return `${value}%`;
      case 'Total Volume':
        return `$${(value / 1000000).toFixed(0)}M+`;
      default:
        return value.toLocaleString();
    }
  };

  const stats = [
    { label: 'Active Traders', value: formatStatValue('Active Traders', dynamicStats.activeTraders) },
    { label: 'Trades Executed', value: formatStatValue('Trades Executed', dynamicStats.tradesExecuted) },
    { label: 'Average Win Rate', value: formatStatValue('Average Win Rate', dynamicStats.averageWinRate) },
    { label: 'Total Volume', value: formatStatValue('Total Volume', dynamicStats.totalVolume) },
  ];

  const testimonials = [
    {
      name: 'John Smith',
      role: 'Professional Trader',
      content: 'FxAutoBots transformed my trading strategy. The automation saves me hours every day.',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      role: 'Investment Manager',
      content: 'Incredible results! My portfolio has grown 45% since using these trading bots.',
      rating: 5,
    },
    {
      name: 'Mike Chen',
      role: 'Day Trader',
      content: 'The free trial convinced me immediately. Best investment I\'ve made this year.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Automate Your
                <span className="text-gradient"> Forex Trading</span>
                <br />
                With AI-Powered Bots
              </h1>

              <p className={`text-xl mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Professional trading bots that work 24/7 to maximize your profits. 
                Start with our free 7-day trial, no credit card required.
              </p>

<div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  onClick={handleStartFreeTrial}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary text-lg px-8 py-4 w-full sm:w-auto"
                >
                  Start Free Trial
                </motion.button>
                <Link to="/bots">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto"
                  >
                    View All Bots
                  </motion.button>
                </Link>
              </div>

              <div className="mt-8 flex items-center space-x-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark border-2 border-black flex items-center justify-center text-black font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-primary mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>4.9/5 from 2,000+ reviews</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="card p-8"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Live Performance</h3>
                    <div className="flex items-center text-green-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
                      <span className="text-sm">Active</span>
                    </div>
                  </div>
                  
<div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Today's Profit</p>
                      <motion.p 
                        key={livePerformance.todayProfit}
                        initial={{ scale: 0.8, opacity: 0.5 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-3xl font-bold text-primary"
                      >
                        +${livePerformance.todayProfit.toLocaleString()}.50
                      </motion.p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-400">Win Rate</p>
                        <motion.p 
                          key={livePerformance.winRate}
                          initial={{ scale: 0.8, opacity: 0.5 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-xl font-bold"
                        >
                          {livePerformance.winRate}%
                        </motion.p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Trades</p>
                        <motion.p 
                          key={livePerformance.trades}
                          initial={{ scale: 0.8, opacity: 0.5 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-xl font-bold"
                        >
                          {livePerformance.trades}
                        </motion.p>
                      </div>
                    </div>

                  <div className={`h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-dark-700' : 'bg-gray-200'}`}>
                      <motion.div
                        key={livePerformance.winRate}
                        initial={{ width: '0%' }}
                        animate={{ width: `${livePerformance.winRate}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary to-primary-dark"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-2xl blur-xl"
              />
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-2xl blur-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-12 ${isDarkMode ? 'bg-dark-800/50' : 'bg-amber-50 border-y-2 border-primary/20'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
{stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.p 
                  key={stat.value}
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-3xl md:text-4xl font-bold text-primary mb-2"
                >
                  {stat.value}
                </motion.p>
                <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-gradient">FxAutoBots</span>
            </h2>
            <p className={`text-xl max-w-2xl mx-auto ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Advanced features designed to give you the competitive edge in forex trading.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`card text-center ${isDarkMode ? '' : 'shadow-lg'}`}
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                >
                  <feature.icon size={32} className="text-primary" />
                </motion.div>
                <h3 className={`text-xl font-bold mb-3 ${isDarkMode ? '' : 'text-gray-900'}`}>{feature.title}</h3>
                <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trial Banner */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TrialBanner />
        </div>
      </section>

      {/* Featured Bots */}
      <section className={`py-20 ${isDarkMode ? 'bg-dark-800/30' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Featured <span className="text-gradient">Trading Bots</span>
              </h2>
              <p className={`text-xl ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Our most popular and high-performing automated trading solutions.
              </p>
            </motion.div>

            <Link to="/bots">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="btn-secondary hidden md:flex items-center space-x-2"
              >
                <span>View All</span>
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className={`h-48 rounded-lg mb-4 ${isDarkMode ? 'bg-dark-700' : 'bg-gray-200'}`} />
                  <div className={`h-4 rounded w-3/4 mb-2 ${isDarkMode ? 'bg-dark-700' : 'bg-gray-200'}`} />
                  <div className={`h-4 rounded w-1/2 ${isDarkMode ? 'bg-dark-700' : 'bg-gray-200'}`} />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredBots.map((bot, index) => (
                <BotCard key={bot._id} bot={bot} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Trusted by <span className="text-gradient">Traders Worldwide</span>
            </h2>
            <p className={`text-xl ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              See what our community has to say about FxAutoBots.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`card ${isDarkMode ? '' : 'shadow-lg'}`}
              >
                <div className="flex text-primary mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className={`mb-6 italic ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>"{testimonial.content}"</p>
                <div>
                  <p className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{testimonial.name}</p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 border-2 border-primary/30 ${isDarkMode ? 'bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20' : 'bg-amber-50'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${isDarkMode ? '' : 'text-gray-900'}`}>
              Ready to Start Trading Smarter?
            </h2>
            <p className={`text-xl mb-8 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Join thousands of successful traders using FxAutoBots.
              Start your free 7-day trial today.
            </p>
<motion.button
              onClick={handleStartFreeTrial}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`btn-primary text-lg px-12 py-4 ${isDarkMode ? 'pulse-glow' : 'shadow-lg shadow-primary/40'}`}
            >
              Get Started Free
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;