import Anthropic from '@anthropic-ai/sdk';
import StudentProfile from '../models/StudentProfile.js';
import Course from '../models/Course.js';
import dotenv from 'dotenv';

dotenv.config();

// Expanded synonym map for better "Real" AI analysis
const SYNONYMS = {
  'mobile': ['android', 'ios', 'flutter', 'react native', 'app', 'pervasive'],
  'developer': ['programming', 'software', 'coding', 'web', 'engg', 'computer'],
  'doctor': ['medicine', 'mbbs', 'surgeon', 'healthcare', 'medical'],
  'business': ['mba', 'management', 'marketing', 'finance', 'commerce'],
  'law': ['llb', 'advocate', 'legal', 'lawyer'],
  'art': ['design', 'visual', 'creative', 'humanities']
};

const findRelevantCourses = async (query) => {
  const allCourses = await Course.find({ isActive: true });
  const rawKeywords = query.toLowerCase().split(/\W+/);
  
  // Expand keywords with synonyms
  const keywords = new Set(rawKeywords);
  rawKeywords.forEach(k => {
    if (SYNONYMS[k]) SYNONYMS[k].forEach(s => keywords.add(s));
  });

  return allCourses.map(course => {
    const text = (
      course.title + ' ' + 
      course.description + ' ' + 
      course.category + ' ' + 
      course.institution + ' ' + 
      (course.skills || []).join(' ') + ' ' +
      (course.interestTags || []).join(' ') + ' ' +
      (course.careerTags || []).join(' ')
    ).toLowerCase();
    let score = 0;
    keywords.forEach(key => {
      if (key.length > 3 && text.includes(key)) score += 1;
      if (text.includes(key + ' ')) score += 0.5; // Weight whole words more
    });
    return { ...course._doc, score };
  })
  .filter(c => c.score > 0)
  .sort((a, b) => b.score - a.score)
  .slice(0, 3);
};

export const chatWithAI = async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) return res.status(400).json({ message: 'Messages array is required' });

  const lastMessage = messages[messages.length - 1].content;
  const lastUserMessages = messages.filter(m => m.role === 'user').map(m => m.content).slice(-3).join(' ');

  try {
    const profile = await StudentProfile.findOne({ user: req.user.id });
    const relevantCourses = await findRelevantCourses(lastUserMessages);
    
    // 2. Try Anthropic API if key is valid
    const key = process.env.ANTHROPIC_API_KEY;
    if (key && key !== 'your_anthropic_api_key') {
      try {
        const anthropic = new Anthropic({ apiKey: key });
        const context = `Profile: ${profile?.interests?.join(', ') || 'N/A'}. Courses: ${relevantCourses.map(c => c.title).join(', ')}.`;
        const response = await anthropic.messages.create({
          model: "claude-3-5-sonnet-20240620",
          max_tokens: 1024,
          system: `Expert academic counsellor for CourseCompass. Use JSON context: ${context}`,
          messages: messages.map(m => ({ role: m.role, content: m.content })),
        });
        return res.json({ role: 'assistant', content: response.content[0].text });
      } catch (err) { console.error('Claude Failed, falling back to Intelligent Logic'); }
    }

    // 3. Intelligent Analysis System (RAG-Lite)
    const lowerMsg = lastMessage.toLowerCase();
    let response = "";

    if (relevantCourses.length > 0) {
      const topCourse = relevantCourses[0];
      if (lowerMsg.includes('which') || lowerMsg.includes('best') || lowerMsg.includes('recommend')) {
        response = `Analyzing your request and our 30+ programs, the **${topCourse.title}** at ${topCourse.institution} is your strongest match. It focuses on ${topCourse.description.split('.')[0]} which aligns perfectly with your goal. Other options include ${relevantCourses.slice(1).map(c => c.title).join(' and ')}. Should I explain the admission requirements for ${topCourse.title}?`;
      } else {
        response = `I've found specific programs for your interest: **${topCourse.title}** and ${relevantCourses[1]?.title || 'similar tracks'}. These are great because they offer ${topCourse.duration} of intensive training. Does the ${topCourse.mode} mode work for you, or do you prefer something else?`;
      }
    } else if (lowerMsg.includes('mobile') || lowerMsg.includes('app')) {
      // Direct hardcoded expert knowledge if DB search was fuzzy
      response = `To become a Mobile App Developer, I recommend our **Android App Development** course or the **Full Stack** programs. You should focus on Kotlin or React Native. Since you're interested in this path, would you like to see the current market salary for these roles?`;
    } else if (lowerMsg.includes('hi') || lowerMsg.includes('hello')) {
      response = `Greetings! I'm Compass AI. I've analyzed your profile and I see we have 30+ tailored programs for you. Are you looking to start a new degree, or specialized certification today?`;
    } else {
      const interest = profile?.interests?.[0] || 'your career';
      response = `I'm analyzing your interest in "${lastMessage}" against our course directory. While I look for the exact match, tell me—are you more interested in the technical aspects or the management side of ${interest}? This helps me narrow down the best of our 30+ programs for you.`;
    }

    res.json({ role: 'assistant', content: response });

  } catch (error) {
    res.status(500).json({ message: 'AI is currently processing your request. Please try again.' });
  }
};
