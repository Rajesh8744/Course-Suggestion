import mongoose from 'mongoose';

const examSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    fullName: { type: String, required: true },
    month: { type: String },
    registrationDeadline: { type: Date },
    examDate: { type: Date },
    officialLink: { type: String },
    applicableFor: { type: String, enum: ['pre-college', 'post-college'], required: true },
    targetCourses: [{ type: String }] // e.g. ["B.Tech", "MBBS"]
  },
  { timestamps: true }
);

const Exam = mongoose.model('Exam', examSchema);
export default Exam;
