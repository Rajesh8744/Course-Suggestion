import mongoose from 'mongoose';

const roadmapProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    steps: [
      {
        stepId: { type: String, required: true },
        title: { type: String, required: true },
        completed: { type: Boolean, default: false },
        completedAt: { type: Date }
      }
    ]
  },
  { timestamps: true }
);

const RoadmapProgress = mongoose.model('RoadmapProgress', roadmapProgressSchema);
export default RoadmapProgress;
