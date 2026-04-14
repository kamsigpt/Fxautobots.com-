import { mockBots } from '../utils/mockData.js';

export const userOrders = new Map();

export const createOrder = async (req, res) => {
  try {
    const { items, billingInfo } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    const totalAmount = items.reduce((sum, item) => {
      const bot = mockBots.find(b => b._id === item.botId);
      return sum + (bot ? bot.price : 0);
    }, 0);

    const order = {
      _id: Date.now().toString(),
      user: req.user._id,
      items: items.map(item => {
        const bot = mockBots.find(b => b._id === item.botId);
        return {
          bot: bot || null,
          price: bot ? bot.price : 0
        };
      }),
      totalAmount,
      status: 'pending',
      billingInfo,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const userOrderList = userOrders.get(req.user._id) || [];
    userOrderList.push(order);
    userOrders.set(req.user._id, userOrderList);

    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const processPayment = async (req, res) => {
  try {
    const { id } = req.params;
    
    const userOrderList = userOrders.get(req.user._id) || [];
    const orderIndex = userOrderList.findIndex(o => o._id === id);
    
    if (orderIndex === -1) {
      return res.status(404).json({ message: 'Order not found' });
    }

    userOrderList[orderIndex].status = 'completed';
    userOrderList[orderIndex].updatedAt = new Date();
    userOrders.set(req.user._id, userOrderList);

    res.json({ success: true, order: userOrderList[orderIndex] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = userOrders.get(req.user._id) || [];
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Mock order lookup
    const order = {
      _id: id,
      user: req.user._id,
      items: [
        {
          bot: mockBots[0],
          quantity: 1,
          price: mockBots[0].price
        }
      ],
      total: mockBots[0].price,
      status: 'completed',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};