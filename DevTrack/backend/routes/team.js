import express from 'express';
import { createTeam, getTeamDashboard } from '../controllers/teamController.js';
import verifyToken from '../middlewares/authMiddleware.js';
const router = express.Router();

router.post('/create', verifyToken, createTeam);
router.get('/:teamId', verifyToken, getTeamDashboard);

export default router;
