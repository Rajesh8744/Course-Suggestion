import express from 'express';
import { getRoadmap, updateRoadmapProgress } from '../controllers/roadmapController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getRoadmap);
router.post('/progress', protect, updateRoadmapProgress);

export default router;
