import express from 'express';
import { generateSuggestions, getSuggestionHistory } from '../controllers/suggestionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/generate', protect, generateSuggestions);
router.get('/history', protect, getSuggestionHistory);

export default router;
