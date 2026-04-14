import express from 'express';
import { analyzeMarket } from '../services/marketAnalyzer.js';

const router = express.Router();

router.post('/analyze', async (req, res) => {
  try {
    const { symbol } = req.body;
    
    if (!symbol) {
      return res.status(400).json({ error: 'Symbol is required' });
    }

    const analysis = await analyzeMarket(symbol);
    res.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze market' });
  }
});

export default router;
