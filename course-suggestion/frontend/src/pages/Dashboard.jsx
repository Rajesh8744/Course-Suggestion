import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { Sparkles, BookOpen, ArrowRight, User2, MapPin, Clock, GraduationCap, Trophy, Target, Calendar, MessageSquare, Zap } from 'lucide-react';
import Roadmap from '../components/Roadmap';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [recentHistory, setRecentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, historyRes] = await Promise.all([
          api.get('/students/profile'),
          api.get('/suggestions/history'),
        ]);
        setProfile(profileRes.data);
        if (historyRes.data.length > 0) {
          setRecentHistory(historyRes.data[0].suggestedCourses.slice(0, 3));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-parchment-50">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-forest-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="font-body text-ink-900/50 text-sm">Loading your dashboard…</p>
      </div>
    </div>
  );

  const isPreCollege = user.studentType === 'pre-college';

  return (
    <div className="min-h-[calc(100vh-64px)] bg-parchment-50">
      {/* Hero bar */}
      <div className="bg-forest-500 text-white border-b-4 border-gold-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-paper opacity-20 pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-gold-500" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gold-500 border-2 border-gold-600 flex items-center justify-center text-white font-display font-bold text-2xl shrink-0">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-mono text-xs text-gold-400 uppercase tracking-widest mb-0.5">Dashboard</p>
                <h1 className="font-display text-2xl font-bold text-white">Welcome back, {user.name}.</h1>
                <p className="font-body text-parchment-200/70 text-sm capitalize">
                  {isPreCollege ? 'Pre-College Student' : 'Post-Graduate'} Profile
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/10 px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
                <Zap className="w-5 h-5 text-gold-400 fill-gold-400" />
                <span className="font-bold">{user.currentStreak || 1} Day Streak</span>
              </div>
              <Link to="/suggestions" className="bg-gold-500 text-ink-900 px-6 py-2 rounded-full font-bold hover:bg-gold-400 transition-all shadow-lg flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> New Matches
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card border-t-4 border-t-forest-500 p-6 flex flex-col h-fit">
              <h2 className="font-display text-lg font-bold text-ink-900 mb-5 flex items-center gap-2">
                <User2 className="w-4 h-4 text-forest-500" /> Academic Profile
              </h2>
              {profile ? (
                <div className="space-y-4">
                  <dl className="space-y-4 text-sm">
                    {isPreCollege ? (
                      <>
                        <div className="flex justify-between items-center border-b border-parchment-100 pb-3">
                          <dt className="text-ink-400 uppercase tracking-widest text-[10px] font-bold">Stream</dt>
                          <dd className="font-bold text-ink-800">{profile.stream || '—'}</dd>
                        </div>
                        <div className="flex justify-between items-center border-b border-parchment-100 pb-3">
                          <dt className="text-ink-400 uppercase tracking-widest text-[10px] font-bold">12th Score</dt>
                          <dd className="font-bold text-ink-800">{profile.grade12Percentage}%</dd>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-between items-center border-b border-parchment-100 pb-3">
                          <dt className="text-ink-400 uppercase tracking-widest text-[10px] font-bold">Degree</dt>
                          <dd className="font-bold text-ink-800">{profile.completedDegree || '—'}</dd>
                        </div>
                        <div className="flex justify-between items-center border-b border-parchment-100 pb-3">
                          <dt className="text-ink-400 uppercase tracking-widest text-[10px] font-bold">GPA</dt>
                          <dd className="font-bold text-ink-800">{profile.GPA || '—'}</dd>
                        </div>
                      </>
                    )}
                  </dl>
                  <div className="pt-2">
                    <p className="text-ink-400 uppercase tracking-widest text-[10px] font-bold mb-3">Interests</p>
                    <div className="flex flex-wrap gap-2">
                      {profile.interests?.map(i => (
                        <span key={i} className="bg-forest-50 text-forest-700 px-3 py-1 rounded-full text-xs font-bold border border-forest-100">
                          {i}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link to="/profile-setup" className="btn-primary w-full text-center">Set Up Profile</Link>
              )}
            </div>

            {/* Quick Actions Card */}
            <div className="bg-white p-6 rounded-3xl border border-parchment-200 shadow-xl">
              <h3 className="font-playfair font-bold text-xl mb-4">Quick Links</h3>
              <div className="grid grid-cols-1 gap-3">
                <Link to="/goals" className="flex items-center gap-3 p-3 rounded-xl bg-parchment-50 hover:bg-gold-50 transition-colors group">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-gold-600 shadow-sm border border-parchment-100 group-hover:border-gold-200">
                    <Target className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-ink-800">Learning Goals</span>
                </Link>
                <Link to="/exams" className="flex items-center gap-3 p-3 rounded-xl bg-parchment-50 hover:bg-forest-50 transition-colors group">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-forest-600 shadow-sm border border-parchment-100 group-hover:border-forest-200">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-ink-800">Exam Calendar</span>
                </Link>
                <Link to="/forum" className="flex items-center gap-3 p-3 rounded-xl bg-parchment-50 hover:bg-parchment-100 transition-colors group">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-ink-600 shadow-sm border border-parchment-100 group-hover:border-ink-200">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-ink-800">Student Forum</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            <Roadmap />

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-playfair font-bold text-2xl text-ink-900">Recent Course Matches</h2>
                <Link to="/suggestions" className="text-forest-600 font-bold text-sm flex items-center gap-1 hover:underline">
                  View Analysis <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              {recentHistory.length > 0 ? (
                <div className="grid md:grid-cols-1 gap-4">
                  {recentHistory.map((match, i) => (
                    <Link 
                      key={i} 
                      to={`/courses/${match.course?._id}`}
                      className="bg-white p-6 rounded-3xl border border-parchment-200 shadow-lg hover:shadow-xl transition-all flex items-center gap-6 group"
                    >
                      <div className="w-14 h-14 bg-parchment-50 rounded-2xl flex items-center justify-center text-forest-600 group-hover:bg-forest-50 transition-colors">
                        <GraduationCap className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-ink-900 group-hover:text-forest-600 transition-colors">
                          {match.course?.title}
                        </h4>
                        <p className="text-sm text-ink-400">{match.course?.institution}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-xl font-bold ${match.matchScore >= 70 ? 'text-forest-600' : 'text-gold-600'}`}>
                          {Math.round(match.matchScore)}%
                        </div>
                        <p className="text-[10px] uppercase font-bold tracking-widest text-ink-300">Match</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-3xl border border-parchment-200 text-center">
                  <Sparkles className="w-12 h-12 text-parchment-200 mx-auto mb-4" />
                  <p className="text-ink-400 italic">No recommendations yet. Start with the Matchmaker.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
