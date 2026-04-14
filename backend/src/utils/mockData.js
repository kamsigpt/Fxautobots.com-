// Mock data for development without MongoDB
export const mockBots = [
  // 1. TrendStart EA
  {
    _id: '1',
    name: 'TrendStart EA',
    level: 'Beginner',
    category: 'beginner',
    description: 'A beginner-friendly trend-following bot designed to trade simple market moves with strong risk control.',
    price: 50,
    platforms: ['MT4', 'MT5'],
    version: '1.0.0',
    strategy: 'Basic trend-following using moving averages. Trades only clear trends and avoids noisy conditions.',
    keyFeatures: [
      'Moving average trend confirmation',
      'Low trade frequency',
      'Fixed stop loss & take profit',
      'No grid or martingale',
    ],
    riskManagement: {
      maxTrades: 1,
      riskPerTrade: 'Fixed risk per trade',
      stopLoss: 'Auto stop-loss on every trade',
      additionalFeatures: [
        'Max 1 trade at a time',
        'Fixed risk per trade',
        'Auto stop-loss on every trade',
      ],
    },
    recommendedCapital: {
      min: 300,
      max: 1000,
      currency: 'USD',
    },
    features: [
      'EMA trend-based entries',
      'High-probability setups only',
      'Automatic stop loss & take profit',
      'Low trade frequency',
      'Built-in risk management',
      'Clear trend detection',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 55,
      avgReturn: 8.5,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 2. RangeBasics EA
  {
    _id: '2',
    name: 'RangeBasics EA',
    level: 'Beginner',
    category: 'beginner',
    description: 'Trades price reversals inside clear market ranges using conservative entry rules.',
    price: 80,
    platforms: ['MT4', 'MT5'],
    version: '1.0.0',
    strategy: 'Range trading using support/resistance concepts commonly taught to beginners.',
    keyFeatures: [
      'Range high / low detection',
      'Trades sideways markets only',
      'Small, consistent targets',
      'No averaging down',
    ],
    riskManagement: {
      maxTrades: 1,
      riskPerTrade: 'Tight stop-loss',
      stopLoss: 'Fixed stop-loss',
      additionalFeatures: [
        'Tight stop-loss',
        'One position per symbol',
        'No overtrading logic',
      ],
    },
    recommendedCapital: {
      min: 500,
      max: 1500,
      currency: 'USD',
    },
    features: [
      'Bollinger Band strategy',
      'RSI overbought/oversold filter',
      'No martingale or grid',
      'Consistent trade sizing',
      'Range market specialist',
      'Fair value targeting',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 63,
      avgReturn: 9.8,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 3. SessionIntro EA
  {
    _id: '3',
    name: 'SessionIntro EA',
    level: 'Beginner',
    category: 'beginner',
    description: 'Designed to help beginners trade structured market sessions with minimal complexity.',
    price: 100,
    platforms: ['MT4', 'MT5'],
    version: '1.0.0',
    strategy: 'Simple session-based breakout strategy focused on the London open.',
    keyFeatures: [
      'London session only',
      'One trade per day',
      'Breakout-based entries',
      'Clear time rules',
    ],
    riskManagement: {
      maxTrades: 1,
      riskPerTrade: 'Fixed risk per trade',
      stopLoss: 'Fixed stop-loss',
      additionalFeatures: [
        'Daily trade limit',
        'Fixed stop-loss',
        'No revenge trading',
      ],
    },
    recommendedCapital: {
      min: 800,
      max: 2000,
      currency: 'USD',
    },
    features: [
      'London session only',
      'One trade per day maximum',
      'Breakout confirmation logic',
      'Fixed risk per trade',
      'Asian range compression filter',
      'Time-based execution',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 67,
      avgReturn: 12.4,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 4. TrendPrecision EA
  {
    _id: '4',
    name: 'TrendPrecision EA',
    level: 'Pro Trader',
    category: 'pro-trader',
    description: 'A precision trend bot designed for traders who want fewer but higher-quality trades.',
    price: 150,
    platforms: ['MT4', 'MT5', 'cTrader'],
    version: '1.0.0',
    strategy: 'Multi-timeframe trend-following with volatility filtering.',
    keyFeatures: [
      'Multi-timeframe trend confirmation',
      'Volatility filters',
      'Dynamic stop placement',
      'Reduced false signals',
    ],
    riskManagement: {
      maxTrades: 2,
      riskPerTrade: '0.5% – 1.5%',
      stopLoss: 'Volatility-adjusted SL',
      additionalFeatures: [
        'Volatility-adjusted SL',
        'Trade cooldown after losses',
        'Max drawdown guard',
      ],
    },
    recommendedCapital: {
      min: 2000,
      max: 5000,
      currency: 'USD',
    },
    features: [
      'Higher timeframe trend filter',
      'Multi-timeframe analysis',
      'Volatility filtering',
      'Advanced position protection',
      'Dynamic stop management',
      'Reduced false signals',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 58,
      avgReturn: 14.2,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 5. MarketStructure Pro EA
  {
    _id: '5',
    name: 'MarketStructure Pro EA',
    level: 'Pro Trader',
    category: 'pro-trader',
    description: 'Built for experienced traders who understand structure, momentum, and timing.',
    price: 180,
    platforms: ['MT5', 'cTrader'],
    version: '1.0.0',
    strategy: 'Trades breakouts and pullbacks based on market structure and momentum.',
    keyFeatures: [
      'Structure-based entries',
      'Momentum confirmation',
      'Pullback logic',
      'Adaptive trade management',
    ],
    riskManagement: {
      maxTrades: 3,
      riskPerTrade: '0.5% – 1.5%',
      stopLoss: 'Dynamic SL',
      additionalFeatures: [
        'Partial profit taking',
        'Breakeven automation',
        'Equity protection rules',
      ],
    },
    recommendedCapital: {
      min: 3000,
      max: 8000,
      currency: 'USD',
    },
    features: [
      'Market structure analysis',
      'Momentum confirmation',
      'Pullback trading logic',
      'Adaptive trade management',
      'Partial profit taking',
      'Breakeven automation',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 65,
      avgReturn: 16.8,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 6. VolatilityEdge EA
  {
    _id: '6',
    name: 'VolatilityEdge EA',
    level: 'Pro Trader',
    category: 'pro-trader',
    description: 'Designed to exploit high-probability volatility expansions while tightly controlling downside risk.',
    price: 250,
    platforms: ['MT4', 'MT5'],
    version: '1.0.0',
    strategy: 'Volatility expansion strategy combined with trend bias.',
    keyFeatures: [
      'Volatility breakout logic',
      'Trend bias enforcement',
      'Smart trailing stops',
      'Session filters',
    ],
    riskManagement: {
      maxTrades: 2,
      riskPerTrade: '0.5% – 1.5%',
      stopLoss: 'ATR-based stop-loss',
      additionalFeatures: [
        'ATR-based stop-loss',
        'Daily loss limit',
        'Auto shutdown on drawdown',
      ],
    },
    recommendedCapital: {
      min: 5000,
      max: 15000,
      currency: 'USD',
    },
    features: [
      'Volatility breakout detection',
      'Trend bias enforcement',
      'Smart trailing stops',
      'Session filters',
      'ATR-based risk management',
      'Daily loss limits',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 71,
      avgReturn: 19.5,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 7. AlphaFusion EA
  {
    _id: '7',
    name: 'AlphaFusion EA',
    level: 'Investor',
    category: 'investor',
    description: 'A diversified trading engine designed for long-term capital growth with minimal drawdown.',
    price: 500,
    platforms: ['MT5', 'cTrader'],
    version: '1.0.0',
    strategy: 'Combines trend-following, range trading, and volatility strategies into one system.',
    keyFeatures: [
      'Multi-strategy execution',
      'Market condition detection',
      'Strategy switching logic',
      'Trade clustering control',
    ],
    riskManagement: {
      maxTrades: 5,
      riskPerTrade: '0.25% – 0.75%',
      stopLoss: 'Dynamic SL',
      additionalFeatures: [
        'Portfolio-style risk allocation',
        'Max equity drawdown cap',
        'Dynamic position sizing',
      ],
    },
    recommendedCapital: {
      min: 10000,
      max: 30000,
      currency: 'USD',
    },
    features: [
      'Multi-strategy execution',
      'Market condition detection',
      'Strategy switching logic',
      'Portfolio risk management',
      'Dynamic position sizing',
      'Trade clustering control',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 74,
      avgReturn: 22.3,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 8. InstitutionalGuard EA
  {
    _id: '8',
    name: 'InstitutionalGuard EA',
    level: 'Investor',
    category: 'investor',
    description: 'Built for serious investors seeking steady performance with institutional-grade risk management.',
    price: 800,
    platforms: ['MT5', 'cTrader'],
    version: '1.0.0',
    strategy: 'Advanced capital protection system combining multiple proven trading methodologies.',
    keyFeatures: [
      'Multiple strategy layers',
      'Adaptive market regime detection',
      'Correlation-aware trade filtering',
      'Advanced trade lifecycle management',
    ],
    riskManagement: {
      maxTrades: 8,
      riskPerTrade: '0.25% – 0.75%',
      stopLoss: 'Advanced SL',
      additionalFeatures: [
        'Hard equity stop',
        'Daily & weekly loss limits',
        'Risk scaling based on performance',
        'Automatic risk reduction after drawdowns',
      ],
    },
    recommendedCapital: {
      min: 25000,
      max: 100000,
      currency: 'USD',
    },
    features: [
      'Multiple strategy layers',
      'Adaptive market regime detection',
      'Correlation-aware trade filtering',
      'Advanced trade lifecycle management',
      'Institutional-grade risk controls',
      'Capital protection focus',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 85,
      avgReturn: 28.7,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 9. AdaptiveTrader EA (kept as additional pro-trader bot)
  {
    _id: '9',
    name: 'AdaptiveTrader EA',
    level: 'Pro Trader',
    category: 'pro-trader',
    description: 'Adjusts its trading behavior based on market conditions such as trend strength and volatility.',
    price: 250,
    platforms: ['MT4', 'MT5', 'cTrader'],
    version: '1.5.0',
    strategy: 'Multi-strategy adaptation based on market regime detection.',
    keyFeatures: [
      'Trend & range detection',
      'Dynamic risk adjustment',
      'Volatility filtering',
      'Market-aware logic',
      'Adaptive strategy switching',
      'Rule-based intelligence',
    ],
    riskManagement: {
      maxTrades: 3,
      riskPerTrade: '0.5% – 1.5%',
      stopLoss: 'Dynamic SL',
      additionalFeatures: [
        'Market regime detection',
        'Strategy switching logic',
        'Dynamic position sizing',
      ],
    },
    recommendedCapital: {
      min: 4000,
      max: 12000,
      currency: 'USD',
    },
    features: [
      'Trend & range detection',
      'Dynamic risk adjustment',
      'Volatility filtering',
      'Market-aware logic',
      'Adaptive strategy switching',
      'Rule-based intelligence',
    ],
    isTrial: false,
    isActive: true,
    stats: {
      winRate: 77,
      avgReturn: 15.8,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // 10. FREE TRIAL BOT
  {
    _id: '10',
    name: 'FxAutoBots Trial EA',
    level: 'Beginner',
    category: 'beginner',
    description: 'A low-risk trial bot designed to demonstrate automated trading with minimal exposure.',
    price: 0,
    platforms: ['MT4', 'MT5'],
    version: '1.0.0',
    strategy: 'Ultra-conservative approach with fixed micro lot sizing and maximum one trade per day.',
    keyFeatures: [
      'Fixed micro lot size',
      'Maximum one trade per day',
      'Built-in expiry protection',
      'Beginner friendly',
      'Ultra-safe settings',
      '7-day trial access',
    ],
    riskManagement: {
      maxTrades: 1,
      riskPerTrade: 'Fixed micro lots',
      stopLoss: 'Fixed stop-loss',
      additionalFeatures: [
        'Fixed micro lot sizing',
        'Maximum one trade per day',
        '7-day trial period',
        'No overtrading protection',
      ],
    },
    recommendedCapital: {
      min: 100,
      max: 500,
      currency: 'USD',
    },
    features: [
      'Fixed micro lot size',
      'Maximum one trade per day',
      'Built-in expiry protection',
      'Beginner friendly',
      'Ultra-safe settings',
      '7-day trial access',
    ],
    isTrial: true,
    isActive: true,
    stats: {
      winRate: 60,
      avgReturn: 7.2,
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
];

export const mockUsers = [
  {
    _id: '1',
    name: 'Admin User',
    email: 'admin@fxautobots.com',
    password: 'Admin@123456',
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// In-memory storage for newly registered users (will be reset on server restart)
let registeredUsers = [];

// Functions to manage registered users
export const addRegisteredUser = (user) => {
  registeredUsers.push(user);
};

export const getRegisteredUsers = () => registeredUsers;

export const findRegisteredUser = (email) => {
  return registeredUsers.find(u => u.email === email);
};

export const getAllUsers = () => [...mockUsers, ...registeredUsers];

export const mockOrders = [
  {
    _id: '1',
    user: '1',
    items: ['1', '2'],
    total: 499.98,
    status: 'completed',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];