import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { GraduationCap, Briefcase, ArrowRight, AlertCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', studentType: 'pre-college' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleTypeSelect = (type) => setFormData({ ...formData, studentType: type });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(formData);
      navigate('/profile-setup');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex bg-parchment-50">
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col w-[40%] bg-ink-900 text-white relative overflow-hidden p-12">
        <div className="absolute right-0 top-0 bottom-0 w-2 bg-gold-500" />
        <div className="absolute inset-0 bg-paper opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-ink-grid bg-[size:30px_30px] opacity-20 pointer-events-none" />

        <div className="relative z-10">
          <p className="font-mono text-xs text-gold-400 uppercase tracking-widest mb-12">Create Your Account</p>
          <h2 className="font-display text-5xl font-black italic text-parchment-100 leading-tight mb-6">
            Begin your journey.
          </h2>
          <p className="font-body text-parchment-200/70 leading-relaxed text-sm">
            Set up your academic profile in minutes and get personalised recommendations instantly.
          </p>

          <div className="mt-16 space-y-4">
            {['Profile setup in under 5 minutes', 'Personalized matching algorithm', 'Pre-college & post-graduate routes'].map(f => (
              <div key={f} className="flex items-center gap-3 font-body text-sm text-parchment-200/60">
                <div className="w-1.5 h-1.5 bg-gold-500 shrink-0" /> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center py-12 px-6 lg:px-14">
        <div className="w-full max-w-md animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
          <div className="mb-8">
            <p className="section-label mb-2">Get Started</p>
            <h1 className="font-display text-3xl font-bold text-ink-900">Create your free account</h1>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 p-4 bg-red-50 border-l-4 border-rust-500 text-rust-500">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="font-body text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="field-group">
              <label htmlFor="name" className="field-label">Full Name</label>
              <input id="name" name="name" type="text" required autoComplete="name"
                className="field-input" placeholder="Jane Smith"
                value={formData.name} onChange={handleChange} />
            </div>
            <div className="field-group">
              <label htmlFor="email" className="field-label">Email Address</label>
              <input id="email" name="email" type="email" required autoComplete="email"
                className="field-input" placeholder="jane@example.com"
                value={formData.email} onChange={handleChange} />
            </div>
            <div className="field-group">
              <label htmlFor="password" className="field-label">Password</label>
              <input id="password" name="password" type="password" required minLength={6}
                className="field-input" placeholder="Min. 6 characters"
                value={formData.password} onChange={handleChange} />
            </div>

            {/* Student type selector */}
            <div className="pt-2">
              <p className="field-label mb-3">I am a…</p>
              <div className="grid grid-cols-2 gap-4">
                <button type="button" onClick={() => handleTypeSelect('pre-college')}
                  className={`flex flex-col items-center gap-3 p-5 border-2 transition-all ${
                    formData.studentType === 'pre-college'
                      ? 'border-forest-500 bg-forest-50 shadow-editorial-sm'
                      : 'border-parchment-200 hover:border-parchment-300 bg-white'
                  }`}>
                  <GraduationCap className={`w-8 h-8 ${formData.studentType === 'pre-college' ? 'text-forest-500' : 'text-ink-900/30'}`} />
                  <span className="font-body font-semibold text-sm text-center text-ink-900">12th Grade Student</span>
                  <span className="font-mono text-[9px] text-ink-900/40 uppercase tracking-wider text-center">Pre-College</span>
                </button>
                <button type="button" onClick={() => handleTypeSelect('post-college')}
                  className={`flex flex-col items-center gap-3 p-5 border-2 transition-all ${
                    formData.studentType === 'post-college'
                      ? 'border-gold-500 bg-amber-50 shadow-editorial-gold'
                      : 'border-parchment-200 hover:border-parchment-300 bg-white'
                  }`}>
                  <Briefcase className={`w-8 h-8 ${formData.studentType === 'post-college' ? 'text-gold-600' : 'text-ink-900/30'}`} />
                  <span className="font-body font-semibold text-sm text-center text-ink-900">College Graduate</span>
                  <span className="font-mono text-[9px] text-ink-900/40 uppercase tracking-wider text-center">Post-Graduate</span>
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center text-base mt-2 disabled:opacity-60">
              {loading ? 'Creating account…' : <>Create Account <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="mt-8 text-center font-body text-sm text-ink-900/60">
            Already have an account?{' '}
            <Link to="/login" className="text-forest-500 font-semibold hover:underline underline-offset-2">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
