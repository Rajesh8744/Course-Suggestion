import express from 'express';
import {
  getCourses,
  getCourseById,
  getCategories,
  createCourse,
  updateCourse,
  deleteCourse
} from '../controllers/courseController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/categories/all', getCategories);
router.route('/')
  .get(getCourses)
  .post(protect, adminOnly, createCourse);

router.route('/:id')
  .get(getCourseById)
  .put(protect, adminOnly, updateCourse)
  .delete(protect, adminOnly, deleteCourse);

export default router;
