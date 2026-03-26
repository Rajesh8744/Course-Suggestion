import React, { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { Sparkles, BookOpen, Clock, Wifi, WifiOff, Blend, ArrowRight, ArrowLeft, Scale, AlertCircle, Percent, Bookmark } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useToast } from '../context/ToastContext';

const modeIcon = (mode) => {
  if (mode === 'online') return <Wifi className="w-3 h-3" />;
  if (mode === 'offline') return <WifiOff className="w-3 h-3" />;
  return <Blend className="w-3 h-3" />;
};

const Suggestions = () => {
  const { user } = useContext(AuthContext);
  const { selectedCourses, toggleCompare } = useCompare();
  const { addToast } = useToast();
  const [suggestions, setSuggestions] = useState([]);
  const [bookmarkedCourses, setBookmarkedCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [generated, setGenerated] = useState(false);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const { data } = await api.get('/bookmarks');
        setBookmarkedCourses(data);
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchBookmarks();
  }, [user]);


  const toggleBookmark = async (course) => {
    try {
      await api.post(`/bookmarks/toggle/${course._id}`);
      setBookmarkedCourses(prev => {
        const exists = prev.find(b => b._id === course._id);
        if (exists) {
          addToast('Course removed from bookmarks', 'info');
          return prev.filter(b => b._id !== course._id);
        } else {
          addToast('Course bookmarked!', 'success');
          return [...prev, course];
        }
      });
    } catch (err) {
      addToast('Failed to update bookmark', 'error');
    }
  };

  const generateSuggestions = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/suggestions/generate');
      setSuggestions(res.data.suggestions || []);
      setGenerated(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate suggestions. Please ensure your profile is set up.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-parchment-50">
      {/* Page header */}
      <div className="bg-white border-b-2 border-parchment-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="section-label mb-1">AI-Powered</p>
              <h1 className="font-display text-3xl font-bold text-ink-900">Course Suggestions</h1>
              <p className="font-body text-sm text-ink-900/50 mt-1">
                Matches personalised to your academic profile, interests, and career goals.
              </p>
            </div>
            <button
              onClick={generateSuggestions}
              disabled={loading}
              className="btn-primary disabled:opacity-60 shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              {loading ? 'Analysing…' : generated ? 'Regenerate Results' : 'Generate My Matches'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {error && (
          <div className="mb-8 flex items-start gap-3 p-4 bg-red-50 border-l-4 border-rust-500">
            <AlertCircle className="w-4 h-4 text-rust-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-body text-sm text-rust-500">{error}</p>
              <Link to="/profile-setup" className="font-body text-sm text-forest-500 hover:underline mt-1 block">
                Set up your profile →
              </Link>
            </div>
          </div>
        )}

        {loading && (
          <div className="text-center py-24">
            <div className="w-12 h-12 border-4 border-forest-500 border-t-transparent rounded-full animate-spin mx-auto mb-5" />
            <p className="font-display text-xl font-bold text-ink-900 mb-2">Analysing your profile…</p>
            <p className="font-body text-sm text-ink-900/50">Matching across the full course catalogue.</p>
          </div>
        )}

        {!loading && !generated && !error && (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-forest-50 border-2 border-forest-200 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-10 h-10 text-forest-400" />
            </div>
            <h2 className="font-display text-2xl font-bold text-ink-900 mb-3">Ready to find your matches?</h2>
            <p className="font-body text-ink-900/50 max-w-sm mx-auto text-sm mb-8">
              Click the button above to run the matching algorithm against your profile.
            </p>
          </div>
        )}

        {!loading && generated && suggestions.length === 0 && (
          <div className="text-center py-24">
            <p className="font-display text-xl font-bold text-ink-900 mb-2">No matches found</p>
            <p className="font-body text-sm text-ink-900/50 mb-4">Try broadening your preferences in your profile.</p>
            <Link to="/profile-setup" className="btn-primary-outline text-sm">Update Profile</Link>
          </div>
        )}

        {!loading && suggestions.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold text-ink-900">
                {suggestions.length} Match{suggestions.length !== 1 ? 'es' : ''} Found
              </h2>
              <span className="badge-green">{user?.studentType?.replace('-', ' ')}</span>
            </div>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {suggestions.map((item, i) => {
                const course = item.course;
                const score = Math.round(item.matchScore);
                const isHigh = score >= 70;
                const isBookmarked = bookmarkedCourses.some(b => b._id === course._id);
                return (
                  <div key={i} className={`card flex flex-col group hover:-translate-y-1 transition-all duration-300 ${isHigh ? 'border-t-4 border-t-forest-500 hover:shadow-editorial' : 'border-t-4 border-t-gold-400 hover:shadow-editorial-gold'}`}>
                    <div className="p-5 flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-gold-700 font-mono text-xs uppercase tracking-widest bg-gold-50 px-3 py-1 rounded-full border border-gold-100">
                          {course.category}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => { e.preventDefault(); toggleCompare(course); }}
                            className={`p-2 rounded-full transition-all border ${selectedCourses.find(c => c._id === course._id) ? 'bg-gold-500 border-gold-500 text-ink-900' : 'bg-white border-parchment-200 text-ink-400 hover:border-gold-300'}`}
                            title="Compare Course"
                          >
                            <Scale className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => { e.preventDefault(); toggleBookmark(course); }}
                            className={`p-2 rounded-full transition-all border ${isBookmarked ? 'bg-forest-500 border-forest-500 text-white' : 'bg-white border-parchment-200 text-ink-400 hover:border-forest-300'}`}
                            title="Bookmark Course"
                          >
                            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>
                      <h3 className="font-display text-lg font-bold text-ink-900 mb-1 group-hover:text-forest-500 transition-colors leading-snug">
                        {course.title}
                      </h3>
                      <p className="font-body text-xs text-ink-900/50 mb-3">{course.institution}</p>
                      <p className="font-body text-sm text-ink-900/70 leading-relaxed line-clamp-3">{course.description}</p>

                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className={`badge ${isHigh ? 'badge-green' : 'badge-gold'} flex items-center gap-1`}>
                          <Percent className="w-3 h-3" />{score}% match
                        </span>
                        <span className="badge badge-rust capitalize">{course.mode}</span>
                        <span className="flex items-center gap-1 font-mono text-[10px] text-ink-900/50">
                          <Clock className="w-3 h-3" />{course.duration}
                        </span>
                        {item.matchReasons?.slice(0, 2).map((r, ri) => (
                          <span key={ri} className="badge badge-green">{r}</span>
                        ))}
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-3 border-t border-parchment-200">
                      <Link to={`/courses/${course._id}`} className="btn-primary-outline w-full justify-center text-sm">
                        View Details <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Suggestions;
