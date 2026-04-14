import express from 'express';
import {
  getStats,
  createBot,
  updateBot,
  deleteBot,
  getAllUsers,
  getAllOrders,
} from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { adminOnly } from '../middleware/admin.js';

const router = express.Router();

router.use(protect);
router.use(adminOnly);

// Stats
router.get('/stats', getStats);

// Bots
router.post('/bots', createBot);
router.put('/bots/:id', updateBot);
router.delete('/bots/:id', deleteBot);

// Users
router.get('/users', getAllUsers);

// Orders
router.get('/orders', getAllOrders);

export default router;