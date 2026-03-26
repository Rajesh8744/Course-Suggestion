import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const mentors = [
  {
    name: 'Dr. Aarav Sharma',
    email: 'aarav.aiims@mentor.com',
    password: 'password123',
    role: 'mentor',
    mentorBio: 'Post-graduate resident at AIIMS Delhi. Passionate about helping medical aspirants navigate NEET and med-school life.',
    mentorInstitution: 'AIIMS Delhi',
    mentorDepartment: 'General Medicine',
    mentorExpertise: ['NEET-UG Preparation', 'Medical Research', 'Anatomy'],
    mentorRating: 4.9
  },
  {
    name: 'Priya Iyer',
    email: 'priya.iit@mentor.com',
    password: 'password123',
    role: 'mentor',
    mentorBio: 'Final year CSE student at IIT Delhi. Specialized in competitive programming and placement prep.',
    mentorInstitution: 'IIT Delhi',
    mentorDepartment: 'Computer Science',
    mentorExpertise: ['JEE Advanced', 'DSA', 'SDE Placements'],
    mentorRating: 4.8
  },
  {
    name: 'Rahul Verma',
    email: 'rahul.iim@mentor.com',
    password: 'password123',
    role: 'mentor',
    mentorBio: 'Consultant at BCG, IIM Ahmedabad Alumnus. Guidance on CAT, GMAT and Management careers.',
    mentorInstitution: 'IIM Ahmedabad',
    mentorDepartment: 'Business Management',
    mentorExpertise: ['CAT Prep', 'Consulting CASE Interviews', 'GMAT'],
    mentorRating: 5.0
  },
  {
    name: 'Ananya Das',
    email: 'ananya.nid@mentor.com',
    password: 'password123',
    role: 'mentor',
    mentorBio: 'UI/UX Designer at Adobe, NID Ahmedabad Graduate. Portfolio building and creative career advice.',
    mentorInstitution: 'NID Ahmedabad',
    mentorDepartment: 'Graphic Design',
    mentorExpertise: ['Portfolio Design', 'UI/UX', 'DAT Prelims/Mains'],
    mentorRating: 4.7
  },
  {
    name: 'Adv. Vikram Singh',
    email: 'vikram.nlsiu@mentor.com',
    password: 'password123',
    role: 'mentor',
    mentorBio: 'Associate at Shardul Amarchand Mangaldas. NLSIU Bangalore Alumnus. Expert in CLAT and Corporate Law.',
    mentorInstitution: 'NLSIU Bangalore',
    mentorDepartment: 'Corporate Law',
    mentorExpertise: ['CLAT Prep', 'Moot Court', 'Corporate Internships'],
    mentorRating: 4.9
  }
];

const seedMentors = async () => {
  try {
    console.log('Connecting to Atlas for Mentor Seeding...');
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log('Clearing existing mentors...');
    await User.deleteMany({ role: 'mentor' });
    
    console.log(`Inserting ${mentors.length} mentors...`);
    await User.insertMany(mentors);
    
    console.log('Mentor Seeding COMPLETE!');
    process.exit(0);
  } catch (err) {
    console.error('MENTOR SEEDING FAILED:', err.message);
    process.exit(1);
  }
};

seedMentors();
