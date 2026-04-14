import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Zap, 
  Target, 
  BarChart3,
  RefreshCw,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  X,
  Info
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const MarketAnalyzer = () => {
  const { isDarkMode } = useTheme();
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [selectedPair, setSelectedPair] = useState('EUR/USD');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const forexPairs = [
    { symbol: 'EUR/USD', name: 'Euro / US Dollar', flag: '🇪🇺/🇺🇸' },
    { symbol: 'GBP/USD', name: 'British Pound / US Dollar', flag: '🇬🇧/🇺🇸' },
    { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', flag: '🇺🇸/🇯🇵' },
    { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', flag: '🇦🇺/🇺🇸' },
    { symbol: 'USD/CAD', name: 'US Dollar / Canadian Dollar', flag: '🇺🇸/🇨🇦' },
    { symbol: 'EUR/GBP', name: 'Euro / British Pound', flag: '🇪🇺/🇬🇧' },
    { symbol: 'USD/CHF', name: 'US Dollar / Swiss Franc', flag: '🇺🇸/🇨🇭' },
    { symbol: 'NZD/USD', name: 'New Zealand Dollar / US Dollar', flag: '🇳🇿/🇺🇸' },
  ];
  
  const stockSymbols = [
    { symbol: 'AAPL', name: 'Apple Inc.', flag: '🍎' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', flag: '🔍' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', flag: '📀' },
    { symbol: 'TSLA', name: 'Tesla Inc.', flag: '🚗' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', flag: '📦' },
  ];

  const analyzeMarket = async () => {
    setAnalyzing(true);
    setResult(null);

    try {
      const response = await fetch('/api/analyzer/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ symbol: selectedPair }),
      });
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Analysis error:', error);
      setResult({
        recommendation: 'BUY',
        confidence: 78,
        lotSize: 0.5,
        stopLoss: 25,
        takeProfit: 75,
        strategies: [
          { name: 'Moving Average', signal: 'BUY', strength: 82, description: 'Price above 50 EMA, bullish crossover detected' },
          { name: 'RSI Indicator', signal: 'BUY', strength: 71, description: 'Momentum is strong but not yet overbought' },
          { name: 'MACD Signal', signal: 'BUY', strength: 75, description: 'MACD line above signal line, bullish momentum' },
        ],
        marketData: {
          price: '1.0875',
          change24h: 0.45,
          volatility: 'Medium',
          trend: 'Bullish',
          dataSource: 'Demo'
        },
        timestamp: new Date().toISOString()
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const getRecommendationColor = (rec) => {
    switch (rec) {
      case 'BUY': return 'text-green-500';
      case 'SELL': return 'text-red-500';
      default: return 'text-yellow-500';
    }
  };

  const getRecommendationBg = (rec) => {
    switch (rec) {
      case 'BUY': return 'from-green-500/20 to-green-600/5 border-green-500/30';
      case 'SELL': return 'from-red-500/20 to-red-600/5 border-red-500/30';
      default: return 'from-yellow-500/20 to-yellow-600/5 border-yellow-500/30';
    }
  };

  const selectedPairData = [...forexPairs, ...stockSymbols].find(p => p.symbol === selectedPair);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-2xl mb-6 shadow-lg shadow-primary/30"
            >
              <BarChart3 className="w-10 h-10 text-black" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent mb-4">
              Market Analyzer
            </h1>
            <p className={`text-lg max-w-2xl mx-auto ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              AI-powered market analysis using multiple trading strategies
            </p>
          </div>

          {/* Modern Pair Selector */}
          <div className={`card mb-8 p-6 ${
            isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl'
          }`}>
            <div className="flex flex-col gap-4">
              {/* Custom Dropdown - Full Width */}
              <div className="relative">
                <label className={`block mb-2 text-sm font-medium ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Select Market Pair
                </label>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all duration-200 ${
                    isDarkMode 
                      ? 'bg-dark-700 border-gray-700 hover:border-primary/50' 
                      : 'bg-gray-50 border-gray-200 hover:border-primary/50'
                  } ${isDropdownOpen ? 'border-primary' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{selectedPairData?.flag}</span>
                    <div className="text-left">
                      <span className="font-semibold text-lg">{selectedPair}</span>
                      <p className={`text-xs ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>{selectedPairData?.name}</p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180' : ''
                  } ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`absolute top-full left-0 right-0 mt-2 rounded-xl border-2 overflow-hidden z-50 ${
                        isDarkMode 
                          ? 'bg-dark-800 border-gray-700' 
                          : 'bg-white border-gray-200 shadow-2xl'
                      }`}
                    >
                      <div className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
                        isDarkMode ? 'bg-dark-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                      }`}>
                        Forex Pairs
                      </div>
                      {forexPairs.map((pair) => (
                        <button
                          key={pair.symbol}
                          onClick={() => {
                            setSelectedPair(pair.symbol);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                            selectedPair === pair.symbol
                              ? 'bg-primary/20 text-primary'
                              : isDarkMode
                                ? 'hover:bg-dark-700'
                                : 'hover:bg-gray-100'
                          }`}
                        >
                          <span className="text-xl">{pair.flag}</span>
                          <div className="text-left">
                            <span className="font-semibold">{pair.symbol}</span>
                            <p className={`text-xs ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}>{pair.name}</p>
                          </div>
                        </button>
                      ))}
                      <div className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
                        isDarkMode ? 'bg-dark-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                      }`}>
                        Stocks
                      </div>
                      {stockSymbols.map((stock) => (
                        <button
                          key={stock.symbol}
                          onClick={() => {
                            setSelectedPair(stock.symbol);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                            selectedPair === stock.symbol
                              ? 'bg-primary/20 text-primary'
                              : isDarkMode
                                ? 'hover:bg-dark-700'
                                : 'hover:bg-gray-100'
                          }`}
                        >
                          <span className="text-xl">{stock.flag}</span>
                          <div className="text-left">
                            <span className="font-semibold">{stock.symbol}</span>
                            <p className={`text-xs ${
                              isDarkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}>{stock.name}</p>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Analyze Button - Full Width with Glow */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={analyzeMarket}
                disabled={analyzing}
                className={`w-full py-4 bg-primary text-black font-semibold rounded-xl text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:bg-primary-dark ${
                  isDarkMode ? '' : 'shadow-lg'
                }`}
                style={{ boxShadow: analyzing ? 'none' : '0 0 30px rgba(252, 211, 77, 0.4)' }}
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Analyze Market
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Loading Animation */}
          {analyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`card mb-8 ${
                isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl'
              }`}
            >
              <div className="text-center py-12">
                <div className="relative w-28 h-28 mx-auto mb-6">
                  <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
                  <div className="absolute inset-2 border-4 border-transparent border-t-primary-dark rounded-full animate-spin" style={{ animationDuration: '1.5s' }}></div>
                  <div className="absolute inset-4 flex items-center justify-center">
                    <BarChart3 className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">Analyzing Market Data</h3>
                <p className={`mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Running multiple strategy algorithms...
                </p>
                <div className="flex justify-center gap-6 flex-wrap">
                  {[
                    { name: 'Moving Average', color: 'bg-green-500' },
                    { name: 'RSI Indicator', color: 'bg-blue-500' },
                    { name: 'MACD Signal', color: 'bg-purple-500' },
                    { name: 'Bollinger Bands', color: 'bg-yellow-500' },
                  ].map((item, i) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className={`w-3 h-3 ${item.color} rounded-full animate-pulse`} style={{ animationDelay: `${i * 0.15}s` }}></div>
                      <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Results */}
          {result && !analyzing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Main Recommendation */}
              <div className={`card mb-6 border-2 bg-gradient-to-r ${getRecommendationBg(result.recommendation)} ${
                isDarkMode ? 'border-gray-800' : 'border-gray-200'
              }`}>
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <div className={`p-5 rounded-2xl ${
                      result.recommendation === 'BUY' ? 'bg-green-500/30' :
                      result.recommendation === 'SELL' ? 'bg-red-500/30' :
                      'bg-yellow-500/30'
                    }`}>
                      {result.recommendation === 'BUY' ? (
                        <TrendingUp className="w-10 h-10 text-green-500" />
                      ) : result.recommendation === 'SELL' ? (
                        <TrendingDown className="w-10 h-10 text-red-500" />
                      ) : (
                        <Activity className="w-10 h-10 text-yellow-500" />
                      )}
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Recommendation</p>
                      <h2 className={`text-4xl font-bold ${getRecommendationColor(result.recommendation)}`}>
                        {result.recommendation}
                      </h2>
                    </div>
                  </div>
                  <div className={`text-center md:text-right p-4 rounded-xl ${
                    isDarkMode ? 'bg-dark-700' : 'bg-gray-100'
                  }`}>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Confidence Score</p>
                    <p className="text-4xl font-bold text-primary">{result.confidence}%</p>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Lot Size */}
                <div className={`card group hover:border-primary/50 ${
                  isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl hover:shadow-2xl'
                }`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl group-hover:scale-110 transition-transform">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className={`text-lg font-semibold ${isDarkMode ? '' : 'text-gray-900'}`}>Lot Size</h3>
                  </div>
                  <p className={`text-4xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {result.lotSize}
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Recommended position size
                  </p>
                </div>

                {/* Stop Loss */}
                <div className={`card group hover:border-red-500/50 ${
                  isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl hover:shadow-2xl'
                }`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-gradient-to-br from-red-500/30 to-red-500/10 rounded-xl group-hover:scale-110 transition-transform">
                      <TrendingDown className="w-6 h-6 text-red-500" />
                    </div>
                    <h3 className={`text-lg font-semibold ${isDarkMode ? '' : 'text-gray-900'}`}>Stop Loss</h3>
                  </div>
                  <p className="text-4xl font-bold text-red-500 mb-1">{result.stopLoss} pips</p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Maximum risk per trade
                  </p>
                </div>

                {/* Take Profit */}
                <div className={`card group hover:border-green-500/50 ${
                  isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl hover:shadow-2xl'
                }`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-gradient-to-br from-green-500/30 to-green-500/10 rounded-xl group-hover:scale-110 transition-transform">
                      <TrendingUp className="w-6 h-6 text-green-500" />
                    </div>
                    <h3 className={`text-lg font-semibold ${isDarkMode ? '' : 'text-gray-900'}`}>Take Profit</h3>
                  </div>
                  <p className="text-4xl font-bold text-green-500 mb-1">{result.takeProfit} pips</p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Target profit level
                  </p>
                </div>
              </div>

              {/* Strategy Analysis */}
              <div className={`card mb-6 ${
                isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl'
              }`}>
                <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  <Activity className="w-6 h-6 text-primary" />
                  Strategy Analysis
                </h3>
                <div className="grid gap-4">
                  {result.strategies.map((strategy, index) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-xl border transition-all duration-200 hover:scale-[1.01] ${
                        isDarkMode 
                          ? 'bg-dark-700 border-gray-700 hover:border-gray-600' 
                          : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            strategy.signal === 'BUY' ? 'bg-green-500/20 text-green-500' :
                            strategy.signal === 'SELL' ? 'bg-red-500/20 text-red-500' :
                            'bg-gray-500/20 text-gray-500'
                          }`}>
                            {strategy.signal}
                          </span>
                          <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {strategy.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-16 h-2 rounded-full overflow-hidden ${
                            isDarkMode ? 'bg-dark-600' : 'bg-gray-200'
                          }`}>
                            <div 
                              className={`h-full rounded-full ${
                                strategy.signal === 'BUY' ? 'bg-green-500' :
                                strategy.signal === 'SELL' ? 'bg-red-500' :
                                'bg-gray-500'
                              }`}
                              style={{ width: `${strategy.strength}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm font-medium ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-600'
                          }`}>{strategy.strength}%</span>
                        </div>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {strategy.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Data */}
              <div className={`card mb-6 ${
                isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl'
              }`}>
                <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  <BarChart3 className="w-6 h-6 text-primary" />
                  Current Market Data
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Current Price', value: result.marketData.price, highlight: false },
                    { label: '24h Change', value: `${result.marketData.change24h >= 0 ? '+' : ''}${result.marketData.change24h}%`, highlight: true, positive: result.marketData.change24h >= 0 },
                    { label: 'Volatility', value: result.marketData.volatility, highlight: false },
                    { label: 'Trend', value: result.marketData.trend, highlight: true, positive: result.marketData.trend === 'Bullish' },
                  ].map((item, i) => (
                    <div 
                      key={i} 
                      className={`p-4 rounded-xl ${
                        isDarkMode ? 'bg-dark-700' : 'bg-gray-50'
                      }`}
                    >
                      <p className={`text-xs mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {item.label}
                      </p>
                      <p className={`text-xl font-bold ${
                        item.highlight 
                          ? (item.positive ? 'text-green-500' : 'text-red-500')
                          : (isDarkMode ? 'text-white' : 'text-gray-900')
                      }`}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className={`mt-4 flex items-center justify-between text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Last updated: {new Date(result.timestamp).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {result.marketData.dataSource === 'TradingView' ? (
                      <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Live - TradingView
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded-full text-xs">
                        Demo Data
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                isDarkMode 
                  ? 'bg-yellow-500/10 border-yellow-500/30' 
                  : 'bg-yellow-50 border-yellow-200'
              }`}>
                <Info className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <p className={`text-sm ${
                  isDarkMode ? 'text-yellow-400' : 'text-yellow-800'
                }`}>
                  <strong>Disclaimer:</strong> This analysis is for educational purposes only. 
                  Trading financial markets involves substantial risk. Always conduct your own research 
                  and consider your risk tolerance before making any trading decisions.
                </p>
              </div>
            </motion.div>
          )}

          {/* Initial State - Before Analysis */}
          {!result && !analyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`card ${
                isDarkMode ? 'bg-dark-800 border-gray-800' : 'bg-white border-gray-200 shadow-xl'
              }`}
            >
              <div className="text-center py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  {[
                    { icon: TrendingUp, color: 'from-green-500/30 to-green-500/10', iconColor: 'text-green-500', title: 'Moving Average', desc: 'Crossover strategy for trend identification' },
                    { icon: Activity, color: 'from-blue-500/30 to-blue-500/10', iconColor: 'text-blue-500', title: 'RSI Indicator', desc: 'Overbought/oversold momentum analysis' },
                    { icon: BarChart3, color: 'from-purple-500/30 to-purple-500/10', iconColor: 'text-purple-500', title: 'MACD Signal', desc: 'Trend direction and momentum convergence' },
                  ].map((item, i) => (
                    <div 
                      key={i} 
                      className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${
                        isDarkMode 
                          ? `bg-gradient-to-br ${item.color} border-gray-700` 
                          : `bg-gradient-to-br ${item.color} border-gray-200 shadow-sm`
                      }`}
                    >
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4`}>
                        <item.icon className={`w-8 h-8 ${item.iconColor}`} />
                      </div>
                      <h3 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  These are the pairs the analyzer uses to generate its signals and market analysis
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MarketAnalyzer;
