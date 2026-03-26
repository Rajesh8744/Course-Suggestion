import express from 'express';
import {
  getAdminStats,
  getSignupAnalytics,
  getTopCoursesAnalytics,
  bulkImportCourses,
  getAllUsers,
  deactivateUser,
  getCategoryDistribution
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/stats', protect, adminOnly, getAdminStats);
router.get('/analytics/signups', protect, adminOnly, getSignupAnalytics);
router.get('/analytics/top-courses', protect, adminOnly, getTopCoursesAnalytics);
router.get('/analytics/categories', protect, adminOnly, getCategoryDistribution);
router.post('/courses/bulk', protect, adminOnly, bulkImportCourses);
router.get('/users', protect, adminOnly, getAllUsers);
router.patch('/users/:id/deactivate', protect, adminOnly, deactivateUser);

export default router;
