import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';

const Roadmap = () => {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchRoadmap = async () => {
    try {
      const { data } = await api.get('/roadmap');
      setRoadmap(data);
    } catch (error) {
      console.error('Failed to fetch roadmap:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const toggleStep = async (stepId, currentState) => {
    try {
      const { data } = await api.post('/roadmap/progress', { 
        stepId, 
        completed: !currentState 
      });
      setRoadmap(data);
      addToast(currentState ? 'Step marked as pending' : 'Milestone achieved!', 'success');
    } catch (error) {
      addToast('Failed to update progress', 'error');
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;
  if (!roadmap) return null;

  const completedCount = roadmap.steps.filter(s => s.completed).length;
  const progressPercent = (completedCount / roadmap.steps.length) * 100;

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-parchment-200 overflow-hidden">
      <div className="p-8 bg-forest-700 text-white flex justify-between items-center">
        <div>
          <h3 className="font-playfair font-bold text-2xl flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-gold-400" /> Your Academic Roadmap
          </h3>
          <p className="text-forest-200 text-sm mt-1">Track your journey to success</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-gold-400">{Math.round(progressPercent)}%</span>
          <p className="text-xs uppercase tracking-widest text-forest-300">Complete</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-parchment-100 w-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          className="h-full bg-gold-400"
        />
      </div>

      <div className="p-8 space-y-6">
        {roadmap.steps.map((step, idx) => (
          <div key={step.stepId} className="flex gap-6 relative group">
            {/* Timeline Line */}
            {idx !== roadmap.steps.length - 1 && (
              <div className="absolute left-4 top-8 bottom-[-24px] w-0.5 bg-parchment-100 group-last:hidden" />
            )}
            
            {/* Icon */}
            <button 
              onClick={() => toggleStep(step.stepId, step.completed)}
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                step.completed 
                  ? 'bg-forest-600 text-white shadow-lg shadow-forest-100' 
                  : 'bg-white border-2 border-parchment-200 text-parchment-300'
              }`}
            >
              {step.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-4 h-4" />}
            </button>

            {/* Content */}
            <div className={`flex-1 transition-all ${step.completed ? 'opacity-50' : ''}`}>
              <h4 className={`font-bold text-lg ${step.completed ? 'text-ink-400' : 'text-ink-900 group-hover:text-forest-600'}`}>
                {step.title}
              </h4>
              {step.completed && (
                <p className="text-xs text-forest-500 mt-1 flex items-center gap-1">
                  Completed on {new Date(step.completedAt).toLocaleDateString()}
                </p>
              )}
            </div>
            
            {!step.completed && (
              <ArrowRight className="w-4 h-4 text-parchment-300 opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roadmap;
