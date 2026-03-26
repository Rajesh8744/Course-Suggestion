import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { Compass, LogOut, LayoutDashboard, Database, Sparkles, BookOpen, Menu, X, Bell, Brain, Users, Calendar, Heart, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { unreadCount, notifications, markAsRead } = useNotifications();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Directory', path: '/courses', icon: BookOpen },
    { name: 'Quiz', path: '/quiz', icon: Brain, auth: true },
    { name: 'Forum', path: '/forum', icon: MessageSquare, auth: true },
    { name: 'Mentors', path: '/mentors', icon: Users, auth: true },
  ];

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
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              (!link.auth || user) && (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="flex items-center gap-1.5 px-3 py-2 font-body text-sm font-medium text-ink-900/70 hover:text-forest-500 hover:bg-forest-50 transition-all rounded-lg"
                >
                  <link.icon className="w-4 h-4" /> {link.name}
                </Link>
              )
            ))}
            
            {user && (
              <Link to="/suggestions" className="flex items-center gap-1.5 px-3 py-2 font-body text-sm font-medium text-ink-900/70 hover:text-gold-500 hover:bg-amber-50 transition-all rounded-lg">
                <Sparkles className="w-4 h-4" /> Matchmaker
              </Link>
            )}
          </div>

          {/* Auth area */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-4">
                {/* Notifications */}
                <div className="relative">
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 text-ink-500 hover:bg-parchment-100 rounded-full transition-all relative"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  <AnimatePresence>
                    {showNotifications && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)}></div>
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-parchment-200 z-50 overflow-hidden"
                        >
                          <div className="p-4 bg-parchment-50 border-b border-parchment-200 flex justify-between items-center">
                            <h4 className="font-bold text-ink-900">Notifications</h4>
                            {unreadCount > 0 && <span className="text-xs text-forest-600 font-bold">{unreadCount} New</span>}
                          </div>
                          <div className="max-h-96 overflow-y-auto">
                            {notifications.length > 0 ? (
                              notifications.map(n => (
                                <div 
                                  key={n._id} 
                                  onClick={() => { markAsRead(n._id); setShowNotifications(false); }}
                                  className={`p-4 border-b border-parchment-100 cursor-pointer hover:bg-parchment-50 transition-colors ${!n.read ? 'bg-forest-50/30' : ''}`}
                                >
                                  <p className="text-sm text-ink-800">{n.message}</p>
                                  <p className="text-[10px] text-ink-400 mt-1">{new Date(n.createdAt).toLocaleTimeString()}</p>
                                </div>
                              ))
                            ) : (
                              <div className="p-8 text-center text-ink-400 italic text-sm">No notifications yet</div>
                            )}
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 pl-2 pr-1 py-1 border-2 border-parchment-200 hover:border-forest-500 transition-all rounded-full"
                  >
                    <div className="w-7 h-7 bg-forest-500 text-white font-bold rounded-full flex items-center justify-center text-xs">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-ink-900 max-w-[100px] truncate">{user.name}</span>
                    <Menu className="w-4 h-4 text-ink-400" />
                  </button>
                  {dropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)}></div>
                      <div className="absolute right-0 top-full mt-2 w-52 bg-white border-2 border-forest-500 shadow-xl rounded-2xl z-50 py-2 overflow-hidden">
                        <Link to="/dashboard" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-forest-50 text-ink-800 font-medium">
                          <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <Link to="/my-courses" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-forest-50 text-ink-800 font-medium">
                          <Calendar className="w-4 h-4" /> My Courses
                        </Link>
                        <Link to="/bookmarks" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-forest-50 text-ink-800 font-medium">
                          <Heart className="w-4 h-4" /> Bookmarks
                        </Link>
                        <Link to="/shortlist" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-forest-50 text-ink-800 font-medium">
                          <LayoutDashboard className="w-4 h-4" /> My Shortlist
                        </Link>
                        <Link to="/goals" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-forest-50 text-ink-800 font-medium">
                          <Calendar className="w-4 h-4" /> Academic Goals
                        </Link>
                        {user.role === 'admin' && (
                          <Link to="/admin" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-red-50 text-rust-600 font-bold border-t border-parchment-100">
                            <Database className="w-4 h-4" /> Admin Panel
                          </Link>
                        )}
                        <button onClick={handleLogout} className="w-full text-left flex items-center gap-2 px-4 py-3 text-sm hover:bg-red-50 text-rust-500 font-bold border-t border-parchment-100">
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-5 py-2 text-sm font-bold text-ink-600 hover:text-forest-600">Sign In</Link>
                <Link to="/register" className="bg-forest-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-forest-700 shadow-lg shadow-forest-100 transition-all">Get Started</Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2 hover:bg-parchment-100 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-parchment-200 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                (!link.auth || user) && (
                  <Link key={link.name} to={link.path} onClick={() => setMobileOpen(false)} className="px-4 py-3 rounded-xl hover:bg-forest-50 text-ink-800 font-medium flex items-center gap-3">
                    <link.icon className="w-5 h-5 text-forest-500" /> {link.name}
                  </Link>
                )
              ))}
              {user && (
                <Link to="/suggestions" onClick={() => setMobileOpen(false)} className="px-4 py-3 rounded-xl hover:bg-amber-50 text-ink-800 font-medium flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-gold-500" /> Matchmaker
                </Link>
              )}
              {!user ? (
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-parchment-100 mt-2">
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="px-4 py-3 rounded-xl bg-parchment-100 text-center font-bold text-ink-800">Sign In</Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="px-4 py-3 rounded-xl bg-forest-600 text-center font-bold text-white">Join</Link>
                </div>
              ) : (
                <button onClick={handleLogout} className="mt-4 px-4 py-3 rounded-xl bg-red-50 text-rust-600 font-bold flex items-center gap-3">
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
