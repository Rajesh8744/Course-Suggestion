import Course from '../models/Course.js';

// Personality Mapping based on Q1 (What excites you most?)
const personalityMap = {
  'Building things': 'The Innovator',
  'Helping people': 'The Healer',
  'Analysing data': 'The Analyst',
  'Creating art': 'The Visionary',
  'Leading teams': 'The Strategist',
  'Discovering science': 'The Researcher'
};

// Course Category Mapping based on Q1 and Q3 (Strongest Subject)
const categoryMapping = {
  'Building things': ['Engineering', 'Architecture', 'Construction'],
  'Helping people': ['Medicine', 'Nursing', 'Social Work', 'Psychology'],
  'Analysing data': ['Data Science', 'Statistics', 'Mathematics', 'Computer Science'],
  'Creating art': ['Graphic Design', 'Fine Arts', 'Fashion Design', 'Media'],
  'Leading teams': ['Business', 'Management', 'Law', 'Finance'],
  'Discovering science': ['Biology', 'Physics', 'Chemistry', 'Research'],
  'Computer Science': ['Engineering', 'Data Science', 'Programming'],
  'Maths': ['Engineering', 'Finance', 'Data Science'],
  'Biology': ['Medicine', 'Biology', 'Nursing'],
  'Economics': ['Business', 'Management', 'Finance'],
  'Physics': ['Engineering', 'Physics', 'Astronomy']
};

/**
 * @desc    Process quiz answers and return top matched courses
 * @route   GET /api/quiz/result
 * @access  Public (or Private if saving to profile)
 */
export const getQuizResults = async (req, res) => {
  try {
    const { answers } = req.query; // Expecting comma-separated or array

    if (!answers) {
      return res.status(400).json({ message: 'Quiz answers are required' });
    }

    const answerArr = Array.isArray(answers) ? answers : answers.split(',');
    
    // Q1: Excitement (index 0)
    // Q3: Strongest Subject (index 2)
    // Q7: Mode (index 6)
    // Q8: Budget (index 7) - budget mapping later
    
    const excitement = answerArr[0];
    const subject = answerArr[2];
    const preferredMode = answerArr[6]?.toLowerCase();
    
    // 1. Determine Personality Type
    const personalityType = personalityMap[excitement] || 'The Explorer';

    // 2. Identify target categories
    let targetCategories = new Set();
    if (categoryMapping[excitement]) categoryMapping[excitement].forEach(c => targetCategories.add(c));
    if (categoryMapping[subject]) categoryMapping[subject].forEach(c => targetCategories.add(c));

    // 3. Query Courses
    let query = { isActive: true };
    if (targetCategories.size > 0) {
      query.category = { $in: Array.from(targetCategories) };
    }
    
    // Filter by mode if specified and not 'Hybrid' (if they chose Online or Offline)
    if (preferredMode && preferredMode !== 'hybrid') {
      query.mode = preferredMode;
    }

    const matchedCourses = await Course.find(query).limit(5);

    res.json({
      personalityType,
      matchedCourses,
      summary: `Based on your love for ${excitement.toLowerCase()} and strength in ${subject}, you belong to the category of ${personalityType}.`
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
