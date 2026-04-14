import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import botRoutes from './routes/bots.js';
import orderRoutes from './routes/orders.js';
import trialRoutes from './routes/trial.js';
import adminRoutes from './routes/admin.js';
import analyzerRoutes from './routes/analyzer.js';
import paystackRoutes from './routes/paystack.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000', process.env.FRONTEND_URL],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bots', botRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/trial', trialRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analyzer', analyzerRoutes);
app.use('/api/paystack', paystackRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use(errorHandler);

export default app;