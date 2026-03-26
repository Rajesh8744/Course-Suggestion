import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Plus, Edit2, Trash2, X, Check } from 'lucide-react';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const initialFormState = {
    title: '', description: '', category: '', targetStudentType: ['pre-college'],
    eligibleStreams: [], minGrade12Percentage: 0, requiredDegrees: [],
    duration: '', durationType: 'long-term', mode: 'offline', fees: 0,
    institution: '', interestTags: [], careerTags: [], skills: [],
    isActive: true, applyLink: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  const fetchCourses = async () => {
    try { const res = await api.get('/courses'); setCourses(res.data); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleOpenNew = () => { setEditingId(null); setFormData(initialFormState); setShowModal(true); };

  const handleOpenEdit = (course) => {
    setEditingId(course._id);
    setFormData({
      ...course,
      interestTags: course.interestTags.join(', '),
      careerTags: course.careerTags.join(', '),
      skills: course.skills.join(', '),
      eligibleStreams: course.eligibleStreams.join(', '),
      requiredDegrees: course.requiredDegrees.join(', '),
      targetStudentType: typeof course.targetStudentType === 'string' ? [course.targetStudentType] : course.targetStudentType
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this course permanently?')) {
      try { await api.delete(`/courses/${id}`); fetchCourses(); } catch (e) { console.error(e); }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const toArr = (v) => typeof v === 'string' ? v.split(',').map(s => s.trim()).filter(Boolean) : v;
    const payload = {
      ...formData,
      interestTags: toArr(formData.interestTags), careerTags: toArr(formData.careerTags),
      skills: toArr(formData.skills), eligibleStreams: toArr(formData.eligibleStreams),
      requiredDegrees: toArr(formData.requiredDegrees),
    };
    try {
      if (editingId) await api.put(`/courses/${editingId}`, payload);
      else await api.post('/courses', payload);
      setShowModal(false); fetchCourses();
    } catch (e) { console.error(e); }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-parchment-50">
      {/* Header */}
      <div className="bg-ink-900 text-white border-b-4 border-gold-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-paper opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-gold-400 uppercase tracking-widest mb-1">Administrator</p>
            <h1 className="font-display text-3xl font-bold text-white">Manage Courses</h1>
          </div>
          <button onClick={handleOpenNew} className="btn-gold shrink-0 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add New Course
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="card overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-parchment-100 border-b-2 border-parchment-200">
                <th className="p-4 font-mono text-[10px] text-gold-500 uppercase tracking-widest">Title</th>
                <th className="p-4 font-mono text-[10px] text-gold-500 uppercase tracking-widest">Category</th>
                <th className="p-4 font-mono text-[10px] text-gold-500 uppercase tracking-widest">Institution</th>
                <th className="p-4 font-mono text-[10px] text-gold-500 uppercase tracking-widest">Type</th>
                <th className="p-4 font-mono text-[10px] text-gold-500 uppercase tracking-widest">Target</th>
                <th className="p-4 font-mono text-[10px] text-gold-500 uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment-100">
              {loading ? (
                <tr><td colSpan="6" className="p-8 text-center font-body text-ink-900/50">Loading courses…</td></tr>
              ) : courses.map(course => (
                <tr key={course._id} className="hover:bg-parchment-50 transition-colors group">
                  <td className="p-4 font-body font-semibold text-ink-900 max-w-xs truncate text-sm" title={course.title}>{course.title}</td>
                  <td className="p-4 font-body text-sm text-ink-900/60">{course.category}</td>
                  <td className="p-4 font-body text-sm text-ink-900/60">{course.institution}</td>
                  <td className="p-4">
                    <span className={`badge capitalize ${course.durationType === 'short-term' ? 'badge-gold' : 'badge-green'}`}>
                      {course.durationType}
                    </span>
                  </td>
                  <td className="p-4 font-body text-sm text-ink-900/60 capitalize">
                    {course.targetStudentType.join(', ').replace(/-/g, ' ')}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-center">
                      <button onClick={() => handleOpenEdit(course)} title="Edit"
                        className="p-2 border border-transparent hover:border-forest-300 hover:bg-forest-50 text-ink-900/40 hover:text-forest-500 transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(course._id)} title="Delete"
                        className="p-2 border border-transparent hover:border-rust-400/30 hover:bg-red-50 text-ink-900/40 hover:text-rust-500 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-ink-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border-2 border-forest-500 shadow-editorial max-w-4xl w-full my-8 overflow-hidden">
            {/* Modal header */}
            <div className="p-6 border-b-2 border-parchment-200 bg-parchment-50 flex justify-between items-center">
              <h2 className="font-display text-xl font-bold text-ink-900">
                {editingId ? 'Edit Course' : 'Create New Course'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-parchment-200 transition-colors">
                <X className="w-5 h-5 text-ink-900/60" />
              </button>
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <form id="courseForm" onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
                {/* Left col */}
                <div className="space-y-4">
                  <p className="font-mono text-xs text-gold-500 uppercase tracking-widest mb-2 border-b border-parchment-200 pb-2">Basic Details</p>
                  <div className="field-group"><label className="field-label">Title</label><input type="text" required className="field-input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} /></div>
                  <div className="field-group"><label className="field-label">Institution</label><input type="text" required className="field-input" value={formData.institution} onChange={e => setFormData({ ...formData, institution: e.target.value })} /></div>
                  <div className="field-group"><label className="field-label">Category</label><input type="text" required className="field-input" placeholder="e.g. Engineering" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} /></div>
                  <div className="field-group"><label className="field-label">Description</label><textarea required rows="4" className="field-input" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="field-group"><label className="field-label">Duration</label><input type="text" className="field-input" placeholder="e.g. 4 Years" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} /></div>
                    <div className="field-group"><label className="field-label">Duration Type</label>
                      <select className="field-select" value={formData.durationType} onChange={e => setFormData({ ...formData, durationType: e.target.value })}>
                        <option value="short-term">Short-term</option><option value="long-term">Long-term</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="field-group"><label className="field-label">Fees (₹)</label><input type="number" className="field-input" value={formData.fees} onChange={e => setFormData({ ...formData, fees: e.target.value })} /></div>
                    <div className="field-group"><label className="field-label">Mode</label>
                      <select className="field-select" value={formData.mode} onChange={e => setFormData({ ...formData, mode: e.target.value })}>
                        <option value="online">Online</option><option value="offline">Offline</option><option value="hybrid">Hybrid</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Right col */}
                <div className="space-y-4">
                  <p className="font-mono text-xs text-gold-500 uppercase tracking-widest mb-2 border-b border-parchment-200 pb-2">Targeting & Tags</p>
                  <div className="field-group">
                    <label className="field-label">Target Audience</label>
                    <div className="flex gap-4 mt-1">
                      <label className="flex items-center gap-2 font-body text-sm cursor-pointer">
                        <input type="checkbox" className="accent-forest-500 w-4 h-4" checked={formData.targetStudentType.includes('pre-college')} onChange={e => {
                          const u = e.target.checked ? [...formData.targetStudentType, 'pre-college'] : formData.targetStudentType.filter(t => t !== 'pre-college');
                          setFormData({ ...formData, targetStudentType: u });
                        }} /> Pre-College
                      </label>
                      <label className="flex items-center gap-2 font-body text-sm cursor-pointer">
                        <input type="checkbox" className="accent-gold-500 w-4 h-4" checked={formData.targetStudentType.includes('post-college')} onChange={e => {
                          const u = e.target.checked ? [...formData.targetStudentType, 'post-college'] : formData.targetStudentType.filter(t => t !== 'post-college');
                          setFormData({ ...formData, targetStudentType: u });
                        }} /> Post-College
                      </label>
                    </div>
                  </div>

                  {formData.targetStudentType.includes('pre-college') && (
                    <div className="bg-forest-50 border-l-4 border-l-forest-500 p-4 space-y-3">
                      <div className="field-group"><label className="field-label text-[9px]">Eligible Streams (comma separated)</label><input type="text" className="field-input text-sm py-2" value={formData.eligibleStreams} onChange={e => setFormData({ ...formData, eligibleStreams: e.target.value })} placeholder="Science, Commerce, Arts" /></div>
                      <div className="field-group"><label className="field-label text-[9px]">Min 12th % Required</label><input type="number" className="field-input text-sm py-2" value={formData.minGrade12Percentage} onChange={e => setFormData({ ...formData, minGrade12Percentage: e.target.value })} /></div>
                    </div>
                  )}

                  {formData.targetStudentType.includes('post-college') && (
                    <div className="bg-amber-50 border-l-4 border-l-gold-500 p-4">
                      <div className="field-group"><label className="field-label text-[9px]">Required Degrees (comma separated)</label><input type="text" className="field-input text-sm py-2" value={formData.requiredDegrees} onChange={e => setFormData({ ...formData, requiredDegrees: e.target.value })} placeholder="B.Tech, B.Com, Any" /></div>
                    </div>
                  )}

                  <div className="field-group"><label className="field-label text-[9px]">Interest Tags (comma separated)</label><input type="text" className="field-input text-sm" value={formData.interestTags} onChange={e => setFormData({ ...formData, interestTags: e.target.value })} placeholder="Technology, Design" /></div>
                  <div className="field-group"><label className="field-label text-[9px]">Career Tags (comma separated)</label><input type="text" className="field-input text-sm" value={formData.careerTags} onChange={e => setFormData({ ...formData, careerTags: e.target.value })} placeholder="Software Engineer, Manager" /></div>
                  <div className="field-group"><label className="field-label text-[9px]">Skills (comma separated)</label><input type="text" className="field-input text-sm" value={formData.skills} onChange={e => setFormData({ ...formData, skills: e.target.value })} placeholder="React, Python, Leadership" /></div>
                </div>
              </form>
            </div>

            <div className="p-6 border-t-2 border-parchment-200 bg-parchment-50 flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="btn-ghost border border-parchment-200">Cancel</button>
              <button type="submit" form="courseForm" className="btn-primary flex items-center gap-2">
                <Check className="w-4 h-4" /> Save Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCourses;
