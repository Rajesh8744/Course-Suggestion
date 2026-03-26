import express from 'express';
import { getExams, getReminders, setReminder } from '../controllers/examController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getExams);
router.get('/reminders', protect, getReminders);
router.post('/reminders', protect, setReminder);

export default router;
