import express from 'express';
import {
  activateTrial,
  getTrialStatus,
  downloadTrialBot,
} from '../controllers/trialController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/activate', activateTrial);
router.get('/status', getTrialStatus);
router.get('/download', downloadTrialBot);

export default router;