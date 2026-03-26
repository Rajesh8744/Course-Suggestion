import User from '../models/User.js';
import MentorRequest from '../models/MentorRequest.js';

// @desc    Get all mentors
// @route   GET /api/mentors
// @access  Public
export const getMentors = async (req, res) => {
  try {
    const mentors = await User.find({ role: 'mentor', isActive: true }).select('-password');
    res.json(mentors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my mentorship requests
// @route   GET /api/mentors/my-requests
// @access  Private
export const getMyRequests = async (req, res) => {
  try {
    const requests = await MentorRequest.find({ student: req.user.id }).populate('mentor', 'name email role');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Request mentorship
// @route   POST /api/mentors/request
// @access  Private
export const requestMentorship = async (req, res) => {
  try {
    const { mentorId, message } = req.body;
    const request = await MentorRequest.create({
      student: req.user.id,
      mentor: mentorId,
      message
    });
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Respond to mentorship request
// @route   PATCH /api/mentors/request/:id/respond
// @access  Private (Mentor only)
export const respondToRequest = async (req, res) => {
  try {
    const request = await MentorRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    
    if (request.mentor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorised' });
    }

    request.status = req.body.status; // 'accepted' or 'declined'
    await request.save();
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
