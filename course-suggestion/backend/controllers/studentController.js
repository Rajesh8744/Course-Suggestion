import StudentProfile from '../models/StudentProfile.js';

// @desc    Get student profile
// @route   GET /api/students/profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user.id });
    if (profile) {
      res.json(profile);
    } else {
      res.status(404).json({ message: 'Profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create student profile
// @route   POST /api/students/profile
// @access  Private
export const createProfile = async (req, res) => {
  try {
    const existingProfile = await StudentProfile.findOne({ user: req.user.id });

    if (existingProfile) {
      return res.status(400).json({ message: 'Profile already exists' });
    }

    const {
      studentType,
      stream,
      grade12Percentage,
      completedDegree,
      GPA,
      interests,
      careerGoals,
      preferredMode,
      preferredDuration,
      location
    } = req.body;

    const profile = await StudentProfile.create({
      user: req.user.id,
      studentType,
      stream,
      grade12Percentage,
      completedDegree,
      GPA,
      interests,
      careerGoals,
      preferredMode,
      preferredDuration,
      location
    });

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update student profile
// @route   PUT /api/students/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user.id });

    if (profile) {
      Object.assign(profile, req.body);
      const updatedProfile = await profile.save();
      res.json(updatedProfile);
    } else {
      res.status(404).json({ message: 'Profile not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
