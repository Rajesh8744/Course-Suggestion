import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Compass, LogOut, LayoutDashboard, Database, Sparkles, BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b-2 border-forest-500 sticky top-0 z-50 shadow-[0_2px_0_#B7892A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-forest-500 flex items-center justify-center border-2 border-forest-600 group-hover:bg-forest-600 transition-colors">
              <Compass className="h-5 w-5 text-parchment-100" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold text-forest-500 tracking-tight leading-none">CourseCompass</span>
              <span className="font-mono text-[9px] text-gold-500 uppercase tracking-widest">Academic Navigator</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/courses" className="flex items-center gap-1.5 px-4 py-2 font-body text-sm font-medium text-ink-900/70 hover:text-forest-500 hover:bg-forest-50 transition-all">
              <BookOpen className="w-3.5 h-3.5" /> Directory
            </Link>
            {user && (
              <Link to="/suggestions" className="flex items-center gap-1.5 px-4 py-2 font-body text-sm font-medium text-ink-900/70 hover:text-gold-500 hover:bg-amber-50 transition-all">
                <Sparkles className="w-3.5 h-3.5" /> Suggestions
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin" className="flex items-center gap-1.5 px-4 py-2 font-body text-sm font-medium text-ink-900/70 hover:text-rust-500 hover:bg-red-50 transition-all">
                <Database className="w-3.5 h-3.5" /> Admin
              </Link>
            )}
            {user?.role !== 'admin' && user && (
              <Link to="/dashboard" className="flex items-center gap-1.5 px-4 py-2 font-body text-sm font-medium text-ink-900/70 hover:text-forest-500 hover:bg-forest-50 transition-all">
                <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
              </Link>
            )}
          </div>

          {/* Auth area */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen((o) => !o)}
                  className="flex items-center gap-2 px-3 py-1.5 border-2 border-parchment-200 hover:border-forest-500 transition-colors group"
                >
                  <div className="w-7 h-7 bg-forest-500 flex items-center justify-center text-white font-body font-bold text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-body text-sm font-medium text-ink-900 max-w-[100px] truncate">{user.name}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-1 w-52 bg-white border-2 border-forest-500 shadow-editorial-sm z-50">
                    <div className="px-4 py-3 border-b border-parchment-200">
                      <p className="font-body font-semibold text-ink-900 text-sm truncate">{user.name}</p>
                      <p className="font-mono text-[10px] text-gold-500 uppercase tracking-widest capitalize">{user.role}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 text-sm font-body text-rust-500 hover:bg-red-50 flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
                <Link to="/register" className="btn-primary text-sm">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button className="md:hidden p-2 hover:bg-parchment-100 transition-colors" onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t-2 border-parchment-200 py-3 px-4 flex flex-col gap-1">
          <Link to="/courses" onClick={() => setMobileOpen(false)} className="px-3 py-2 font-body text-sm text-ink-900/80 hover:bg-forest-50 hover:text-forest-500">Directory</Link>
          {user && <Link to="/suggestions" onClick={() => setMobileOpen(false)} className="px-3 py-2 font-body text-sm text-ink-900/80 hover:bg-amber-50 hover:text-gold-500">Suggestions</Link>}
          {user?.role === 'admin'
            ? <Link to="/admin" onClick={() => setMobileOpen(false)} className="px-3 py-2 font-body text-sm text-ink-900/80 hover:bg-red-50 hover:text-rust-500">Admin</Link>
            : user && <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="px-3 py-2 font-body text-sm text-ink-900/80 hover:bg-forest-50 hover:text-forest-500">Dashboard</Link>
          }
          {!user && (
            <div className="flex gap-3 pt-3 border-t border-parchment-200 mt-1">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-ghost text-sm flex-1 justify-center">Sign In</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary text-sm flex-1 justify-center">Get Started</Link>
            </div>
          )}
          {user && (
            <button onClick={handleLogout} className="mt-2 text-left px-3 py-2 font-body text-sm text-rust-500 hover:bg-red-50 flex items-center gap-2">
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
