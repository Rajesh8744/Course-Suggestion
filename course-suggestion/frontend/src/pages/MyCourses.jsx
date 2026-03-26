import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, Award, ChevronRight, IndianRupee, CheckCircle, Search, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const MyCourses = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        // We can get enrolled courses by hitting the user profile or a specific payment endpoint
        // Let's use the user API if it populates enrolledCourses, or filter courses
        const res = await api.get('/auth/me'); // Assuming this returns user with enrolledCourses
        const courseIds = res.data.enrolledCourses || [];
        
        if (courseIds.length > 0) {
          const coursesRes = await api.get('/courses');
          const myCourses = coursesRes.data.filter(c => courseIds.includes(c._id));
          setEnrolledCourses(myCourses);
        }
      } catch (err) {
        console.error('Error fetching enrolled courses:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrolledCourses();
  }, []);

  const filteredCourses = enrolledCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.institution.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment-50 pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-4xl font-black text-ink-900 mb-2">My Learning Path</h1>
          <p className="text-ink-500 font-body max-w-xl text-lg">
            Track your progress, access course materials, and continue your journey to success.
          </p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
          <input
            type="text"
            placeholder="Search your courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-white border border-parchment-200 rounded-2xl py-3 pl-11 pr-4 w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-gold-500/20 shadow-sm"
          />
        </div>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-parchment-200">
          <div className="w-20 h-20 bg-parchment-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-ink-300" />
          </div>
          <h2 className="text-2xl font-display font-bold text-ink-900 mb-3">No courses yet</h2>
          <p className="text-ink-500 mb-8 max-w-sm mx-auto">
            You haven't enrolled in any courses. Explore our catalog to start your learning journey.
          </p>
          <Link to="/courses" className="btn-gold px-8 py-3">
            Browse Courses <Rocket className="w-4 h-4 ml-2" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={course._id}
              className="group bg-white rounded-3xl shadow-sm border border-parchment-200 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-forest-50 text-forest-600 text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-forest-100 flex items-center gap-1.5">
                    <CheckCircle className="w-3 h-3" /> Enrolled
                  </span>
                  <p className="text-xs font-mono text-ink-300 font-bold uppercase tracking-widest">{course.category}</p>
                </div>
                
                <h3 className="font-display text-xl font-bold text-ink-900 mb-2 truncate group-hover:text-gold-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-ink-400 font-body mb-6 line-clamp-1">{course.institution}</p>

                <div className="flex items-center gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-ink-300" />
                    <span className="text-xs text-ink-500 font-medium">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-ink-300" />
                    <span className="text-xs text-ink-500 font-medium">Verified</span>
                  </div>
                </div>

                <Link
                  to={`/courses/${course._id}`}
                  className="w-full flex items-center justify-between p-4 bg-parchment-50 rounded-2xl group/btn hover:bg-gold-500 transition-all duration-300"
                >
                  <span className="text-sm font-bold text-ink-900 group-hover/btn:text-white">Access Course</span>
                  <ChevronRight className="w-4 h-4 text-gold-600 group-hover/btn:text-white translate-x-0 group-hover/btn:translate-x-1 transition-all" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;
