import express from 'express';
import { getGithubStats } from '../controllers/githubController.js';
import verifyToken from '../middlewares/authMiddleware.js';
const router = express.Router();

router.get('/:username', verifyToken, getGithubStats);

export default router;
