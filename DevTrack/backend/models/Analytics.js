import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productivityScore: { type: Number, default: 0 },
    commitFrequency: { type: Number, default: 0 },
    codingStreak: { type: Number, default: 0 },
    weeklyReport: { type: String, default: '' },
    updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Analytics', analyticsSchema);
