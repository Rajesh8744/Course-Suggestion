import Exam from '../models/Exam.js';
import ExamReminder from '../models/ExamReminder.js';

// @desc    Get upcoming exams
// @route   GET /api/exams
// @access  Public
export const getExams = async (req, res) => {
  try {
    const { type } = req.query; // pre-college / post-college
    const query = {};
    if (type) query.applicableFor = type;
    
    const exams = await Exam.find(query).sort({ examDate: 1 });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's exam reminders
// @route   GET /api/exams/reminders
// @access  Private
export const getReminders = async (req, res) => {
  try {
    const reminders = await ExamReminder.find({ user: req.user.id }).populate('exam');
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Set exam reminder
// @route   POST /api/exams/reminders
// @access  Private
export const setReminder = async (req, res) => {
  const { examId, reminderDate } = req.body;

  try {
    const reminder = await ExamReminder.create({
      user: req.user.id,
      exam: examId,
      reminderDate: reminderDate || new Date()
    });
    res.status(201).json(reminder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
