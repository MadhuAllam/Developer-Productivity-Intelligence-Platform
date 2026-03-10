import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    githubUsername: { type: String, default: '' },
    leetcodeUsername: { type: String, default: '' },
    role: { type: String, enum: ['developer', 'admin'], default: 'developer' },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
