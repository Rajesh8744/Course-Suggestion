import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from './db.js';
import User from '../models/User.js';
import Course from '../models/Course.js';
import StudentProfile from '../models/StudentProfile.js';
import SuggestionLog from '../models/SuggestionLog.js';

dotenv.config();

// Removed direct connectDB() call so it can be imported safely
import Exam from '../models/Exam.js';
import ForumPost from '../models/ForumPost.js';

const courses = [
  // ... existing courses ...
  {
    title: 'B.Tech in Computer Science and Engineering',
    description: 'A 4-year undergraduate program focusing on software development and computer systems.',
    category: 'Engineering',
    targetStudentType: ['pre-college'],
    eligibleStreams: ['Science'],
    minGrade12Percentage: 70,
    requiredDegrees: [],
    duration: '4 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 800000,
    institution: 'Indian Institute of Technology (IIT) Delhi',
    interestTags: ['Technology', 'Programming', 'Engineering'],
    careerTags: ['Software Engineer', 'Data Scientist', 'Developer'],
    skills: ['C++', 'Python', 'Data Structures', 'Algorithms'],
    isActive: true
  },
  {
    title: 'MBBS (Bachelor of Medicine and Bachelor of Surgery)',
    description: 'Comprehensive 5.5-year medical degree preparing students for a career as a doctor.',
    category: 'Medicine',
    targetStudentType: ['pre-college'],
    eligibleStreams: ['Science'],
    minGrade12Percentage: 80,
    requiredDegrees: [],
    duration: '5.5 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 1500000,
    institution: 'All India Institute of Medical Sciences (AIIMS)',
    interestTags: ['Medicine', 'Healthcare', 'Biology'],
    careerTags: ['Doctor', 'Surgeon', 'Healthcare Professional'],
    skills: ['Anatomy', 'Physiology', 'Patient Care'],
    isActive: true
  },
  {
    title: 'Master of Business Administration (MBA)',
    description: 'A 2-year flagship program to build advanced leadership and management skills.',
    category: 'Business',
    targetStudentType: ['post-college'],
    eligibleStreams: [],
    minGrade12Percentage: 0,
    requiredDegrees: ['Any', 'B.Tech', 'B.Com', 'BBA'],
    duration: '2 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 2500000,
    institution: 'Indian Institute of Management (IIM) Ahmedabad',
    interestTags: ['Business', 'Leadership', 'Management'],
    careerTags: ['Manager', 'Consultant', 'Entrepreneur'],
    skills: ['Strategy', 'Operations', 'Finance'],
    isActive: true
  },
  {
    title: 'Full-Stack Web Development Bootcamp',
    description: 'Intensive 6-month bootcamp covering MERN stack and modern web deployment.',
    category: 'IT/Software',
    targetStudentType: ['post-college'],
    eligibleStreams: [],
    minGrade12Percentage: 0,
    requiredDegrees: ['Any'],
    duration: '6 Months',
    durationType: 'short-term',
    mode: 'online',
    fees: 150000,
    institution: 'Scaler Academy',
    interestTags: ['Technology', 'Programming', 'Web Design'],
    careerTags: ['Software Engineer', 'Web Developer', 'Freelancer'],
    skills: ['React', 'Node.js', 'MongoDB', 'Express'],
    isActive: true
  },
  {
    title: 'B.Com (Hons.) in Accounting & Finance',
    description: 'A prestigious 3-year degree focusing on financial accounting, auditing, and corporate laws.',
    category: 'Commerce',
    targetStudentType: ['pre-college'],
    eligibleStreams: ['Commerce'],
    minGrade12Percentage: 75,
    requiredDegrees: [],
    duration: '3 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 300000,
    institution: 'Shri Ram College of Commerce (SRCC), Delhi',
    interestTags: ['Finance', 'Accounting', 'Business'],
    careerTags: ['Accountant', 'Financial Analyst', 'Auditor'],
    skills: ['Accounting', 'Audit', 'Taxation'],
    isActive: true
  },
  {
    title: 'B.A. in Psychology',
    description: 'A 3-year program exploring human behavior, mental processes, and clinical psychology basics.',
    category: 'Arts',
    targetStudentType: ['pre-college'],
    eligibleStreams: ['Any'],
    minGrade12Percentage: 60,
    requiredDegrees: [],
    duration: '3 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 200000,
    institution: 'LADY SHRI RAM COLLEGE (LSR), Delhi',
    interestTags: ['Human Behavior', 'Psychology', 'Counseling'],
    careerTags: ['Counselor', 'HR Professional', 'Psychologist aide'],
    skills: ['Communication', 'Analysis', 'Empathy'],
    isActive: true
  },
  {
    title: 'Diploma in Graphic Design & Animation',
    description: 'A creative 1-year diploma covering digital art, UI/UX, and 3D animation.',
    category: 'Arts',
    targetStudentType: ['pre-college'],
    eligibleStreams: ['Any'],
    minGrade12Percentage: 50,
    requiredDegrees: [],
    duration: '1 Year',
    durationType: 'short-term',
    mode: 'hybrid',
    fees: 250000,
    institution: 'National Institute of Design (NID)',
    interestTags: ['Creative', 'Design', 'Art'],
    careerTags: ['Graphic Designer', 'UI/UX Designer', 'Animator'],
    skills: ['Photoshop', 'Illustrator', '3ds Max'],
    isActive: true
  },
  {
    title: 'Data Science & Machine Learning Specialization',
    description: 'Advanced 8-month program for professionals looking to transition into the field of Data Science.',
    category: 'IT/Software',
    targetStudentType: ['post-college'],
    eligibleStreams: [],
    minGrade12Percentage: 0,
    requiredDegrees: ['B.Tech', 'B.Sc', 'Maths Background'],
    duration: '8 Months',
    durationType: 'short-term',
    mode: 'online',
    fees: 180000,
    institution: 'UpGrad (IIIT Bangalore)',
    interestTags: ['Data', 'AI', 'Mathematics'],
    careerTags: ['Data Scientist', 'ML Engineer', 'Data Analyst'],
    skills: ['Python', 'Tabular Data', 'Scikit-Learn'],
    isActive: true
  },
  {
    title: 'B.Sc in Nursing',
    description: 'A 4-year professional program focusing on patient care and medical support systems.',
    category: 'Medicine',
    targetStudentType: ['pre-college'],
    eligibleStreams: ['Science'],
    minGrade12Percentage: 65,
    requiredDegrees: [],
    duration: '4 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 400000,
    institution: 'Christian Medical College (CMC), Vellore',
    interestTags: ['Healthcare', 'Patient Care', 'Nursing'],
    careerTags: ['Nurse', 'Clinical Coordinator', 'Medical Assistant'],
    skills: ['CPR', 'Patient Monitoring', 'Medical Ethics'],
    isActive: true
  },
  {
    title: 'Bachelor of Hotel Management (BHM)',
    description: 'A 4-year program for managing hospitality services, culinary arts, and hotel operations.',
    category: 'Vocational',
    targetStudentType: ['pre-college'],
    eligibleStreams: ['Any'],
    minGrade12Percentage: 55,
    requiredDegrees: [],
    duration: '4 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 600000,
    institution: 'Institute of Hotel Management (IHM), Mumbai',
    interestTags: ['Hospitality', 'Culinary', 'Tourism'],
    careerTags: ['Hotel Manager', 'Chef', 'Front Office Head'],
    skills: ['Operations', 'Guest Relations', 'F&B Management'],
    isActive: true
  },
  {
    title: 'M.Tech in Artificial Intelligence',
    description: 'Specialized 2-year postgraduate program for deep research in AI and Deep Learning.',
    category: 'Engineering',
    targetStudentType: ['post-college'],
    eligibleStreams: [],
    minGrade12Percentage: 0,
    requiredDegrees: ['B.Tech CSE', 'B.Tech IT'],
    duration: '2 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 500000,
    institution: 'Indian Institute of Science (IISc), Bangalore',
    interestTags: ['AI', 'Research', 'Robotics'],
    careerTags: ['AI Researcher', 'Robotics Engineer', 'Scientist'],
    skills: ['PyTorch', 'TensorFlow', 'Neural Networks'],
    isActive: true
  },
  {
    title: 'LLB (Bachelor of Law)',
    description: 'A 3-year professional law degree for graduates across different backgrounds.',
    category: 'Law',
    targetStudentType: ['post-college'],
    eligibleStreams: [],
    minGrade12Percentage: 0,
    requiredDegrees: ['Any'],
    duration: '3 Years',
    durationType: 'long-term',
    mode: 'offline',
    fees: 450000,
    institution: 'National Law School of India University (NLSIU)',
    interestTags: ['Law', 'Justice', 'Advocacy'],
    careerTags: ['Lawyer', 'Judge', 'Legal Consultant'],
    skills: ['Legal Drafting', 'Public Speaking', 'Litigation'],
    isActive: true
  },
  {
    title: 'Digital Marketing & Growth Mastery',
    description: 'A 4-month practical course on SEO, PPC, and Social Media strategies.',
    category: 'Business',
    targetStudentType: ['post-college'],
    eligibleStreams: [],
    minGrade12Percentage: 0,
    requiredDegrees: ['Any'],
    duration: '4 Months',
    durationType: 'short-term',
    mode: 'online',
    fees: 80000,
    institution: 'Digital Vidya',
    interestTags: ['Marketing', 'Social Media', 'Growth'],
    careerTags: ['SEO Manager', 'Content Strategist', 'Growth Hacker'],
    skills: ['Google Ads', 'SEO', 'Meta Marketing'],
    isActive: true
  },
  {
    title: 'Chartered Accountancy (CA)',
    description: 'National professional course for aspirants in Finance and Auditing.',
    category: 'Finance',
    targetStudentType: ['pre-college', 'post-college'],
    eligibleStreams: ['Commerce'],
    minGrade12Percentage: 50,
    requiredDegrees: [],
    duration: '4.5 Years',
    durationType: 'long-term',
    mode: 'hybrid',
    fees: 200000,
    institution: 'ICAI',
    interestTags: ['Auditing', 'Finance', 'Taxation'],
    careerTags: ['Chartered Accountant', 'Financial Officer'],
    skills: ['Accounting', 'Audit', 'Tax Planning'],
    isActive: true
  }
];

const exams = [
  {
    name: 'JEE Main',
    fullName: 'Joint Entrance Examination Main',
    month: 'January/April',
    registrationDeadline: new Date('2025-11-30'),
    examDate: new Date('2026-01-20'),
    officialLink: 'https://jeemain.nta.nic.in/',
    applicableFor: 'pre-college',
    targetCourses: ['B.Tech', 'B.Arch']
  },
  {
    name: 'NEET UG',
    fullName: 'National Eligibility cum Entrance Test',
    month: 'May',
    registrationDeadline: new Date('2026-03-01'),
    examDate: new Date('2026-05-05'),
    officialLink: 'https://neet.nta.nic.in/',
    applicableFor: 'pre-college',
    targetCourses: ['MBBS', 'BDS']
  },
  {
    name: 'CAT',
    fullName: 'Common Admission Test',
    month: 'November',
    registrationDeadline: new Date('2025-09-15'),
    examDate: new Date('2025-11-24'),
    officialLink: 'https://iimcat.ac.in/',
    applicableFor: 'post-college',
    targetCourses: ['MBA', 'PGDM']
  },
  {
    name: 'GATE',
    fullName: 'Graduate Aptitude Test in Engineering',
    month: 'February',
    registrationDeadline: new Date('2025-10-10'),
    examDate: new Date('2026-02-01'),
    officialLink: 'https://gate.iitk.ac.in/',
    applicableFor: 'post-college',
    targetCourses: ['M.Tech', 'PhD']
  }
];

const forumPosts = [
  {
    title: 'How to prepare for JEE Mains while being in a regular school?',
    content: 'I find it hard to balance school exams and competitive prep. Any tips from seniors?',
    category: 'Exam Prep',
    tags: ['jee', 'school-balance', 'preparation'],
  },
  {
    title: 'MBA vs M.Tech: Which one is better after B.Tech CSE?',
    content: 'I am confused between pursuing technical expertise or management skills. What factors should I consider?',
    category: 'Career Advice',
    tags: ['mba', 'mtech', 'career-path'],
  },
  {
    title: 'Best resources for learning MERN Stack in 2025?',
    content: 'I want to build a career in web development. Which courses or documentation should I follow?',
    category: 'Admissions Help',
    tags: ['web-dev', 'mern', 'learning'],
  }
];

export const seedDatabase = async () => {
  try {
    const courseCount = await Course.countDocuments();
    if (courseCount >= courses.length) {
        console.log('Courses already exist and count matches. To force seed, use manual deletion.');
        // Still proceed to ensure other items (Exams, Forum) are present if missing
    }

    await Course.deleteMany();
    await User.deleteMany();
    await StudentProfile.deleteMany();
    await SuggestionLog.deleteMany();
    await Exam.deleteMany();
    await ForumPost.deleteMany();

    console.log('Data Destroyed...');

    // Create Admin
    const adminUser = new User({
        name: 'Admin User',
        email: 'admin@coursesuggest.com',
        password: 'admin123',
        role: 'admin',
        studentType: 'pre-college'
    });
    const savedAdmin = await adminUser.save();

    // Create Admin Profile
    await StudentProfile.create({
        user: savedAdmin._id,
        studentType: 'pre-college',
        stream: 'Science',
        grade12Percentage: 85,
        interests: ['Technology', 'Programming'],
        careerGoals: ['Software Engineer'],
        preferredMode: 'any',
        preferredDuration: 'any'
    });

    // Create a regular user who will act as a Mentor
    const mentorUser = new User({
        name: 'Siddharth Sharma',
        email: 'siddharth@mentor.com',
        password: 'password123',
        role: 'mentor'
    });
    const savedMentor = await mentorUser.save();

    // Add isActive to courses and insert
    await Course.insertMany(courses);
    await Exam.insertMany(exams);
    
    // Insert forum posts with author
    const postsWithAuthor = forumPosts.map(post => ({ ...post, author: savedAdmin._id }));
    await ForumPost.insertMany(postsWithAuthor);

    console.log('Data Imported!');
    console.log('Default Seed Data Imported successfully!');
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
  }
};

if (process.argv[2] === '-d') {
  // destroy
} else if (import.meta.url === `file://${process.argv[1]}`) {
  connectDB().then(() => {
    seedDatabase().then(() => process.exit());
  });
}

