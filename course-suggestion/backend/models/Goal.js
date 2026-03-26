import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    type: { 
      type: String, 
      enum: ['apply', 'profile', 'research', 'exam', 'other'],
      default: 'other'
    },
    targetDate: { type: Date },
    status: { 
      type: String, 
      enum: ['pending', 'in-progress', 'done'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

const Goal = mongoose.model('Goal', goalSchema);
export default Goal;
