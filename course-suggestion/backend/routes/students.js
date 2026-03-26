import express from 'express';
import { getProfile, createProfile, updateProfile } from '../controllers/studentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/profile')
  .get(protect, getProfile)
  .post(protect, createProfile)
  .put(protect, updateProfile);

export default router;
