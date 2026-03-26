import User from '../models/User.js';
import Course from '../models/Course.js';
import SuggestionLog from '../models/SuggestionLog.js';
import Bookmark from '../models/Bookmark.js';
import nodeCron from 'node-cron';
import { sendWeeklyDigest } from '../utils/emailService.js';
import StudentProfile from '../models/StudentProfile.js';

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'student' });
    const totalCourses = await Course.countDocuments();
    const totalSuggestions = await SuggestionLog.countDocuments();
    
    const preCollegeCount = await User.countDocuments({ studentType: 'pre-college' });
    const postCollegeCount = await User.countDocuments({ studentType: 'post-college' });
    const totalBookmarks = await Bookmark.countDocuments();

    res.json({
      totalUsers,
      totalCourses,
      totalSuggestions,
      preCollegeCount,
      postCollegeCount,
      totalBookmarks
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get advanced analytics (signups, etc.)
// @route   GET /api/admin/analytics/signups
// @access  Private/Admin
export const getSignupAnalytics = async (req, res) => {
  const days = parseInt(req.query.days) || 30;
  const dateLimit = new Date();
  dateLimit.setDate(dateLimit.getDate() - days);

  try {
    const signups = await User.aggregate([
      { $match: { createdAt: { $gte: dateLimit }, role: 'student' } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);
    res.json(signups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get top suggested courses
// @route   GET /api/admin/analytics/top-courses
// @access  Private/Admin
export const getTopCoursesAnalytics = async (req, res) => {
  try {
    const topCourses = await SuggestionLog.aggregate([
      { $unwind: "$suggestedCourses" },
      { $group: { _id: "$suggestedCourses.course", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'courses',
          localField: '_id',
          foreignField: '_id',
          as: 'courseDetails'
        }
      },
      { $unwind: "$courseDetails" },
      {
        $project: {
          title: "$courseDetails.title",
          count: 1
        }
      }
    ]);
    res.json(topCourses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Bulk Course Import
// @route   POST /api/admin/courses/bulk
// @access  Private/Admin
export const bulkImportCourses = async (req, res) => {
  const { courses } = req.body;
  if (!Array.isArray(courses)) return res.status(400).json({ message: 'Invalid data format' });

  try {
    const results = await Course.insertMany(courses, { ordered: false });
    res.status(201).json({ imported: results.length });
  } catch (error) {
    res.status(400).json({ 
      message: 'Some courses failed to import', 
      imported: error.result?.nInserted || 0,
      errors: error.writeErrors?.length || 1 
    });
  }
};

// @desc    Get all users with management fields
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Deactivate user account
// @route   PATCH /api/admin/users/:id/deactivate
// @access  Private/Admin
export const deactivateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CRON JOB: Weekly Digest (Every Monday 9am)
nodeCron.schedule('0 9 * * 1', async () => {
  console.log('Running Weekly Digest Cron...');
  try {
    const students = await User.find({ role: 'student', isActive: true });
    const featuredCourses = await Course.find({ isActive: true }).sort({ createdAt: -1 }).limit(5);

    for (const student of students) {
      await sendWeeklyDigest(student, featuredCourses);
    }
  } catch (error) {
    console.error('Weekly Digest Cron Failed:', error);
  }
});

// @desc    Get course category distribution
// @route   GET /api/admin/analytics/categories
// @access  Private/Admin
export const getCategoryDistribution = async (req, res) => {
  try {
    const distribution = await Course.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    res.json(distribution);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
