import mongoose from 'mongoose';
import Bot from '../models/Bot.js';
import { mockBots } from '../utils/mockData.js';

export const getAllBots = async (req, res) => {
  try {
    // Try to get bots from database first
    if (mongoose.connection.readyState === 1) {
      const bots = await Bot.find({ isActive: true });
      if (bots && bots.length > 0) {
        return res.json({ success: true, bots });
      }
    }
    
    // Fall back to mock data if database is not available or empty
    const bots = mockBots.filter(bot => bot.isActive);
    res.json({ success: true, bots });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBotById = async (req, res) => {
  try {
    // Try to get bot from database first
    if (mongoose.connection.readyState === 1) {
      const bot = await Bot.findOne({ _id: req.params.id, isActive: true });
      if (bot) {
        return res.json({ success: true, bot });
      }
    }
    
    // Fall back to mock data
    const bot = mockBots.find(bot => bot._id === req.params.id);
    
    if (!bot) {
      return res.status(404).json({ message: 'Bot not found' });
    }

    res.json({ success: true, bot });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTrialBot = async (req, res) => {
  try {
    // Try to get trial bot from database first
    if (mongoose.connection.readyState === 1) {
      const trialBot = await Bot.findOne({ isTrial: true, isActive: true });
      if (trialBot) {
        return res.json({ success: true, bot: trialBot });
      }
    }
    
    // Fall back to mock data
    const trialBot = mockBots.find(bot => bot.isTrial && bot.isActive);
    
    if (!trialBot) {
      return res.status(404).json({ message: 'No trial bot available' });
    }

    res.json({ success: true, bot: trialBot });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};