import express from 'express';
import crypto from 'crypto';
import { mockBots } from '../utils/mockData.js';
import { userOrders } from '../controllers/orderController.js';

const router = express.Router();

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || 'sk_test_xxxxxxxxxxxxx';
const PAYSTACK_PUBLIC_KEY = process.env.PAYSTACK_PUBLIC_KEY || 'pk_test_xxxxxxxxxxxxx';

const pendingPayments = new Map();

export const initializePayment = async (req, res) => {
  try {
    const { items, billingInfo, amount, currency } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    const totalAmount = items.reduce((sum, item) => {
      const bot = mockBots.find(b => b._id === item.bot);
      return sum + (bot ? bot.price : 0);
    }, 0);

    const order = {
      _id: Date.now().toString(),
      user: req.user._id,
      items: items.map(item => {
        const bot = mockBots.find(b => b._id === item.bot);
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

    const reference = `PS_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    pendingPayments.set(reference, {
      orderId: order._id,
      userId: req.user._id,
      amount: totalAmount,
      items: order.items,
      billingInfo
    });

    const authUrl = `https://checkout.paystack.co/quick/${reference}`;

    res.json({
      success: true,
      data: {
        authorization_url: authUrl,
        reference,
        amount: totalAmount * 100,
        currency: currency || 'USD'
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { reference } = req.params;
    
    const payment = pendingPayments.get(reference);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    const userOrderList = userOrders.get(payment.userId) || [];
    const orderIndex = userOrderList.findIndex(o => o._id === payment.orderId);
    
    if (orderIndex !== -1) {
      userOrderList[orderIndex].status = 'completed';
      userOrderList[orderIndex].updatedAt = new Date();
      userOrders.set(payment.userId, userOrderList);
    }

    pendingPayments.delete(reference);

    res.json({
      success: true,
      data: {
        status: 'success',
        order: userOrderList[orderIndex]
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const paystackWebhook = async (req, res) => {
  try {
    const signature = req.headers['x-paystack-signature'];
    const hash = crypto
      .createHmac('sha512', PAYSTACK_SECRET_KEY)
      .update(JSON.stringify(req.body))
      .digest('hex');

    if (signature !== hash) {
      return res.status(401).json({ message: 'Invalid signature' });
    }

    const event = req.body;

    switch (event.event) {
      case 'charge.success':
        const paymentData = pendingPayments.get(event.data.reference);
        if (paymentData) {
          const userOrderList = userOrders.get(paymentData.userId) || [];
          const orderIndex = userOrderList.findIndex(o => o._id === paymentData.orderId);
          
          if (orderIndex !== -1) {
            userOrderList[orderIndex].status = 'completed';
            userOrderList[orderIndex].updatedAt = new Date();
            userOrderList[orderIndex].paystackReference = event.data.reference;
            userOrders.set(paymentData.userId, userOrderList);
          }
          
          pendingPayments.delete(event.data.reference);
        }
        break;
        
      case 'charge.failed':
        console.log('Payment failed:', event.data);
        break;
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

router.post('/initialize', initializePayment);
router.get('/verify/:reference', verifyPayment);
router.post('/webhook', express.raw({ type: 'application/json' }), paystackWebhook);

export default router;
