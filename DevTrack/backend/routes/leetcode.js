import express from 'express';
import { getLeetcodeStats } from '../controllers/leetcodeController.js';
import verifyToken from '../middlewares/authMiddleware.js';
const router = express.Router();

router.get('/:username', verifyToken, getLeetcodeStats);

export default router;
