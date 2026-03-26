import express from 'express';
import { getQuizResults } from '../controllers/quizController.js';

const router = express.Router();

router.get('/result', getQuizResults);

export default router;
