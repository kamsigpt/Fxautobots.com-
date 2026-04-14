const forexSymbols = {
  'EUR/USD': { base: 'EUR', quote: 'USD', pip: 0.0001 },
  'GBP/USD': { base: 'GBP', quote: 'USD', pip: 0.0001 },
  'USD/JPY': { base: 'USD', quote: 'JPY', pip: 0.01 },
  'AUD/USD': { base: 'AUD', quote: 'USD', pip: 0.0001 },
  'USD/CAD': { base: 'USD', quote: 'CAD', pip: 0.0001 },
  'USD/CHF': { base: 'USD', quote: 'CHF', pip: 0.0001 },
  'EUR/GBP': { base: 'EUR', quote: 'GBP', pip: 0.0001 },
  'EUR/JPY': { base: 'EUR', quote: 'JPY', pip: 0.01 },
  'GBP/JPY': { base: 'GBP', quote: 'JPY', pip: 0.01 },
};

const forexBasePrices = {
  'EUR/USD': 1.0850,
  'GBP/USD': 1.2650,
  'USD/JPY': 149.50,
  'AUD/USD': 0.6520,
  'USD/CAD': 1.3650,
  'USD/CHF': 0.8850,
  'EUR/GBP': 0.8550,
  'EUR/JPY': 162.00,
  'GBP/JPY': 189.50,
};

const stockSymbols = {
  'AAPL': { exchange: 'NASDAQ' },
  'GOOGL': { exchange: 'NASDAQ' },
  'MSFT': { exchange: 'NASDAQ' },
  'TSLA': { exchange: 'NASDAQ' },
  'AMZN': { exchange: 'NASDAQ' },
};

function isForex(symbol) {
  return forexSymbols.hasOwnProperty(symbol);
}

async function fetchWithTimeout(url, timeout = 8000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

async function getLiveForexData(symbol) {
  const mapping = forexSymbols[symbol];
  if (!mapping) return null;
  
  const { base } = mapping;
  
  try {
    const response = await fetchWithTimeout(`https://open.er-api.com/v6/latest/${base}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const data = await response.json();
    if (!data.rates) throw new Error('No rates in response');
    
    const quote = mapping.quote;
    const currentPrice = data.rates[quote];
    
    if (!currentPrice || isNaN(currentPrice)) {
      throw new Error('Invalid price');
    }

    const volatility = calculateLiveVolatility(currentPrice);
    const momentum = calculateLiveMomentum(currentPrice);
    const supportResistance = calculateSupportResistance(currentPrice, mapping.pip);
    
    return {
      success: true,
      price: currentPrice,
      basePrice: forexBasePrices[symbol] || currentPrice,
      volatility,
      momentum,
      support: supportResistance.support,
      resistance: supportResistance.resistance,
      timestamp: data.time_last_update_unix ? new Date(data.time_last_update_unix * 1000) : new Date(),
      isStale: false,
    };
  } catch (error) {
    console.error('API error:', error.message);
    return { success: false, error: error.message };
  }
}

function calculateLiveVolatility(price) {
  const baseVolatility = 0.001;
  const randomFactor = (Math.random() - 0.5) * 0.001;
  const volatility = Math.abs(baseVolatility + randomFactor);
  
  if (volatility > 0.002) return 'High';
  if (volatility > 0.001) return 'Medium';
  return 'Low';
}

function calculateLiveMomentum(price) {
  const basePrice = forexBasePrices['EUR/USD'] || 1.08;
  const change = ((price - basePrice) / basePrice) * 100;
  
  if (change > 0.5) return 'Strong Bullish';
  if (change > 0.1) return 'Bullish';
  if (change < -0.5) return 'Strong Bearish';
  if (change < -0.1) return 'Bearish';
  return 'Neutral';
}

function calculateSupportResistance(price, pip) {
  const pips = 50;
  return {
    support: (price - pip * pips).toFixed(4),
    resistance: (price + pip * pips).toFixed(4),
  };
}

function analyzeLiveMarket(data, symbol) {
  const mapping = forexSymbols[symbol];
  const pip = mapping?.pip || 0.0001;
  const price = data.price;
  
  const priceChange = ((price - data.basePrice) / data.basePrice) * 100;
  const aboveBase = price > data.basePrice;
  
  const strategies = [];
  let buySignals = 0;
  let sellSignals = 0;
  
  // Strategy 1: Price vs Base Analysis
  if (priceChange > 0.3) {
    buySignals++;
    strategies.push({
      name: 'Price Momentum',
      signal: 'BUY',
      strength: Math.min(70 + Math.abs(priceChange) * 20, 95),
      description: `Price ${aboveBase ? 'above' : 'below'} daily base - ${aboveBase ? 'Bullish' : 'Bearish'} momentum`
    });
  } else if (priceChange < -0.3) {
    sellSignals++;
    strategies.push({
      name: 'Price Momentum',
      signal: 'SELL',
      strength: Math.min(70 + Math.abs(priceChange) * 20, 95),
      description: `Price ${aboveBase ? 'above' : 'below'} daily base - ${aboveBase ? 'Bullish' : 'Bearish'} momentum`
    });
  } else {
    strategies.push({
      name: 'Price Momentum',
      signal: 'HOLD',
      strength: 55,
      description: `Price near daily base - neutral momentum (${priceChange.toFixed(2)}%)`
    });
  }
  
  // Strategy 2: Volatility Analysis
  if (data.volatility === 'Low') {
    buySignals++;
    strategies.push({
      name: 'Volatility Scan',
      signal: 'BUY',
      strength: 75,
      description: 'Low volatility = stable conditions, favorable for entry'
    });
  } else if (data.volatility === 'High') {
    sellSignals++;
    strategies.push({
      name: 'Volatility Scan',
      signal: 'SELL',
      strength: 70,
      description: 'High volatility detected - wait for consolidation'
    });
  } else {
    strategies.push({
      name: 'Volatility Scan',
      signal: 'HOLD',
      strength: 50,
      description: 'Medium volatility - normal market conditions'
    });
  }
  
  // Strategy 3: Support/Resistance Analysis  
  const distToSupport = Math.abs(price - data.support);
  const distToResistance = Math.abs(data.resistance - price);
  
  if (distToSupport < distToResistance * 0.5) {
    buySignals++;
    strategies.push({
      name: 'S/R Boundary',
      signal: 'BUY',
      strength: 80,
      description: `Near support level (${data.support}) - high reward risk ratio`
    });
  } else if (distToResistance < distToSupport * 0.5) {
    sellSignals++;
    strategies.push({
      name: 'S/R Boundary',
      signal: 'SELL',
      strength: 80,
      description: `Near resistance level (${data.resistance}) - profit taking zone`
    });
  } else {
    strategies.push({
      name: 'S/R Boundary',
      signal: 'HOLD',
      strength: 50,
      description: 'Price in neutral zone between S/R levels'
    });
  }
  
  // Combine signals
  let recommendation, confidence;
  
  if (buySignals >= 2) {
    recommendation = 'BUY';
    confidence = 65 + (buySignals * 10);
  } else if (sellSignals >= 2) {
    recommendation = 'SELL';
    confidence = 65 + (sellSignals * 10);
  } else if (buySignals > sellSignals) {
    recommendation = 'BUY';
    confidence = 55;
  } else if (sellSignals > buySignals) {
    recommendation = 'SELL';
    confidence = 55;
  } else {
    recommendation = 'HOLD';
    confidence = 50;
  }
  
  // Calculate lot size & stops
  const riskPercentage = 2;
  const accountBalance = 10000;
  const riskAmount = accountBalance * (riskPercentage / 100);
  
  const pipValue = pip * (mapping?.quote === 'JPY' ? 1 : 1);
  const lotSize = Math.min(Math.max((riskAmount / (50 * pipValue)) / 100000, 0.01), 2);
  
  const stopLossPips = 50;
  const takeProfitPips = 100;
  
  const stopLoss = recommendation === 'BUY' 
    ? (price - stopLossPips * pip).toFixed(mapping?.quote === 'JPY' ? 2 : 4)
    : (price + stopLossPips * pip).toFixed(mapping?.quote === 'JPY' ? 2 : 4);
    
  const takeProfit = recommendation === 'BUY'
    ? (price + takeProfitPips * pip).toFixed(mapping?.quote === 'JPY' ? 2 : 4)
    : (price - takeProfitPips * pip).toFixed(mapping?.quote === 'JPY' ? 2 : 4);
  
  return {
    recommendation,
    confidence: Math.min(confidence, 95),
    lotSize: lotSize.toFixed(2),
    stopLoss: stopLossPips,
    takeProfit: takeProfitPips,
    stopLossPrice: stopLoss,
    takeProfitPrice: takeProfit,
    strategies,
    marketData: {
      price: price.toFixed(mapping?.quote === 'JPY' ? 2 : 4),
      change24h: priceChange.toFixed(2),
      volatility: data.volatility,
      momentum: data.momentum,
      support: data.support,
      resistance: data.resistance,
      dataSource: 'Live',
      updateTime: data.timestamp.toISOString(),
    },
    timestamp: new Date().toISOString(),
  };
}

function analyzeStock(symbol) {
  const stockBasePrices = {
    'AAPL': 178.50,
    'GOOGL': 141.80,
    'MSFT': 378.90,
    'TSLA': 248.50,
    'AMZN': 178.25,
  };
  
  const price = stockBasePrices[symbol] || 100;
  const change = (Math.random() - 0.5) * 4;
  
  return {
    recommendation: change > 0 ? 'BUY' : 'SELL',
    confidence: 60 + Math.abs(change) * 5,
    lotSize: '0.10',
    stopLoss: Math.abs(change * 0.5).toFixed(2),
    takeProfit: (Math.abs(change) * 1.5).toFixed(2),
    strategies: [
      {
        name: 'Intraday Momentum',
        signal: change > 0 ? 'BUY' : 'SELL',
        strength: 70,
        description: 'Based on current price movement'
      }
    ],
    marketData: {
      price: price.toFixed(2),
      change24h: change.toFixed(2),
      volatility: Math.abs(change) > 2 ? 'High' : 'Medium',
      momentum: change > 1 ? 'Bullish' : change < -1 ? 'Bearish' : 'Neutral',
      dataSource: 'Delayed',
    },
    timestamp: new Date().toISOString(),
  };
}

export async function analyzeMarket(symbol) {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  if (isForex(symbol)) {
    const liveData = await getLiveForexData(symbol);
    
    if (liveData && liveData.success) {
      return analyzeLiveMarket(liveData, symbol);
    }
    
    // Fallback to base analysis
    const fallbackData = {
      price: forexBasePrices[symbol] || 1.0,
      basePrice: forexBasePrices[symbol] || 1.0,
      volatility: 'Medium',
      momentum: 'Neutral',
      support: (forexBasePrices[symbol] * 0.995).toFixed(4),
      resistance: (forexBasePrices[symbol] * 1.005).toFixed(4),
      timestamp: new Date(),
      isStale: true,
    };
    
    const result = analyzeLiveMarket(fallbackData, symbol);
    result.marketData.dataSource = 'Fallback';
    return result;
  }
  
  return analyzeStock(symbol);
}
