import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, ThumbsUp, Reply, Search, Plus, User, Clock, Loader2, Sparkles, X } from 'lucide-react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Forum = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', tags: '' });
  const [submitting, setSubmitting] = useState(false);
  const [replyTo, setReplyTo] = useState(null); // post id
  const [replyContent, setReplyContent] = useState('');
  const { addToast } = useToast();

  const fetchPosts = async () => {
    try {
      const { data } = await api.get(`/forum?search=${search}`);
      setPosts(data.posts);
    } catch (error) {
      console.error('Failed to fetch forum posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [search]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const tagsArray = newPost.tags.split(',').map(t => t.trim()).filter(t => t);
      await api.post('/forum', { ...newPost, tags: tagsArray });
      addToast('Post published to the community!', 'success');
      setShowCreate(false);
      setNewPost({ title: '', content: '', tags: '' });
      fetchPosts();
    } catch (error) {
      addToast('Failed to publish post', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = async (postId) => {
    try {
      await api.post(`/forum/${postId}/upvote`);
      setPosts(prev => prev.map(p => p._id === postId ? { ...p, upvotes: p.upvotes + 1 } : p));
    } catch (error) {
      addToast('Failed to upvote', 'error');
    }
  };

  const handleReply = async (postId) => {
    if (!replyContent.trim()) return;
    try {
      const { data } = await api.post(`/forum/${postId}/reply`, { content: replyContent });
      setPosts(prev => prev.map(p => p._id === postId ? { ...p, replies: [...p.replies, data] } : p));
      setReplyTo(null);
      setReplyContent('');
      addToast('Reply sent', 'success');
    } catch (error) {
      addToast('Failed to send reply', 'error');
    }
  };

  if (loading && !posts.length) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-4 border border-amber-200">
              <Sparkles className="w-3 h-3" /> Knowledge Exchange
            </div>
            <h1 className="font-playfair font-bold text-5xl text-dark-800">Student Forum</h1>
            <p className="text-ink-500 mt-2">Connect with peers, share experiences, and find academic support.</p>
          </div>
          <button 
            onClick={() => setShowCreate(true)}
            className="bg-forest-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-forest-700 transition-all shadow-lg flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> Start Discussion
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-ink-300 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search discussions by title or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-parchment-200 rounded-3xl pl-16 pr-8 py-5 focus:outline-none focus:ring-2 focus:ring-forest-500 shadow-sm font-medium"
          />
        </div>

        {/* Create Post Modal */}
        <AnimatePresence>
          {showCreate && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                onClick={() => setShowCreate(false)}
                className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-[60]"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-3xl shadow-2xl z-[70] overflow-hidden border border-parchment-200"
              >
                <div className="p-8 border-b border-parchment-100 flex justify-between items-center bg-parchment-50">
                  <h2 className="font-playfair font-bold text-2xl text-ink-900">New Discussion</h2>
                  <button onClick={() => setShowCreate(false)} className="p-2 hover:bg-white rounded-full transition-colors"><X className="w-6 h-6 text-ink-400" /></button>
                </div>
                <form onSubmit={handleCreatePost} className="p-8 space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-2">Discussion Topic</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Tips for JEE Preparation 2024"
                      className="w-full bg-parchment-50 border border-parchment-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 font-bold"
                      value={newPost.title}
                      onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-2">Content</label>
                    <textarea 
                      required
                      rows="6"
                      placeholder="Share your thoughts, questions or experiences..."
                      className="w-full bg-parchment-50 border border-parchment-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 font-medium"
                      value={newPost.content}
                      onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-ink-400 mb-2">Tags (comma separated)</label>
                    <input 
                      type="text" 
                      placeholder="exam-tips, career, study-groups"
                      className="w-full bg-parchment-50 border border-parchment-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 font-medium"
                      value={newPost.tags}
                      onChange={(e) => setNewPost({...newPost, tags: e.target.value})}
                    />
                  </div>
                  <button 
                    disabled={submitting}
                    className="w-full bg-forest-600 text-white py-5 rounded-2xl font-bold hover:bg-forest-700 transition-all shadow-xl flex items-center justify-center gap-2"
                  >
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Publish Discussion"}
                  </button>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Posts List */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post._id} className="bg-white rounded-3xl border border-parchment-200 shadow-xl overflow-hidden group">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-forest-50 rounded-full flex items-center justify-center text-forest-600 border border-forest-100 font-bold">
                      {post.author?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink-800">{post.author?.name || 'Anonymous'}</p>
                      <p className="text-[10px] text-ink-400 font-bold uppercase tracking-widest flex items-center gap-2">
                        <Clock className="w-3 h-3" /> {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-bold uppercase tracking-widest bg-parchment-50 text-ink-400 px-2 py-1 rounded-md border border-parchment-100">#{tag}</span>
                    ))}
                  </div>
                </div>

                <h3 className="font-playfair font-bold text-2xl text-ink-900 mb-4 group-hover:text-forest-600 transition-colors">{post.title}</h3>
                <p className="text-ink-600 leading-relaxed mb-8 whitespace-pre-wrap">{post.content}</p>

                <div className="flex items-center gap-6 pt-6 border-t border-parchment-100">
                  <button 
                    onClick={() => handleUpvote(post._id)}
                    className="flex items-center gap-2 text-sm font-bold text-ink-400 hover:text-forest-600 transition-colors"
                  >
                    <ThumbsUp className="w-5 h-5" /> {post.upvotes}
                  </button>
                  <button 
                    onClick={() => setReplyTo(replyTo === post._id ? null : post._id)}
                    className="flex items-center gap-2 text-sm font-bold text-ink-400 hover:text-gold-600 transition-colors"
                  >
                    <MessageSquare className="w-5 h-5" /> {post.replies?.length || 0}
                  </button>
                </div>

                {/* Replies Section */}
                <AnimatePresence>
                  {replyTo === post._id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-8 pt-8 border-t border-parchment-100 overflow-hidden"
                    >
                      <div className="space-y-6 mb-8">
                        {post.replies?.map((reply, idx) => (
                          <div key={idx} className="flex gap-4">
                            <div className="w-8 h-8 bg-parchment-100 rounded-full flex items-center justify-center text-ink-400 text-[10px] font-bold shrink-0">
                              {reply.author?.name?.charAt(0).toUpperCase() || 'R'}
                            </div>
                            <div className="flex-1 bg-parchment-50 p-4 rounded-2xl rounded-tl-none border border-parchment-200">
                              <p className="text-sm text-ink-800 font-medium">{reply.content}</p>
                              <p className="text-[10px] text-ink-400 font-bold mt-2 uppercase tracking-widest">
                                {reply.author?.name} • {new Date(reply.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <input 
                          type="text" 
                          placeholder="Write a reply..."
                          className="flex-1 bg-parchment-50 border border-parchment-200 rounded-2xl px-6 py-3 focus:outline-none focus:ring-2 focus:ring-forest-500 text-sm"
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                        />
                        <button 
                          onClick={() => handleReply(post._id)}
                          className="bg-forest-600 text-white px-6 rounded-2xl font-bold hover:bg-forest-700 transition-all flex items-center gap-2"
                        >
                          <Reply className="w-4 h-4" /> Reply
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forum;
