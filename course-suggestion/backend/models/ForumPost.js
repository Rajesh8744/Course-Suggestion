import mongoose from 'mongoose';

const forumPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { 
      type: String, 
      enum: ['Admissions Help', 'Career Advice', 'Exam Prep', 'College Life', 'Course Reviews', 'Off-Topic'],
      required: true 
    },
    tags: [{ type: String }],
    upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    views: { type: Number, default: 0 },
    isResolved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

forumPostSchema.index({ category: 1, createdAt: -1 });

const ForumPost = mongoose.model('ForumPost', forumPostSchema);
export default ForumPost;
