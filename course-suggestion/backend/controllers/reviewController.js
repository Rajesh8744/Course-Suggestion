import Review from '../models/Review.js';
import Course from '../models/Course.js';

// @desc    Get reviews for a course
// @route   GET /api/courses/:id/reviews
// @access  Public
export const getCourseReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ course: req.params.id })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a review
// @route   POST /api/courses/:id/reviews
// @access  Private
export const addReview = async (req, res) => {
  const { rating, comment } = req.body;

  try {
    const review = await Review.create({
      course: req.params.id,
      user: req.user.id,
      rating,
      comment
    });
    res.status(201).json(review);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already reviewed this course' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete own review (or any review if admin)
// @route   DELETE /api/courses/:id/reviews/:reviewId
// @access  Private
export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    // Check ownership
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorised to delete this review' });
    }

    await Review.findByIdAndDelete(req.params.reviewId);
    res.json({ message: 'Review deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
