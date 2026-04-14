import Bot from '../models/Bot.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import Trial from '../models/Trial.js';

export const getStats = async (req, res) => {
  try {
    const [totalUsers, totalBots, totalOrders, activeTrials] = await Promise.all([
      User.countDocuments(),
      Bot.countDocuments({ isActive: true }),
      Order.countDocuments(),
      Trial.countDocuments({ isActive: true }),
    ]);

    const orders = await Order.find({ status: 'completed' });
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    res.json({
      success: true,
      totalUsers,
      totalBots,
      totalOrders,
      totalRevenue,
      activeTrials,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createBot = async (req, res) => {
  try {
    const bot = await Bot.create(req.body);
    res.status(201).json({ success: true, bot });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBot = async (req, res) => {
  try {
    const bot = await Bot.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!bot) {
      return res.status(404).json({ message: 'Bot not found' });
    }

    res.json({ success: true, bot });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBot = async (req, res) => {
  try {
    const bot = await Bot.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!bot) {
      return res.status(404).json({ message: 'Bot not found' });
    }

    res.json({ success: true, message: 'Bot deactivated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('items.bot')
      .sort('-createdAt');

    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};