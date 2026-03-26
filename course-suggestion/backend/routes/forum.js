import express from 'express';
import { getPosts, createPost, getPostById, addReply, upvotePost } from '../controllers/forumController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPosts);
router.post('/', protect, createPost);
router.get('/:id', getPostById);
router.post('/:id/replies', protect, addReply);
router.post('/:id/upvote', protect, upvotePost);

export default router;
