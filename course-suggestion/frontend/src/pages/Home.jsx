import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, GraduationCap, Briefcase, Target, BookOpen, Sparkles, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-parchment-50">

      {/* ── Hero ──────────────────────────────────── */}
      <section className="relative bg-forest-500 text-white overflow-hidden">
        {/* Texture overlay */}
        <div className="absolute inset-0 bg-paper opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-ink-grid bg-[size:40px_40px] opacity-30 pointer-events-none" />
        {/* Decorative bars */}
        <div className="absolute top-0 left-0 w-2 h-full bg-gold-500" />
        <div className="absolute top-0 right-0 w-1 h-full bg-forest-600" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-28 lg:py-36 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left column */}
            <div className="animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-8 bg-gold-500" />
                <span className="font-mono text-xs text-gold-400 uppercase tracking-[0.25em]">Academic Routing System</span>
              </div>
              <h1 className="font-display text-5xl lg:text-7xl font-black leading-[0.95] mb-8 tracking-tight">
                Find Your&nbsp;
                <span className="italic text-gold-300 block">True Path.</span>
              </h1>
              <p className="font-body text-parchment-200 text-lg leading-relaxed mb-10 max-w-xl border-l-4 border-gold-500/40 pl-4">
                CourseCompass uses intelligent matching to surface the right undergraduate programs, post-graduate courses, and certifications for <em>your</em> unique academic profile.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/register" className="btn-gold shadow-[4px_4px_0_#8A6420] text-base">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/courses" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-parchment-200/40 text-parchment-200 font-body font-semibold text-base hover:bg-white/10 transition-colors">
                  Browse Directory
                </Link>
              </div>
            </div>

            {/* Right column – stat cards */}
            <div className="grid grid-cols-2 gap-4 animate-fade-up opacity-0 animate-delay-200" style={{ animationFillMode: 'forwards' }}>
              {[
                { num: '500+', label: 'Curated Courses', color: 'bg-gold-500', note: 'Across every discipline' },
                { num: '10K', label: 'Student Profiles', color: 'bg-parchment-200', note: 'Matched and routed' },
                { num: '95%', label: 'Match Accuracy', color: 'bg-forest-300', note: 'Algorithm precision' },
                { num: '2x', label: 'Career Clarity', color: 'bg-rust-400', note: 'Reported by users' },
              ].map((s, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                  <div className={`w-2 h-8 ${s.color} mb-4`} />
                  <div className="font-display text-4xl font-bold text-white mb-1">{s.num}</div>
                  <div className="font-body font-semibold text-parchment-100 text-sm">{s.label}</div>
                  <div className="font-mono text-[10px] text-parchment-200/60 uppercase tracking-wider mt-1">{s.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Who We Serve ─────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-16 gap-6 flex-wrap">
            <div>
              <p className="section-label mb-3">Who We Help</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900 leading-tight border-ornament">
                Your Stage in Life,<br /><em className="text-forest-500 not-italic">Our Guidance</em>
              </h2>
            </div>
            <Link to="/register" className="btn-primary-outline">Create Your Profile</Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="card border-t-4 border-t-forest-500 p-8 flex flex-col group hover:-translate-y-1 hover:shadow-editorial transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-forest-50 border-2 border-forest-500 flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-forest-500" />
                </div>
                <span className="badge-green">Pre-College</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ink-900 mb-3 group-hover:text-forest-500 transition-colors">Just Finished 12th?</h3>
              <p className="prose-editorial text-sm flex-1 mb-6">
                We analyse your stream (Science / Commerce / Arts), your grades, and your interests to suggest the best undergraduate programs — B.Tech, MBBS, B.Com, BFA, and beyond.
              </p>
              <ul className="space-y-2 mb-8">
                {['Stream-based eligibility matching', 'Interest & career alignment', 'Entrance exam guidance'].map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm font-body text-ink-900/70">
                    <CheckCircle className="w-4 h-4 text-forest-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="btn-primary w-full justify-center">Find UG Programs</Link>
            </div>

            {/* Card 2 */}
            <div className="card border-t-4 border-t-gold-500 p-8 flex flex-col group hover:-translate-y-1 shadow-editorial-gold transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-amber-50 border-2 border-gold-500 flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-gold-600" />
                </div>
                <span className="badge-gold">Post-Graduate</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ink-900 mb-3 group-hover:text-gold-600 transition-colors">Completed a Degree?</h3>
              <p className="prose-editorial text-sm flex-1 mb-6">
                Tell us your degree, your current GPA, and where you want to head. We surface PG programs, industry certifications, and intensive bootcamps that match your trajectory.
              </p>
              <ul className="space-y-2 mb-8">
                {["Master's & PG program matching", 'Industry certification routes', 'Bootcamp & short-course suggestions'].map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm font-body text-ink-900/70">
                    <CheckCircle className="w-4 h-4 text-gold-500 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="btn-gold w-full justify-center">Discover Next Steps</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────── */}
      <section className="py-24 bg-parchment-100 border-t-2 border-parchment-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">The Process</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900">
              Three Steps to Clarity
            </h2>
            <div className="w-16 h-1 bg-gold-500 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* connector */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-parchment-300" />
            {[
              { step: '01', icon: Target, title: 'Build Your Profile', text: 'Enter your academic background, subject interests, career aspirations, and learning preferences.' },
              { step: '02', icon: Sparkles, title: 'Engine Analyses', text: 'Our matching engine scores thousands of courses against your unique parameters and constraints.' },
              { step: '03', icon: BookOpen, title: 'Review Matches', text: 'Get ranked, explainable recommendations with match scores, duration, mode, and application links.' },
            ].map((s, i) => (
              <div key={i} className="bg-white border-2 border-parchment-200 p-8 text-center relative group">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-forest-500 border-2 border-forest-600 flex items-center justify-center font-mono text-xs text-white font-bold shadow-editorial-sm">
                  {s.step}
                </div>
                <div className="w-14 h-14 bg-forest-50 border-2 border-parchment-200 flex items-center justify-center mx-auto mt-4 mb-6 group-hover:border-forest-500 group-hover:bg-forest-50 transition-colors">
                  <s.icon className="w-6 h-6 text-forest-500" />
                </div>
                <h3 className="font-display text-xl font-bold text-ink-900 mb-3">{s.title}</h3>
                <p className="font-body text-sm text-ink-900/60 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ───────────────────────────── */}
      <section className="bg-forest-700 text-white py-20 border-t-4 border-gold-500">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-mono text-xs text-gold-400 uppercase tracking-[0.3em] mb-5">Ready to Begin?</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Your next chapter starts <br /><em className="text-gold-300 not-italic">here.</em>
          </h2>
          <p className="font-body text-parchment-200 mb-10 max-w-lg mx-auto leading-relaxed">
            Join thousands of students who have already found direction. It only takes a few minutes to set up your profile.
          </p>
          <Link to="/register" className="btn-gold text-base">
            Create Free Account <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer className="bg-ink-950 text-parchment-200 py-10 border-t border-forest-700">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-gold-500" />
            <span className="font-display font-bold text-parchment-100">CourseCompass</span>
          </div>
          <p className="font-mono text-xs text-parchment-200/40 uppercase tracking-widest">
            © 2025 CourseCompass. Academic Intelligence Platform.
          </p>
          <div className="flex gap-6 font-body text-sm text-parchment-200/60">
            <Link to="/courses" className="hover:text-gold-400 transition-colors">Directory</Link>
            <Link to="/login" className="hover:text-gold-400 transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
