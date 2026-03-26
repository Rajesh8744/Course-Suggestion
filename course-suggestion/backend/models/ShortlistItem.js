import mongoose from 'mongoose';

const shortlistSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    collegeName: { type: String, required: true },
    courseApplying: { type: String, required: true },
    category: { 
      type: String, 
      enum: ['dream', 'target', 'safe'],
      required: true 
    },
    notes: { type: String },
    applicationDeadline: { type: Date },
    status: { 
      type: String, 
      enum: ['planning', 'applied', 'interview', 'admitted', 'rejected'],
      default: 'planning'
    }
  },
  { timestamps: true }
);

const ShortlistItem = mongoose.model('ShortlistItem', shortlistSchema);
export default ShortlistItem;
