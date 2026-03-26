import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Search, Filter, BookOpen, Clock, Wifi, WifiOff, Blend, ArrowRight } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Courses = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: '', 
    category: '', 
    mode: '', 
    durationType: '', 
    targetType: user?.studentType || ''
  });

  useEffect(() => {
    api.get('/courses').then(res => {
      setCourses(res.data);
      setFiltered(res.data);
      // If user is post-college, set the filter initially
      if (user?.studentType) {
        setFilters(f => ({ ...f, targetType: user.studentType }));
      }
    }).catch(console.error).finally(() => setLoading(false));
  }, [user]);

  useEffect(() => {
    let result = courses;
    const { search, category, mode, durationType, targetType } = filters;
    if (search) result = result.filter(c =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.institution.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
    );
    if (category) result = result.filter(c => c.category === category);
    if (mode) result = result.filter(c => c.mode === mode);
    if (durationType) result = result.filter(c => c.durationType === durationType);
    if (targetType) result = result.filter(c => c.targetStudentType.includes(targetType));
    setFiltered(result);
  }, [filters, courses]);

  const categories = [...new Set(courses.map(c => c.category))].sort();

  const setFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  const modeLabel = { online: 'Online', offline: 'Offline', hybrid: 'Hybrid' };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-parchment-50">
      {/* Header */}
      <div className="bg-forest-500 text-white border-b-4 border-gold-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-paper opacity-20 pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-gold-500" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 relative z-10">
          <p className="section-label text-gold-400 mb-2">Full Catalogue</p>
          <h1 className="font-display text-4xl font-bold text-white mb-1">Course Directory</h1>
          <p className="font-body text-parchment-200/70 text-sm">Browse and filter {courses.length} curated programs.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-[260px,1fr] lg:gap-8">
          {/* Sidebar filters */}
          <aside className="mb-8 lg:mb-0">
            <div className="card p-5 sticky top-20">
              <div className="flex items-center gap-2 mb-5 pb-3 border-b border-parchment-200">
                <Filter className="w-4 h-4 text-forest-500" />
                <h2 className="font-body font-semibold text-ink-900">Filter Results</h2>
              </div>
              <div className="space-y-5">
                {/* Search */}
                <div className="field-group">
                  <label className="field-label">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-900/40" />
                    <input type="text" className="field-input pl-9" placeholder="Title, institution…"
                      value={filters.search} onChange={e => setFilter('search', e.target.value)} />
                  </div>
                </div>
                {/* Category */}
                <div className="field-group">
                  <label className="field-label">Category</label>
                  <select className="field-select" value={filters.category} onChange={e => setFilter('category', e.target.value)}>
                    <option value="">All Categories</option>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                {/* Mode */}
                <div className="field-group">
                  <label className="field-label">Mode</label>
                  <select className="field-select" value={filters.mode} onChange={e => setFilter('mode', e.target.value)}>
                    <option value="">All Modes</option>
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                {/* Duration */}
                <div className="field-group">
                  <label className="field-label">Duration</label>
                  <select className="field-select" value={filters.durationType} onChange={e => setFilter('durationType', e.target.value)}>
                    <option value="">Any Duration</option>
                    <option value="short-term">Short-term</option>
                    <option value="long-term">Long-term</option>
                  </select>
                </div>
                {/* Target */}
                <div className="field-group">
                  <label className="field-label">Student Type</label>
                  <select className="field-select" value={filters.targetType} onChange={e => setFilter('targetType', e.target.value)}>
                    <option value="">All Students</option>
                    <option value="pre-college">Pre-College</option>
                    <option value="post-college">Post-Graduate</option>
                  </select>
                </div>
                <button
                  className="btn-ghost w-full justify-center text-sm border border-parchment-200 mt-2"
                  onClick={() => setFilters({ search: '', category: '', mode: '', durationType: '', targetType: '' })}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Results */}
          <main>
            <div className="flex items-center justify-between mb-5">
              <p className="font-body text-sm text-ink-900/50">
                Showing <strong className="text-ink-900">{filtered.length}</strong> of {courses.length} courses
              </p>
            </div>

            {loading ? (
              <div className="text-center py-24">
                <div className="w-10 h-10 border-4 border-forest-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="font-body text-sm text-ink-900/50">Loading catalogue…</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-24 card">
                <BookOpen className="w-12 h-12 text-parchment-300 mx-auto mb-4" />
                <p className="font-display text-xl font-bold text-ink-900 mb-2">No courses found</p>
                <p className="font-body text-sm text-ink-900/50">Try adjusting your filters.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5">
                {filtered.map(course => (
                  <Link key={course._id} to={`/courses/${course._id}`}
                    className="card flex flex-col group hover:-translate-y-1 hover:shadow-editorial-sm transition-all duration-200">
                    <div className="p-5 flex-1">
                      <div className="flex gap-2 flex-wrap mb-3">
                        <span className="badge-green capitalize">{course.category}</span>
                        <span className={`badge ${course.durationType === 'short-term' ? 'badge-gold' : 'badge-rust'} capitalize`}>
                          {course.durationType === 'short-term' ? 'Short-term' : 'Long-term'}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-ink-900 mb-1 group-hover:text-forest-500 transition-colors leading-snug">
                        {course.title}
                      </h3>
                      <p className="font-body text-sm text-ink-900/50 mb-3">{course.institution}</p>
                      <p className="font-body text-sm text-ink-900/70 line-clamp-2 leading-relaxed">{course.description}</p>
                    </div>
                    <div className="px-5 pb-5 flex items-center justify-between border-t border-parchment-100 pt-3">
                      <span className="font-mono text-xs text-ink-900/40 flex items-center gap-1">
                        <Clock className="w-3 h-3" />{course.duration}
                      </span>
                      <span className="font-body text-sm text-forest-500 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        View <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Courses;
