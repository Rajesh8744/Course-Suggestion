import ForumPost from '../models/ForumPost.js';
import ForumReply from '../models/ForumReply.js';

// @desc    Get all posts (with search and filter)
// @route   GET /api/forum/posts
// @access  Public
export const getPosts = async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = {};
    if (category) query.category = category;
    if (search) query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } }
    ];

    let posts = ForumPost.find(query).populate('author', 'name role studentType');
    
    if (sort === 'trending') {
      // Manual sorting logic if needed, but for now just by date/upvotes
      posts = posts.sort({ createdAt: -1 });
    } else {
      posts = posts.sort({ createdAt: -1 });
    }

    const results = await posts;
    res.json({ posts: results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a post
// @route   POST /api/forum/posts
// @access  Private
export const createPost = async (req, res) => {
  try {
    let post = await ForumPost.create({
      ...req.body,
      author: req.user.id
    });
    post = await post.populate('author', 'name role studentType');
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single post and increment views
// @route   GET /api/forum/posts/:id
// @access  Public
export const getPostById = async (req, res) => {
  try {
    const post = await ForumPost.findByIdAndUpdate(
      req.params.id, 
      { $inc: { views: 1 } }, 
      { new: true }
    ).populate('author', 'name role studentType');
    
    if (!post) return res.status(404).json({ message: 'Post not found' });
    
    const replies = await ForumReply.find({ post: req.params.id }).populate('author', 'name role studentType');
    res.json({ post, replies });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reply to a post
// @route   POST /api/forum/posts/:id/replies
// @access  Private
export const addReply = async (req, res) => {
  try {
    let reply = await ForumReply.create({
      post: req.params.id,
      content: req.body.content,
      author: req.user.id
    });
    reply = await reply.populate('author', 'name role studentType');
    res.status(201).json(reply);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upvote a post
// @route   POST /api/forum/posts/:id/upvote
// @access  Private
export const upvotePost = async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.upvotes.includes(req.user.id)) {
      post.upvotes.pull(req.user.id);
    } else {
      post.upvotes.push(req.user.id);
    }
    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
