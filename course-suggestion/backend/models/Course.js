import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    
    // Target constraints
    targetStudentType: [{ type: String, enum: ['pre-college', 'post-college'] }],
    eligibleStreams: [{ type: String }], // e.g. 'Science', 'Commerce', 'Arts', 'Any'
    minGrade12Percentage: { type: Number, default: 0 },
    requiredDegrees: [{ type: String }], // e.g. 'Any', 'B.Tech', 'B.Sc'
    
    // Course metadata
    duration: { type: String }, // e.g. '4 Years', '6 Months'
    durationType: { type: String, enum: ['short-term', 'long-term'] },
    mode: { type: String, enum: ['online', 'offline', 'hybrid'] },
    fees: { type: Number },
    institution: { type: String, required: true },
    
    // Matching tags
    interestTags: [{ type: String }],
    careerTags: [{ type: String }],
    skills: [{ type: String }], // Skills obtained
    
    isActive: { type: Boolean, default: true },
    applyLink: { type: String },
    
    // Enriched Details
    imageUrl: { type: String },
    admissionProcess: { type: String },
    curriculum: [{ type: String }],
    careerProspects: [{ type: String }]
  },
  { timestamps: true }
);

const Course = mongoose.model('Course', courseSchema);
export default Course;
