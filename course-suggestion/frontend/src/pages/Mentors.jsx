import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, GraduationCap, Star, ShieldCheck, Mail, Send, Loader2, Sparkles, X } from 'lucide-react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Mentors = () => {
  const { user } = useContext(AuthContext);
  const [mentors, setMentors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequestModal, setShowRequestModal] = useState(null); // mentorId
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { addToast } = useToast();

  const fetchData = async () => {
    try {
      const [mentorsRes, requestsRes] = await Promise.all([
        api.get('/mentors/directory'),
        api.get('/mentors/my-requests')
      ]);
      setMentors(mentorsRes.data);
      setRequests(requestsRes.data);
    } catch (error) {
      console.error('Failed to fetch mentorship data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRequest = async () => {
    if (!message.trim()) return;
    setSubmitting(true);
    try {
      await api.post('/mentors/request', { mentorId: showRequestModal, message });
      addToast('Request sent! The mentor will be notified.', 'success');
      setShowRequestModal(null);
      setMessage('');
      fetchData();
    } catch (error) {
      addToast('Failed to send request', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const getRequestStatus = (mentorId) => {
    return requests.find(r => r.mentorId?._id === mentorId || r.mentorId === mentorId);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-forest-100 text-forest-700 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-4 border border-forest-200">
            <Users className="w-3 h-3" /> Mentorship Network
          </div>
          <h1 className="font-playfair font-bold text-5xl text-dark-800">Learn from Experts</h1>
          <p className="text-ink-500 mt-2 max-w-2xl">Connect with senior students and professionals from prestigious institutions in India and abroad.</p>
        </div>

        {/* Mentor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentors.map((mentor) => {
            const request = getRequestStatus(mentor._id);
            return (
              <motion.div 
                key={mentor._id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2rem] border border-parchment-200 shadow-xl overflow-hidden flex flex-col group h-full"
              >
                <div className="h-3 bg-forest-500" />
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-parchment-50 rounded-2xl flex items-center justify-center text-forest-600 font-bold text-2xl border border-parchment-100 group-hover:bg-forest-500 group-hover:text-white transition-all">
                      {mentor.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-playfair font-bold text-xl text-ink-900 flex items-center gap-2">
                        {mentor.name}
                        <div className="group/shield relative">
                          <ShieldCheck className="w-4 h-4 text-forest-500 fill-forest-50" />
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-dark-900 text-white text-[8px] p-2 rounded hidden group-hover/shield:block">Verified Academic Mentor</div>
                        </div>
                      </h3>
                      <p className="text-xs font-bold text-gold-600 uppercase tracking-widest">{mentor.role}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-4 h-4 text-ink-300 mt-1" />
                      <div>
                        <p className="text-[10px] font-bold text-ink-400 uppercase tracking-widest">Background</p>
                        <p className="text-sm font-medium text-ink-800">{mentor.mentorInstitution || 'Top Institution'}</p>
                        <p className="text-[10px] text-ink-400">{mentor.mentorDepartment}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Star className="w-4 h-4 text-gold-500 mt-1" />
                      <div>
                        <p className="text-[10px] font-bold text-ink-400 uppercase tracking-widest">Expertise</p>
                        <p className="text-sm font-medium text-ink-800">
                          {mentor.mentorExpertise?.join(', ') || 'General Mentorship'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6 bg-parchment-50 p-4 rounded-2xl border border-parchment-100 italic text-sm text-ink-600">
                    "{mentor.mentorBio || 'I am looking forward to helping you with your academic journey.'}"
                  </div>

                  <div className="mt-auto pt-6 border-t border-parchment-100 flex items-center justify-between">
                    {request ? (
                      <span className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest ${
                        request.status === 'pending' ? 'bg-amber-50 text-gold-700 border border-gold-200' :
                        request.status === 'accepted' ? 'bg-forest-50 text-forest-700 border border-forest-200' : 
                        'bg-red-50 text-rust-600 border border-rust-200'
                      }`}>
                        {request.status}
                      </span>
                    ) : (
                      <button 
                        onClick={() => setShowRequestModal(mentor._id)}
                        className="bg-forest-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-forest-700 transition-all shadow-md flex items-center gap-2 btn-ripple"
                      >
                        <Mail className="w-4 h-4" /> Request Mentorship
                      </button>
                    )}
                    <div className="flex items-center gap-1 text-gold-600 font-bold text-sm">
                      <Star className="w-3 h-3 fill-gold-600" /> {mentor.mentorRating || '4.8'}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Request Modal */}
        <AnimatePresence>
          {showRequestModal && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                onClick={() => setShowRequestModal(null)}
                className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-[60]"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl z-[70] overflow-hidden border border-parchment-200"
              >
                <div className="p-8 border-b border-parchment-100 flex justify-between items-center bg-parchment-50">
                  <h2 className="font-playfair font-bold text-2xl text-ink-900">Request Mentorship</h2>
                  <button onClick={() => setShowRequestModal(null)} className="p-2 hover:bg-white rounded-full transition-colors"><X className="w-6 h-6 text-ink-400" /></button>
                </div>
                <div className="p-8 space-y-6">
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex gap-3">
                    <Sparkles className="w-5 h-5 text-gold-600 shrink-0" />
                    <p className="text-xs text-gold-800 font-medium">Explain why you'd like to be mentored by this person and what your goals are.</p>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-2">My Message</label>
                    <textarea 
                      required
                      rows="5"
                      placeholder="Hi! I'm interested in your mentorship because..."
                      className="w-full bg-parchment-50 border border-parchment-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 font-medium"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <button 
                    disabled={submitting}
                    onClick={handleRequest}
                    className="w-full bg-forest-600 text-white py-5 rounded-2xl font-bold hover:bg-forest-700 transition-all shadow-xl flex items-center justify-center gap-2"
                  >
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />} Send Request
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Mentors;
