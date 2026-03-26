import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import studentRoutes from './routes/students.js';
import courseRoutes from './routes/courses.js';
import suggestionRoutes from './routes/suggestions.js';
import adminRoutes from './routes/admin.js';
import aiRoutes from './routes/ai.js';
import quizRoutes from './routes/quiz.js';
import roadmapRoutes from './routes/roadmap.js';
import bookmarkRoutes from './routes/bookmarks.js';
import notificationRoutes from './routes/notifications.js';
import goalRoutes from './routes/goals.js';
import examRoutes from './routes/exams.js';
import reviewRoutes from './routes/reviews.js';
import forumRoutes from './routes/forum.js';
import shortlistRoutes from './routes/shortlist.js';
import mentorRoutes from './routes/mentors.js';
import paymentRoutes from './routes/payments.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Basic Route for testing
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/suggestions', suggestionRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/bookmarks', bookmarkRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/courses', reviewRoutes);
app.use('/api/forum', forumRoutes);
app.use('/api/shortlist', shortlistRoutes);
app.use('/api/mentors', mentorRoutes); 
app.use('/api/payments', paymentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
