import React, { useState, useEffect } from 'react';
import { motion, Reorder } from 'framer-motion';
import { Layout, Search, Plus, MapPin, GraduationCap, Clock, Loader2, Sparkles, X, MoreHorizontal } from 'lucide-react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';

const ShortlistBoard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { addToast } = useToast();

  const columns = [
    { id: 'planning', title: 'Target Schools', icon: Sparkles, color: 'text-gold-600', bg: 'bg-gold-50' },
    { id: 'applied', title: 'Application Sent', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 'admitted', title: 'Offers Received', icon: GraduationCap, color: 'text-forest-600', bg: 'bg-forest-50' }
  ];

  const fetchData = async () => {
    try {
      const { data } = await api.get('/shortlist');
      setItems(data);
    } catch (error) {
      console.error('Failed to fetch shortlist:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/shortlist/${id}`, { status: newStatus });
      setItems(prev => prev.map(item => item._id === id ? { ...item, status: newStatus } : item));
      addToast(`Moved to ${newStatus.replace('-', ' ')}`, 'success');
    } catch (error) {
      addToast('Failed to update status', 'error');
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/shortlist/${id}`);
      setItems(prev => prev.filter(i => i._id !== id));
      addToast('Removed from shortlist', 'info');
    } catch (error) {
      addToast('Failed to remove item', 'error');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-parchment-50">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-4 border border-indigo-200">
              <Layout className="w-3 h-3" /> Planner
            </div>
            <h1 className="font-playfair font-bold text-5xl text-dark-800">College Shortlist</h1>
            <p className="text-ink-500 mt-2">Strategize your applications with a Kanban-style planning board.</p>
          </div>
          <button className="bg-dark-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-forest-700 transition-all shadow-lg flex items-center gap-2">
            <Plus className="w-5 h-5" /> Add Institution
          </button>
        </div>

        {/* Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {columns.map(col => (
            <div key={col.id} className="flex flex-col">
              <div className={`p-5 rounded-t-[2rem] ${col.bg} border-l border-t border-r border-parchment-200 flex justify-between items-center`}>
                <h3 className={`font-bold flex items-center gap-2 ${col.color}`}>
                  <col.icon className="w-5 h-5" /> {col.title}
                </h3>
                <span className="bg-white px-3 py-1 rounded-full text-[10px] font-bold text-ink-400 border border-parchment-200">
                  {items.filter(i => i.status === col.id).length}
                </span>
              </div>
              
              <div className="flex-1 bg-white/50 min-h-[600px] p-4 rounded-b-[2rem] border border-parchment-200 space-y-4">
                {items.filter(i => i.status === col.id).map(item => (
                  <motion.div
                    key={item._id}
                    layoutId={item._id}
                    className="bg-white p-6 rounded-2xl border border-parchment-200 shadow-sm hover:shadow-md transition-all group relative"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-ink-900 pr-6">{item.courseApplying || item.notes || 'Unspecified'}</h4>
                      <button 
                        onClick={() => removeItem(item._id)}
                        className="p-1 hover:bg-red-50 text-ink-200 hover:text-red-500 rounded-full transition-colors absolute top-4 right-4"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-ink-400 font-medium mb-4">{item.collegeName || 'Draft Institution'}</p>
                    
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-parchment-100">
                      <select 
                        value={item.status}
                        onChange={(e) => updateStatus(item._id, e.target.value)}
                        className="text-[9px] font-bold uppercase tracking-widest text-ink-400 bg-parchment-50 px-2 py-1 rounded-md focus:outline-none"
                      >
                        {columns.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                      </select>
                      <button className="ml-auto p-1 text-ink-300 hover:text-dark-900 transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}

                {items.filter(i => i.status === col.id).length === 0 && (
                  <div className="text-center py-12 text-ink-300 italic text-sm">
                    No items in {col.title}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShortlistBoard;
