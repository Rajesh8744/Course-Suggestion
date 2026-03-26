import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'admin', 'mentor'], default: 'student' },
    studentType: { type: String, enum: ['pre-college', 'post-college'] }, // Only applicable for student role
    isActive: { type: Boolean, default: true },
    
    // Streak logic
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastLoginDate: { type: Date },
    enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
    
    // Mentor-specific info
    mentorBio: { type: String },
    mentorInstitution: { type: String },
    mentorDepartment: { type: String },
    mentorExpertise: [{ type: String }],
    mentorRating: { type: Number, default: 4.8 }
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
