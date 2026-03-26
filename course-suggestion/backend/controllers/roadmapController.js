import RoadmapProgress from '../models/RoadmapProgress.js';
import User from '../models/User.js';

// Default steps for pre-college
const preCollegeSteps = [
  { stepId: '12th_board', title: 'Complete 12th Board Exams' },
  { stepId: 'entrance_prep', title: 'Entrance Exam Preparation (JEE/NEET/CUET)' },
  { stepId: 'admission', title: 'College Admission Process' },
  { stepId: 'enroll', title: 'Enrol in Undergrad Degree' },
  { stepId: 'career_start', title: 'Internships & Placement' }
];

// Default steps for post-college
const postCollegeSteps = [
  { stepId: 'profile_build', title: 'Build Professional Profile' },
  { stepId: 'entrance_exam', title: 'Appear for Entrance Exams (CAT/GATE/GMAT)' },
  { stepId: 'pg_admission', title: 'Apply for PG/Specialisation' },
  { stepId: 'skills_cert', title: 'Obtain Digital Certifications' },
  { stepId: 'job_startup', title: 'Launch Career or Startup' }
];

/**
 * @desc    Get or initialize user roadmap
 * @route   GET /api/roadmap
 * @access  Private
 */
export const getRoadmap = async (req, res) => {
  try {
    let roadmap = await RoadmapProgress.findOne({ user: req.user.id });

    if (!roadmap) {
      const user = await User.findById(req.user.id);
      const initialSteps = user.studentType === 'pre-college' ? preCollegeSteps : postCollegeSteps;
      
      roadmap = await RoadmapProgress.create({
        user: req.user.id,
        steps: initialSteps
      });
    }

    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Update roadmap step progress
 * @route   POST /api/roadmap/progress
 * @access  Private
 */
export const updateRoadmapProgress = async (req, res) => {
  const { stepId, completed } = req.body;

  try {
    const roadmap = await RoadmapProgress.findOne({ user: req.user.id });
    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });

    const stepIndex = roadmap.steps.findIndex(s => s.stepId === stepId);
    if (stepIndex === -1) return res.status(400).json({ message: 'Invalid step ID' });

    roadmap.steps[stepIndex].completed = completed;
    roadmap.steps[stepIndex].completedAt = completed ? new Date() : undefined;

    await roadmap.save();
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
