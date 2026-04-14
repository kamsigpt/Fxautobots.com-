import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import BotCard from '../components/BotCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { botAPI } from '../services/api';
import { frontendMockBots } from '../data/mockBots.js';

const BotCatalog = () => {
  const [bots, setBots] = useState([]);
  const [filteredBots, setFilteredBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchBots();
  }, []);

useEffect(() => {
    filterBots();
  }, [searchTerm, selectedPlatform, priceRange, selectedCategory, bots, searchParams]);

const fetchBots = async () => {
    try {
      // Temporary fix: Use mock data directly until backend API is fixed
      const activeBots = frontendMockBots.filter(bot => bot.isActive);
      setBots(activeBots);
      
      // Try API but don't fail if it doesn't work
      try {
        const response = await botAPI.getAll();
        if (response.data && response.data.bots) {
          setBots(response.data.bots);
        }
      } catch (apiError) {
        console.log('API unavailable, using mock data:', apiError.message);
      }
    } catch (error) {
      console.error('Error fetching bots:', error);
    } finally {
      setLoading(false);
    }
  };

const filterBots = () => {
    let filtered = [...bots];

    // Filter by trial if URL param is set
    const showTrial = searchParams.get('trial');
    if (showTrial === 'true') {
      filtered = filtered.filter(bot => bot.isTrial);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(bot =>
        bot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bot.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bot.level.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bot.strategy.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(bot => bot.category === selectedCategory);
    }

    // Platform filter
    if (selectedPlatform !== 'all') {
      filtered = filtered.filter(bot =>
        bot.platforms?.includes(selectedPlatform)
      );
    }

    // Price filter
    if (priceRange !== 'all') {
      filtered = filtered.filter(bot => {
        if (priceRange === 'free') return bot.isTrial || bot.price === 0;
        if (priceRange === 'under100') return bot.price < 100;
        if (priceRange === '100to500') return bot.price >= 100 && bot.price <= 500;
        if (priceRange === 'over500') return bot.price > 500;
        return true;
      });
    }

    setFilteredBots(filtered);
  };

const platforms = ['MT4', 'MT5', 'cTrader', 'TradingView'];
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'beginner', label: '🟢 Beginner Bots' },
    { value: 'pro-trader', label: '🔵 Pro Trader Bots' },
    { value: 'investor', label: '🟣 Investor Bots' },
  ];
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'free', label: 'Free Trial' },
    { value: 'under100', label: 'Under $100' },
    { value: '100to500', label: '$100 - $500' },
    { value: 'over500', label: 'Over $500' },
  ];

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {searchParams.get('trial') === 'true' ? (
              <>Free Trial <span className="text-gradient">Bots</span></>
            ) : (
              <>Trading <span className="text-gradient">Bots</span></>
            )}
          </h1>
          <p className="text-xl text-gray-400">
            {searchParams.get('trial') === 'true'
              ? 'Try our bots risk-free for 7 days'
              : 'Discover the perfect automated trading solution for your needs'}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search bots by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-12 w-full"
            />
          </div>

{/* Filter buttons */}
          <div className="flex flex-wrap gap-4">
            {/* Category filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm text-gray-400 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input w-full"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>{category.label}</option>
                ))}
              </select>
            </div>

            {/* Platform filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm text-gray-400 mb-2">Platform</label>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="input w-full"
              >
                <option value="all">All Platforms</option>
                {platforms.map(platform => (
                  <option key={platform} value={platform}>{platform}</option>
                ))}
              </select>
            </div>

            {/* Price filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm text-gray-400 mb-2">Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="input w-full"
              >
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-400">
            Showing {filteredBots.length} {filteredBots.length === 1 ? 'bot' : 'bots'}
          </p>
          <div className="flex items-center space-x-2">
            <SlidersHorizontal size={18} className="text-gray-400" />
            <span className="text-sm text-gray-400">Filters active</span>
          </div>
        </div>

{/* Bot grid */}
        {filteredBots.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Filter size={64} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-400 mb-2">No bots found</h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your filters or search criteria
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedPlatform('all');
                setPriceRange('all');
                setSelectedCategory('all');
              }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <div className="space-y-12">
            {/* Group by category */}
            {selectedCategory === 'all' && (
              <>
                {['beginner', 'pro-trader', 'investor'].map(category => {
                  const categoryBots = filteredBots.filter(bot => bot.category === category);
                  if (categoryBots.length === 0) return null;
                  
                  const categoryInfo = categories.find(c => c.value === category);
                  const categoryColors = {
                    'beginner': 'text-green-400 border-green-500/30',
                    'pro-trader': 'text-blue-400 border-blue-500/30',
                    'investor': 'text-purple-400 border-purple-500/30'
                  };
                  
                  return (
                    <div key={category}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6"
                      >
                        <h2 className={`text-2xl font-bold mb-2 ${categoryColors[category].split(' ')[0]}`}>
                          {categoryInfo?.label}
                        </h2>
                        <p className="text-gray-400">
                          {category === 'beginner' && 'Simple, safe bots perfect for learning automated trading'}
                          {category === 'pro-trader' && 'Advanced bots with sophisticated strategies for experienced traders'}
                          {category === 'investor' && 'Institutional-grade bots for serious capital growth and protection'}
                        </p>
                      </motion.div>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categoryBots.map((bot, index) => (
                          <BotCard key={bot._id} bot={bot} index={index} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
            
            {/* Single category view or no grouping */}
            {(selectedCategory !== 'all' || filteredBots.every(bot => bot.category === selectedCategory)) && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBots.map((bot, index) => (
                  <BotCard key={bot._id} bot={bot} index={index} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BotCatalog;