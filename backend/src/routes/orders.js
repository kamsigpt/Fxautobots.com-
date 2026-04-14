import express from 'express';
import {
  createOrder,
  processPayment,
  getMyOrders,
  getOrderById,
} from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/', createOrder);
router.post('/:id/payment', processPayment);
router.get('/my-orders', getMyOrders);
router.get('/:id', getOrderById);

export default router;