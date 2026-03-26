import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Plus, Trash2, CheckCircle2, Circle, Loader2, Sparkles, Flag } from 'lucide-react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newGoal, setNewGoal] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const { addToast } = useToast();

  const fetchGoals = async () => {
    try {
      const { data } = await api.get('/goals');
      setGoals(data);
    } catch (error) {
      console.error('Failed to fetch goals:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleAddGoal = async (e) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    setIsAdding(true);
    try {
      const { data } = await api.post('/goals', { title: newGoal });
      setGoals([...goals, data]);
      setNewGoal('');
      addToast('Goal added successfully!', 'success');
    } catch (error) {
      addToast('Failed to add goal', 'error');
    } finally {
      setIsAdding(false);
    }
  };

  const toggleGoalStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'completed' ? 'in-progress' : 'completed';
    try {
      const { data } = await api.patch(`/goals/${id}`, { status: nextStatus });
      setGoals(prev => prev.map(g => g._id === id ? data : g));
      addToast(nextStatus === 'completed' ? 'Goal achieved! 🏆' : 'Goal updated', 'success');
    } catch (error) {
      addToast('Failed to update goal', 'error');
    }
  };

  const deleteGoal = async (id) => {
    try {
      await api.delete(`/goals/${id}`);
      setGoals(prev => prev.filter(g => g._id !== id));
      addToast('Goal deleted', 'info');
    } catch (error) {
      addToast('Failed to delete goal', 'error');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;

  const completedCount = goals.filter(g => g.status === 'completed').length;
  const progress = goals.length > 0 ? (completedCount / goals.length) * 100 : 0;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-gold-100 text-gold-700 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-4">
              <Sparkles className="w-3 h-3" /> Ambition Tracker
            </div>
            <h1 className="font-playfair font-bold text-5xl text-dark-800">My Goals</h1>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-forest-600">{Math.round(progress)}%</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-ink-400">Total Progress</div>
          </div>
        </div>

        {/* New Goal Form */}
        <form onSubmit={handleAddGoal} className="mb-12 bg-white p-6 rounded-3xl shadow-xl border border-parchment-200 flex gap-4">
          <input
            type="text"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            placeholder="What do you want to achieve?"
            className="flex-1 bg-parchment-50 border border-parchment-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 font-medium"
          />
          <button
            type="submit"
            disabled={isAdding || !newGoal.trim()}
            className="bg-forest-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-forest-700 transition-all shadow-lg disabled:opacity-50 flex items-center gap-2"
          >
            {isAdding ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />} Add
          </button>
        </form>

        <div className="space-y-4">
          <AnimatePresence>
            {goals.map((goal) => (
              <motion.div
                key={goal._id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`bg-white p-6 rounded-3xl border border-parchment-200 shadow-md flex items-center gap-6 group transition-all ${goal.status === 'completed' ? 'bg-parchment-50/50' : ''}`}
              >
                <button
                  onClick={() => toggleGoalStatus(goal._id, goal.status)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    goal.status === 'completed' 
                      ? 'bg-forest-600 text-white' 
                      : 'bg-white border-2 border-parchment-200 text-parchment-300'
                  }`}
                >
                  {goal.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </button>
                
                <div className="flex-1">
                  <h3 className={`font-bold text-xl ${goal.status === 'completed' ? 'text-ink-400 line-through' : 'text-ink-900'}`}>
                    {goal.title}
                  </h3>
                  <div className="flex gap-4 mt-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-ink-300 flex items-center gap-1">
                      <Flag className="w-3 h-3" /> {goal.category}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => deleteGoal(goal._id)}
                  className="p-2 text-ink-200 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {goals.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-parchment-300">
              <Target className="w-16 h-16 text-parchment-200 mx-auto mb-4" />
              <p className="text-ink-400 font-medium">No goals set yet. Start your journey today!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Goals;
