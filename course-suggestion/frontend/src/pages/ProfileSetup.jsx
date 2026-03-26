import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { Check, ChevronRight, ChevronLeft } from 'lucide-react';

const INTERESTS_LIST = ['Technology', 'Medicine', 'Business', 'Design', 'Finance', 'Psychology', 'Engineering', 'Arts', 'Science', 'Marketing', 'Healthcare', 'Programming'];
const CAREERS_LIST = ['Software Engineer', 'Doctor', 'Entrepreneur', 'Data Scientist', 'Designer', 'CA', 'Manager', 'Psychologist', 'Digital Marketer', 'Researcher'];

const STEPS = ['Academic Profile', 'Interests', 'Career Goals', 'Preferences'];

const ProfileSetup = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    studentType: user?.studentType || 'pre-college',
    stream: '', grade12Percentage: '',
    completedDegree: '', GPA: '',
    interests: [], careerGoals: [],
    preferredMode: 'any', preferredDuration: 'any', location: ''
  });

  useEffect(() => {
    api.get('/students/profile').then(() => navigate('/dashboard')).catch(() => {});
  }, [navigate]);

  const toggleInterest = (i) => setFormData(f => ({
    ...f, interests: f.interests.includes(i) ? f.interests.filter(x => x !== i) : [...f.interests, i]
  }));

  const toggleCareer = (c) => setFormData(f => ({
    ...f, careerGoals: f.careerGoals.includes(c)
      ? f.careerGoals.filter(x => x !== c)
      : f.careerGoals.length < 3 ? [...f.careerGoals, c] : f.careerGoals
  }));

  const submitProfile = async () => {
    setLoading(true); setError('');
    try {
      await api.post('/students/profile', formData);
      navigate('/suggestions');
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving profile');
      setLoading(false);
    }
  };

  const isPreCollege = formData.studentType === 'pre-college';

  return (
    <div className="min-h-[calc(100vh-64px)] bg-parchment-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress header */}
        <div className="mb-10">
          <p className="section-label mb-2">Profile Setup</p>
          <h1 className="font-display text-3xl font-bold text-ink-900 mb-6">
            {STEPS[step - 1]}
          </h1>
          <div className="flex gap-2">
            {STEPS.map((s, i) => (
              <div key={i} className="flex-1 flex flex-col gap-1.5">
                <div className={`h-1.5 transition-all duration-500 ${i < step ? 'bg-forest-500' : i === step - 1 ? 'bg-gold-500' : 'bg-parchment-200'}`} />
                <span className={`font-mono text-[9px] uppercase tracking-wider hidden sm:block ${i < step ? 'text-forest-500' : i === step - 1 ? 'text-gold-500' : 'text-ink-900/30'}`}>
                  {i < step - 1 ? <><Check className="w-3 h-3 inline mr-0.5" />Done</> : s}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-8 shadow-card">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-rust-500 text-rust-500 text-sm font-body">{error}</div>
          )}

          {/* Step 1 – Academic */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              {isPreCollege ? (
                <>
                  <div className="field-group">
                    <label className="field-label">Your Stream</label>
                    <select className="field-select" value={formData.stream} onChange={e => setFormData({ ...formData, stream: e.target.value })}>
                      <option value="">Select stream</option>
                      {['Science', 'Commerce', 'Arts', 'Other'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="field-group">
                    <label className="field-label">12th Percentage / Expected</label>
                    <input type="number" min="0" max="100" className="field-input"
                      placeholder="e.g. 88" value={formData.grade12Percentage}
                      onChange={e => setFormData({ ...formData, grade12Percentage: e.target.value })} />
                  </div>
                </>
              ) : (
                <>
                  <div className="field-group">
                    <label className="field-label">Completed Degree</label>
                    <input type="text" className="field-input" placeholder="e.g. B.Tech Computer Science"
                      value={formData.completedDegree} onChange={e => setFormData({ ...formData, completedDegree: e.target.value })} />
                  </div>
                  <div className="field-group">
                    <label className="field-label">GPA / CGPA</label>
                    <input type="number" step="0.1" min="0" max="10" className="field-input"
                      placeholder="e.g. 7.8" value={formData.GPA}
                      onChange={e => setFormData({ ...formData, GPA: e.target.value })} />
                  </div>
                </>
              )}
            </div>
          )}

          {/* Step 2 – Interests */}
          {step === 2 && (
            <div className="animate-fade-in">
              <p className="font-body text-sm text-ink-900/60 mb-5">Select all the areas you genuinely find interesting.</p>
              <div className="flex flex-wrap gap-3">
                {INTERESTS_LIST.map(interest => {
                  const active = formData.interests.includes(interest);
                  return (
                    <button key={interest} type="button" onClick={() => toggleInterest(interest)}
                      className={`px-4 py-2 font-body text-sm font-medium border-2 transition-all ${active ? 'bg-forest-500 border-forest-500 text-white shadow-editorial-sm' : 'bg-white border-parchment-200 text-ink-900/70 hover:border-forest-300'}`}>
                      {active && <Check className="w-3 h-3 inline mr-1.5" />}{interest}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3 – Career Goals */}
          {step === 3 && (
            <div className="animate-fade-in">
              <p className="font-body text-sm text-ink-900/60 mb-1">Choose up to 3 career paths you're aiming for.</p>
              <p className="font-mono text-xs text-gold-500 mb-5">{formData.careerGoals.length}/3 selected</p>
              <div className="flex flex-wrap gap-3">
                {CAREERS_LIST.map(c => {
                  const active = formData.careerGoals.includes(c);
                  const maxed = formData.careerGoals.length >= 3 && !active;
                  return (
                    <button key={c} type="button" onClick={() => toggleCareer(c)} disabled={maxed}
                      className={`px-4 py-2 font-body text-sm font-medium border-2 transition-all ${active ? 'bg-gold-500 border-gold-500 text-white shadow-editorial-gold' : maxed ? 'border-parchment-200 text-ink-900/30 cursor-not-allowed' : 'bg-white border-parchment-200 text-ink-900/70 hover:border-gold-400'}`}>
                      {active && <Check className="w-3 h-3 inline mr-1.5" />}{c}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4 – Preferences */}
          {step === 4 && (
            <div className="space-y-5 animate-fade-in">
              <div className="field-group">
                <label className="field-label">Preferred Study Mode</label>
                <select className="field-select" value={formData.preferredMode} onChange={e => setFormData({ ...formData, preferredMode: e.target.value })}>
                  <option value="any">Any Mode</option>
                  <option value="online">Online</option>
                  <option value="offline">Offline / On-campus</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div className="field-group">
                <label className="field-label">Preferred Duration</label>
                <select className="field-select" value={formData.preferredDuration} onChange={e => setFormData({ ...formData, preferredDuration: e.target.value })}>
                  <option value="any">Any Duration</option>
                  <option value="short-term">Short-term (under 1 year)</option>
                  <option value="long-term">Long-term (1+ years)</option>
                </select>
              </div>
              <div className="field-group">
                <label className="field-label">Preferred Location (optional)</label>
                <input type="text" className="field-input" placeholder="e.g. Mumbai, Delhi, Remote"
                  value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-10 pt-6 border-t border-parchment-200">
            {step > 1
              ? <button onClick={() => setStep(s => s - 1)} className="btn-ghost flex items-center gap-1"><ChevronLeft className="w-4 h-4" /> Back</button>
              : <div />
            }
            {step < 4
              ? <button onClick={() => setStep(s => s + 1)} className="btn-primary flex items-center gap-1">Next <ChevronRight className="w-4 h-4" /></button>
              : <button onClick={submitProfile} disabled={loading} className="btn-gold disabled:opacity-60">
                {loading ? 'Saving…' : <><Check className="w-4 h-4" /> Complete Setup</>}
                </button>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
