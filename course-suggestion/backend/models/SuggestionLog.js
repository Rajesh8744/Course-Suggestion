import mongoose from 'mongoose';

const suggestionLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    profile: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
    suggestedCourses: [
      {
        course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
        matchScore: { type: Number },
        matchReasons: [{ type: String }]
      }
    ]
  },
  { timestamps: true }
);

const SuggestionLog = mongoose.model('SuggestionLog', suggestionLogSchema);
export default SuggestionLog;
