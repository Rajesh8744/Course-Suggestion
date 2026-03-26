import express from 'express';
import { getMentors, getMyRequests, requestMentorship, respondToRequest } from '../controllers/mentorController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/directory', getMentors);
router.get('/my-requests', protect, getMyRequests);
router.post('/request', protect, requestMentorship);
router.patch('/request/:id/respond', protect, respondToRequest);

export default router;
