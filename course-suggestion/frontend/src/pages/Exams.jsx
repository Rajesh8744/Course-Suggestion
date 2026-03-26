import React, { useState, useEffect } from 'react';
import { Calendar, Bell, Clock, MapPin, Search, Loader2, Sparkles, AlertCircle, Info, ArrowRight } from 'lucide-react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reminders, setReminders] = useState([]);
  const { addToast } = useToast();

  const fetchData = async () => {
    try {
      const [examsRes, remindersRes] = await Promise.all([
        api.get('/exams'),
        api.get('/exams/reminders')
      ]);
      setExams(examsRes.data);
      setReminders(remindersRes.data.map(r => r.examId));
    } catch (error) {
      console.error('Failed to fetch exam data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleReminder = async (examId) => {
    try {
      await api.post('/exams/reminders', { examId });
      if (reminders.includes(examId)) {
        setReminders(prev => prev.filter(id => id !== examId));
        addToast('Reminder removed', 'info');
      } else {
        setReminders([...reminders, examId]);
        addToast('Reminder set! We will notify you via email.', 'success');
      }
    } catch (error) {
      addToast('Failed to set reminder', 'error');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-forest-100 text-forest-700 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-4 border border-forest-200">
              <Calendar className="w-3 h-3" /> Entrance Exam Calendar
            </div>
            <h1 className="font-playfair font-bold text-5xl text-dark-800">Exam Deadlines</h1>
            <p className="text-ink-500 mt-2">Never miss an opportunity. Track dates for top Indian & International exams.</p>
          </div>
          <div className="bg-gold-50 border border-gold-200 p-4 rounded-2xl flex items-start gap-3 max-w-sm">
            <Info className="w-5 h-5 text-gold-600 shrink-0" />
            <p className="text-xs text-gold-800 leading-relaxed font-medium">
              We update these dates regularly. Set a reminder to receive an email notification before the registration deadline.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {exams.map((exam) => {
            const isReminderSet = reminders.includes(exam._id);
            const daysLeft = Math.ceil((new Date(exam.registrationDeadline) - new Date()) / (1000 * 60 * 60 * 24));

            return (
              <div key={exam._id} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-parchment-200 group hover:border-gold-300 transition-all flex h-full">
                {/* Left Accent */}
                <div className={`w-3 ${daysLeft < 30 ? 'bg-red-500' : 'bg-forest-500'}`} />
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="font-playfair font-bold text-2xl text-ink-900 mb-1">{exam.name}</h3>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 bg-gold-50 px-2 py-1 rounded-md">
                        {exam.category}
                      </span>
                    </div>
                    <button 
                      onClick={() => toggleReminder(exam._id)}
                      className={`p-3 rounded-2xl transition-all border ${isReminderSet ? 'bg-forest-600 border-forest-600 text-white shadow-lg' : 'bg-parchment-50 border-parchment-200 text-parchment-400 hover:border-gold-300 hover:text-gold-600'}`}
                      title={isReminderSet ? "Reminder On" : "Set Reminder"}
                    >
                      <Bell className={`w-5 h-5 ${isReminderSet ? 'animate-pulse' : ''}`} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8 mt-auto">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-ink-300">Exam Date</p>
                      <div className="flex items-center gap-2 font-bold text-ink-800">
                        <Calendar className="w-4 h-4 text-forest-500" />
                        {new Date(exam.examDate).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-ink-300">Reg. Deadline</p>
                      <div className={`flex items-center gap-2 font-bold ${daysLeft < 15 ? 'text-red-600' : 'text-ink-800'}`}>
                        <Clock className="w-4 h-4" />
                        {new Date(exam.registrationDeadline).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-parchment-50 rounded-2xl border border-parchment-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-ink-300" />
                      <span className="text-xs font-medium text-ink-600">{exam.officialLink.split('/')[2]}</span>
                    </div>
                    <a 
                      href={exam.officialLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-forest-600 hover:text-forest-700 underline flex items-center gap-1"
                    >
                      Official Site <ArrowRight className="w-3 h-3 -rotate-45" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Exams;
