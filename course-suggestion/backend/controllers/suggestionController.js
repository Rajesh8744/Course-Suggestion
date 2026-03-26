import StudentProfile from '../models/StudentProfile.js';
import Course from '../models/Course.js';
import SuggestionLog from '../models/SuggestionLog.js';

// @desc    Generate course suggestions for a user
// @route   POST /api/suggestions/generate
// @access  Private
export const generateSuggestions = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user.id });
    
    if (!profile) {
      console.log('Profile not found for user:', req.user.id);
      return res.status(400).json({ message: 'Profile not found. Please setup your profile first.' });
    }

    // 1. Fetch all active courses
    const allCourses = await Course.find({ isActive: true });
    
    // 2. Filter out ineligible courses
    const eligibleCourses = allCourses.filter(course => {
      // Must match student type
      if (!course.targetStudentType.includes(profile.studentType)) return false;

      if (profile.studentType === 'pre-college') {
        // Stream Check
        if (course.eligibleStreams && course.eligibleStreams.length > 0 && !course.eligibleStreams.includes('Any')) {
          if (!course.eligibleStreams.includes(profile.stream)) return false;
        }
        // Grade Check (Strict filter: if less than minGrade12Percentage, filter out)
        if (course.minGrade12Percentage && profile.grade12Percentage < course.minGrade12Percentage) {
            // Alternatively we could just not give the +10 points, but instructions say "Filter out ineligible courses (wrong stream, below min grade, wrong student type)"
            return false;
        }
      } else if (profile.studentType === 'post-college') {
        // Degree Check
        if (course.requiredDegrees && course.requiredDegrees.length > 0 && !course.requiredDegrees.includes('Any')) {
          if (!course.requiredDegrees.includes(profile.completedDegree)) return false;
        }
      }
      return true;
    });

    // 3. Score the remaining courses
    const scoredCourses = eligibleCourses.map(course => {
      let score = 0;
      let reasons = [];

      // +20 per matched interest tag
      let interestMatches = 0;
      course.interestTags.forEach(tag => {
        if (profile.interests.includes(tag)) interestMatches++;
      });
      if (interestMatches > 0) {
        score += (interestMatches * 20);
        reasons.push(`Matches ${interestMatches} of your interests`);
      }

      // +25 per matched career goal
      let careerMatches = 0;
      course.careerTags.forEach(tag => {
        if (profile.careerGoals.includes(tag)) careerMatches++;
      });
      if (careerMatches > 0) {
        score += (careerMatches * 25);
        reasons.push(`Aligns with your career goals`);
      }

      // +15 for stream/degree eligibility match
      if (profile.studentType === 'pre-college') {
         if (course.eligibleStreams && (course.eligibleStreams.includes(profile.stream) || course.eligibleStreams.includes('Any'))) {
             score += 15;
             reasons.push('Matches your academic stream');
         }
      } else {
         if (course.requiredDegrees && (course.requiredDegrees.includes(profile.completedDegree) || course.requiredDegrees.includes('Any'))) {
             score += 15;
             reasons.push('Matches your completed degree');
         }
      }

      // +10 for meeting grade/GPA requirement
      score += 10; // since we already filtered out those below the min requirement
      reasons.push('Meets academic grade requirements');

      // +5 for mode preference match
      if (profile.preferredMode !== 'any' && course.mode === profile.preferredMode) {
        score += 5;
        reasons.push(`Matches preferred learning mode (${course.mode})`);
      }

      // +5 for duration preference match
      if (profile.preferredDuration !== 'any' && course.durationType === profile.preferredDuration) {
        score += 5;
        reasons.push(`Matches preferred duration (${course.durationType})`);
      }

      return {
        course,
        matchScore: score,
        matchReasons: reasons
      };
    });

    // 4. Sort by score descending and take top 12
    scoredCourses.sort((a, b) => b.matchScore - a.matchScore);
    const topSuggestions = scoredCourses.slice(0, 12);

    // 5. Log the suggestions
    const suggestionLog = await SuggestionLog.create({
      user: req.user.id,
      profile: profile._id,
      suggestedCourses: topSuggestions.map(s => ({
        course: s.course._id,
        matchScore: s.matchScore,
        matchReasons: s.matchReasons
      }))
    });

    res.json({
        logId: suggestionLog._id,
        suggestions: topSuggestions
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user suggestion history
// @route   GET /api/suggestions/history
// @access  Private
export const getSuggestionHistory = async (req, res) => {
    try {
        const history = await SuggestionLog.find({ user: req.user.id })
            .populate('suggestedCourses.course')
            .sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
