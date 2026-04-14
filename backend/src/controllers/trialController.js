import { mockBots } from '../utils/mockData.js';

export const activateTrial = async (req, res) => {
  try {
    // Mock trial activation
    const trialBot = mockBots.find(bot => bot.isTrial && bot.isActive);

    if (!trialBot) {
      return res.status(404).json({ message: 'No trial bot available' });
    }

    // Create mock trial object
    const trial = {
      _id: Date.now().toString(),
      user: req.user._id,
      bot: trialBot,
      isActive: true,
      activatedAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      downloadCount: 0
    };

    res.status(201).json({ success: true, trial });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTrialStatus = async (req, res) => {
  try {
    // For demo purposes, check if user has an active trial
    // In a real app, this would check the database
    const hasActiveTrial = Math.random() > 0.5; // Random for demo

    if (!hasActiveTrial) {
      return res.json({ success: true, trial: null });
    }

    const trialBot = mockBots.find(bot => bot.isTrial && bot.isActive);
    
    const trial = {
      _id: '1',
      user: req.user._id,
      bot: trialBot,
      isActive: true,
      activatedAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      downloadCount: 0,
      daysRemaining: 7
    };

    res.json({ success: true, trial });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const downloadTrialBot = async (req, res) => {
  try {
    // Mock file download
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="fxautobots-trial.zip"');
    
    // Create a simple zip file content (just for demo)
    const mockZipContent = Buffer.from('Mock trial bot file content');
    
    res.send(mockZipContent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};