import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Bot from './models/Bot.js';

dotenv.config();

const seedBots = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing bots
    await Bot.deleteMany({});
    console.log('Cleared existing bots');

    // Sample bots
    const bots = [
      {
        name: 'FX Gold Master Pro',
        description: 'Advanced gold trading bot with AI-powered market analysis and risk management',
        price: 299.99,
        platforms: ['MT4', 'MT5'],
        version: '2.1.0',
        features: [
          'AI-powered market analysis',
          'Advanced risk management',
          'Multi-timeframe analysis',
          'Automatic lot sizing',
          'News filter',
          'Customizable parameters'
        ],
        isTrial: false,
        isActive: true,
        stats: {
          winRate: 87.5,
          avgReturn: 15.3
        }
      },
      {
        name: 'Scalping Thunder',
        description: 'High-frequency scalping bot designed for major currency pairs',
        price: 199.99,
        platforms: ['MT4', 'MT5'],
        version: '1.5.2',
        features: [
          'High-frequency trading',
          'Low latency execution',
          'Built-in spread filter',
          'Smart entry/exit points',
          'Risk calculator',
          'Real-time monitoring'
        ],
        isTrial: false,
        isActive: true,
        stats: {
          winRate: 72.8,
          avgReturn: 8.7
        }
      },
      {
        name: 'Grid Master Elite',
        description: 'Grid trading system with adaptive grid spacing and trend detection',
        price: 449.99,
        platforms: ['MT5', 'cTrader'],
        version: '3.0.1',
        features: [
          'Adaptive grid system',
          'Trend detection algorithm',
          'Hedge mode support',
          'Multiple currency pairs',
          'Advanced statistics',
          'Remote monitoring'
        ],
        isTrial: false,
        isActive: true,
        stats: {
          winRate: 91.2,
          avgReturn: 22.1
        }
      },
      {
        name: 'FX AutoTrader Trial',
        description: 'Free trial version of our flagship trading bot with limited features',
        price: 0,
        platforms: ['MT4'],
        version: '1.0.0-trial',
        features: [
          'Basic market analysis',
          'Standard risk management',
          'Single currency pair',
          '7-day trial period',
          'Email support',
          'Basic statistics'
        ],
        isTrial: true,
        isActive: true,
        stats: {
          winRate: 68.5,
          avgReturn: 5.2
        }
      },
      {
        name: 'News Trader Pro',
        description: 'Economic news trading bot with sentiment analysis',
        price: 349.99,
        platforms: ['MT5', 'TradingView'],
        version: '2.3.0',
        features: [
          'News sentiment analysis',
          'Economic calendar integration',
          'Volatility filter',
          'Pre-news positioning',
          'Post-news strategy',
          'Risk events detector'
        ],
        isTrial: false,
        isActive: true,
        stats: {
          winRate: 79.3,
          avgReturn: 18.9
        }
      },
      {
        name: 'Breakout Hunter',
        description: 'Breakout trading bot with support and resistance detection',
        price: 279.99,
        platforms: ['MT4', 'MT5'],
        version: '1.8.5',
        features: [
          'Automatic S/R detection',
          'Breakout confirmation',
          'False breakout filter',
          'Volume analysis',
          'Multi-timeframe support',
          'Custom indicators'
        ],
        isTrial: false,
        isActive: true,
        stats: {
          winRate: 75.6,
          avgReturn: 12.4
        }
      }
    ];

    await Bot.insertMany(bots);
    console.log('Sample bots created successfully');

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding bots:', error);
    process.exit(1);
  }
};

seedBots();