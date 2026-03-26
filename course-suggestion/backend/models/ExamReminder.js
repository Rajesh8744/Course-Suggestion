import mongoose from 'mongoose';

const examReminderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
    reminderDate: { type: Date, required: true },
    notified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const ExamReminder = mongoose.model('ExamReminder', examReminderSchema);
export default ExamReminder;
