import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    studentType: { type: String, enum: ['pre-college', 'post-college'], required: true },
    
    // Pre-college specific
    stream: { type: String },
    grade12Percentage: { type: Number },
    
    // Post-college specific
    completedDegree: { type: String },
    GPA: { type: Number },

    // Common attributes
    interests: [{ type: String }],
    careerGoals: [{ type: String }],
    
    // Preferences
    preferredMode: { type: String, enum: ['online', 'offline', 'hybrid', 'any'], default: 'any' },
    preferredDuration: { type: String, enum: ['short-term', 'long-term', 'any'], default: 'any' },
    location: { type: String }
  },
  { timestamps: true }
);

const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
export default StudentProfile;
