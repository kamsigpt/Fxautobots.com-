import express from 'express';
import { getAllBots, getBotById, getTrialBot } from '../controllers/botController.js';

const router = express.Router();

router.get('/', getAllBots);
router.get('/trial/free', getTrialBot);
router.get('/:id', getBotById);

export default router;