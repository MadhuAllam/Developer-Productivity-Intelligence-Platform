import mongoose from 'mongoose';

const repositorySchema = new mongoose.Schema({
    repoName: { type: String, required: true },
    language: { type: String },
    stars: { type: Number, default: 0 },
    forks: { type: Number, default: 0 },
    commitCount: { type: Number, default: 0 },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

export default mongoose.model('Repository', repositorySchema);
