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

import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const FloatingChatBubble = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Compass AI. How can I help you with your academic journey today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const { data } = await api.post('/ai/chat', { 
        messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })) 
      });
      setMessages(prev => [...prev, data]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm having some trouble connecting right now. Please try again in a moment." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-forest-600 text-white rounded-full shadow-2xl flex items-center justify-center z-40 hover:bg-forest-700 transition-colors"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-gold-500"></span>
        </span>
      </motion.button>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-parchment-200 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-forest-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-gold-300" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-lg leading-tight">Compass AI</h3>
                  <p className="text-xs text-forest-200">Personal Counsellor</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 bg-parchment-50 space-y-4 scroll-smooth"
            >
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'user' ? 'bg-forest-100 text-forest-600' : 'bg-gold-100 text-gold-700'
                    }`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-forest-600 text-white rounded-tr-none' 
                        : 'bg-white border border-parchment-200 text-ink-800 rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%]">
                    <div className="w-8 h-8 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-white border border-parchment-200 p-3 rounded-2xl rounded-tl-none">
                      <Loader2 className="w-4 h-4 animate-spin text-gold-600" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form 
              onSubmit={handleSend}
              className="p-4 bg-white border-t border-parchment-200 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Compass AI anything..."
                className="flex-1 bg-parchment-50 border border-parchment-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-forest-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-forest-700 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChatBubble;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, X, ArrowRight, BookOpen } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useNavigate } from 'react-router-dom';

const ComparisonBar = () => {
  const { selectedCourses, toggleCompare, clearCompare } = useCompare();
  const navigate = useNavigate();

  if (selectedCourses.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto bg-ink-900 text-white p-4 rounded-t-3xl shadow-2xl flex flex-wrap items-center justify-between gap-4 pointer-events-auto border-x border-t border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gold-500 rounded-2xl flex items-center justify-center text-ink-900">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-playfair font-bold text-lg leading-tight">Course Comparison</h4>
              <p className="text-xs text-white/50">{selectedCourses.length} of 3 courses selected</p>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-3 overflow-x-auto no-scrollbar">
            {selectedCourses.map(course => (
              <div 
                key={course._id} 
                className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-xl border border-white/5 whitespace-nowrap group hover:bg-white/20 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-gold-400" />
                <span className="text-sm font-medium">{course.title}</span>
                <button 
                  onClick={() => toggleCompare(course)}
                  className="p-1 hover:bg-white/10 rounded-full text-white/40 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={clearCompare}
              className="text-xs text-white/50 hover:text-white transition-colors uppercase tracking-widest font-bold"
            >
              Clear
            </button>
            <button
              onClick={() => navigate('/compare')}
              disabled={selectedCourses.length < 2}
              className="bg-gold-500 text-ink-900 px-6 py-3 rounded-full font-bold hover:bg-gold-400 transition-all shadow-lg flex items-center gap-2 disabled:opacity-50 disabled:grayscale"
            >
              Compare Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComparisonBar;

