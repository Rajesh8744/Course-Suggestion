import Payment from '../models/Payment.js';
import User from '../models/User.js';

// @desc    Initiate a mock payment
// @route   POST /api/payments/initiate
// @access  Private
export const initiatePayment = async (req, res) => {
  const { courseId, amount } = req.body;

  try {
    const payment = await Payment.create({
      user: req.user.id,
      course: courseId,
      amount,
      status: 'pending',
      transactionId: `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    });

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify mock payment and enroll user
// @route   POST /api/payments/verify
// @access  Private
export const verifyPayment = async (req, res) => {
  const { paymentId } = req.body;

  try {
    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ message: 'Payment record not found' });
    }

    // In a real app, you would check with the payment gateway here
    payment.status = 'completed';
    await payment.save();

    // Add course to user's enrolledCourses
    const user = await User.findById(req.user.id);
    if (!user.enrolledCourses.includes(payment.course)) {
      user.enrolledCourses.push(payment.course);
      await user.save();
    }

    res.json({ message: 'Enrollment successful!', payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Check enrollment status
// @route   GET /api/payments/status/:courseId
// @access  Private
export const getEnrollmentStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const isEnrolled = user.enrolledCourses.includes(req.params.courseId);
    res.json({ isEnrolled });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
