import Bookmark from '../models/Bookmark.js';

// @desc    Toggle course bookmark
// @route   POST /api/bookmarks/:courseId
// @access  Private
export const toggleBookmark = async (req, res) => {
  try {
    const existing = await Bookmark.findOne({ 
      user: req.user.id, 
      course: req.params.courseId 
    });

    if (existing) {
      await Bookmark.findByIdAndDelete(existing._id);
      return res.json({ message: 'Course removed from bookmarks', bookmarked: false });
    }

    await Bookmark.create({ 
      user: req.user.id, 
      course: req.params.courseId 
    });
    res.status(201).json({ message: 'Course saved to bookmarks!', bookmarked: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's bookmarked courses
// @route   GET /api/bookmarks
// @access  Private
export const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).populate('course');
    res.json(bookmarks.map(b => b.course).filter(c => c));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
