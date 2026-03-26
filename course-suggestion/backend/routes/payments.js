import express from 'express';
import { initiatePayment, verifyPayment, getEnrollmentStatus } from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/initiate', protect, initiatePayment);
router.post('/verify', protect, verifyPayment);
router.get('/status/:courseId', protect, getEnrollmentStatus);

export default router;
