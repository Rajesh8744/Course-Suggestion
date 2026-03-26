import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Compass, ArrowRight, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const userData = await login(email, password);
      if (userData.role === 'admin') navigate('/admin');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex bg-parchment-50">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-[45%] bg-forest-500 text-white relative overflow-hidden p-12">
        <div className="absolute inset-0 bg-paper opacity-30 pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-gold-500" />

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-8 h-8 bg-gold-500 flex items-center justify-center">
              <Compass className="w-5 h-5 text-forest-700" />
            </div>
            <span className="font-display text-lg font-bold text-parchment-100">CourseCompass</span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <h2 className="font-display text-4xl font-bold italic text-gold-300 mb-6 leading-tight">
              Welcome back.
            </h2>
            <p className="font-body text-parchment-200 leading-relaxed mb-10 text-base max-w-sm">
              Sign in to access your personalised course recommendations and continue building your academic future.
            </p>
            <div className="border border-parchment-200/20 p-4 bg-white/5">
              <p className="font-mono text-[10px] text-gold-400 uppercase tracking-widest mb-2">Demo Credentials</p>
              <p className="font-mono text-sm text-parchment-200">admin@coursesuggest.com</p>
              <p className="font-mono text-sm text-parchment-200">admin123</p>
            </div>
          </div>

          <div className="font-mono text-[10px] text-parchment-200/40 uppercase tracking-widest">
            © 2025 CourseCompass
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center py-16 px-6 lg:px-16">
        <div className="w-full max-w-md animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <Compass className="w-6 h-6 text-forest-500" />
            <span className="font-display text-xl font-bold text-ink-900">CourseCompass</span>
          </div>

          <div className="mb-8">
            <p className="section-label mb-2">Welcome back</p>
            <h1 className="font-display text-3xl font-bold text-ink-900">Sign in to your account</h1>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 p-4 bg-red-50 border-l-4 border-rust-500 text-rust-500">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="font-body text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="field-group">
              <label htmlFor="email" className="field-label">Email Address</label>
              <input
                id="email" type="email" required autoComplete="email"
                className="field-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="password" className="field-label">Password</label>
              <input
                id="password" type="password" required autoComplete="current-password"
                className="field-input"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="btn-primary w-full justify-center text-base disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Signing in…' : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="mt-8 text-center font-body text-sm text-ink-900/60">
            Don't have an account?{' '}
            <Link to="/register" className="text-forest-500 font-semibold hover:underline underline-offset-2">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
