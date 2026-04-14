import mongoose from 'mongoose';

const botSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Bot name is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0,
  },
  level: {
    type: String,
    required: [true, 'Level is required'],
    enum: ['Beginner', 'Pro Trader', 'Investor'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['beginner', 'pro-trader', 'investor'],
  },
  strategy: {
    type: String,
    required: [true, 'Strategy is required'],
  },
  keyFeatures: [{
    type: String,
  }],
  riskManagement: {
    maxTrades: {
      type: Number,
      default: 1,
    },
    riskPerTrade: {
      type: String,
    },
    stopLoss: {
      type: String,
    },
    additionalFeatures: [String],
  },
  recommendedCapital: {
    min: {
      type: Number,
      required: true,
    },
    max: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
  },
  platforms: [{
    type: String,
    enum: ['MT4', 'MT5', 'cTrader', 'TradingView'],
  }],
  version: {
    type: String,
    default: '1.0.0',
  },
  features: [{
    type: String,
  }],
  isTrial: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  stats: {
    winRate: Number,
    avgReturn: Number,
  },
  fileUrl: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

botSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Bot', botSchema);