import express from 'express';
import { getShortlist, addShortlistItem, updateShortlistItem, deleteShortlistItem } from '../controllers/shortlistController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getShortlist);
router.post('/', protect, addShortlistItem);
router.patch('/:id', protect, updateShortlistItem);
router.delete('/:id', protect, deleteShortlistItem);

export default router;
