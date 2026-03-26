import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2, ArrowRight, BookOpen, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchBookmarks = async () => {
    try {
      const { data } = await api.get('/bookmarks');
      setBookmarks(data);
    } catch (error) {
      console.error('Failed to fetch bookmarks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const removeBookmark = async (courseId) => {
    try {
      await api.post(`/bookmarks/${courseId}`);
      setBookmarks(prev => prev.filter(b => b._id !== courseId));
      addToast('Removed from bookmarks', 'info');
    } catch (error) {
      addToast('Failed to remove bookmark', 'error');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="font-playfair font-bold text-5xl text-dark-800 mb-2">My Saved Courses</h1>
          <p className="text-ink-500">Your personal selection of academic opportunities.</p>
        </div>

        {bookmarks.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatePresence>
              {bookmarks.map((course) => (
                <motion.div
                  key={course._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-3xl border border-parchment-200 shadow-xl overflow-hidden group hover:border-gold-300 transition-all"
                >
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-gold-700 font-mono text-xs uppercase tracking-widest bg-gold-50 px-3 py-1 rounded-full border border-gold-100">
                        {course.category}
                      </span>
                      <button 
                        onClick={() => removeBookmark(course._id)}
                        className="p-2 text-ink-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <h3 className="font-playfair font-bold text-2xl text-ink-900 mb-3 group-hover:text-forest-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-ink-500 mb-6">{course.institution}</p>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-parchment-100">
                      <div className="flex items-center gap-2 text-ink-400 text-xs font-bold uppercase tracking-widest">
                        <BookOpen className="w-4 h-4" /> {course.mode}
                      </div>
                      <Link 
                        to={`/courses/${course._id}`}
                        className="flex items-center gap-2 text-forest-600 font-bold hover:underline"
                      >
                        Details <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border-2 border-dashed border-parchment-300 p-20 text-center">
            <div className="w-20 h-20 bg-parchment-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-parchment-200" />
            </div>
            <h3 className="font-playfair font-bold text-2xl text-ink-900 mb-2">No bookmarks yet</h3>
            <p className="text-ink-400 mb-8">Courses you save will appear here for easy access.</p>
            <Link to="/courses" className="bg-forest-600 text-white px-8 py-4 rounded-full font-bold hover:bg-forest-700 transition-all inline-block shadow-lg">
              Explore Directory
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookmarks;
