import mongoose from 'mongoose';

const trialSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  bot: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bot',
    required: true,
  },
  activatedAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  downloadCount: {
    type: Number,
    default: 0,
  },
});

// Set expiration to 7 days from activation
trialSchema.pre('save', function (next) {
  if (this.isNew) {
    this.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  }
  next();
});

// Check if trial is expired
trialSchema.methods.checkExpiration = function () {
  if (new Date() > this.expiresAt) {
    this.isActive = false;
    return false;
  }
  return true;
};

export default mongoose.model('Trial', trialSchema);