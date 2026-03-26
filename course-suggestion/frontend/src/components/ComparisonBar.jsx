import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, X, ArrowRight, BookOpen } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useNavigate } from 'react-router-dom';

const ComparisonBar = () => {
  const { selectedCourses, toggleCompare, clearCompare } = useCompare();
  const navigate = useNavigate();

  if (selectedCourses.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto bg-ink-900 text-white p-4 rounded-t-3xl shadow-2xl flex flex-wrap items-center justify-between gap-4 pointer-events-auto border-x border-t border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gold-500 rounded-2xl flex items-center justify-center text-ink-900">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-playfair font-bold text-lg leading-tight">Course Comparison</h4>
              <p className="text-xs text-white/50">{selectedCourses.length} of 3 courses selected</p>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-3 overflow-x-auto no-scrollbar">
            {selectedCourses.map(course => (
              <div 
                key={course._id} 
                className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-xl border border-white/5 whitespace-nowrap group hover:bg-white/20 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-gold-400" />
                <span className="text-sm font-medium">{course.title}</span>
                <button 
                  onClick={() => toggleCompare(course)}
                  className="p-1 hover:bg-white/10 rounded-full text-white/40 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={clearCompare}
              className="text-xs text-white/50 hover:text-white transition-colors uppercase tracking-widest font-bold"
            >
              Clear
            </button>
            <button
              onClick={() => navigate('/compare')}
              disabled={selectedCourses.length < 2}
              className="bg-gold-500 text-ink-900 px-6 py-3 rounded-full font-bold hover:bg-gold-400 transition-all shadow-lg flex items-center gap-2 disabled:opacity-50 disabled:grayscale"
            >
              Compare Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComparisonBar;
