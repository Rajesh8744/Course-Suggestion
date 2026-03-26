import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MessageSquare, ThumbsUp, Reply, Clock, User, Loader2, Send } from 'lucide-react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ForumPostDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [replyContent, setReplyContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { addToast } = useToast();

  const fetchPost = async () => {
    try {
      const { data } = await api.get(`/forum/${id}`);
      setPost(data);
    } catch (error) {
      console.error('Failed to fetch post:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const handleUpvote = async () => {
    try {
      await api.post(`/forum/${id}/upvote`);
      setPost(prev => ({ ...prev, upvotes: prev.upvotes + 1 }));
      addToast('Upvoted!', 'success');
    } catch (error) {
      addToast('Failed to upvote', 'error');
    }
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await api.post(`/forum/${id}/reply`, { content: replyContent });
      setPost(prev => ({ ...prev, replies: [...prev.replies, data] }));
      setReplyContent('');
      addToast('Reply posted', 'success');
    } catch (error) {
      addToast('Failed to post reply', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-600" /></div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center">Post not found</div>;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-4xl mx-auto">
        <Link to="/forum" className="inline-flex items-center gap-2 text-ink-400 hover:text-forest-600 font-bold text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Discussions
        </Link>

        <div className="bg-white rounded-[2.5rem] border border-parchment-200 shadow-xl overflow-hidden mb-8">
          <div className="p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-forest-50 text-forest-600 rounded-2xl flex items-center justify-center font-bold text-xl border border-forest-100">
                {post.author?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-ink-900">{post.author?.name}</p>
                <div className="flex items-center gap-3 text-[10px] text-ink-400 font-bold uppercase tracking-widest mt-1">
                  <Clock className="w-3 h-3" /> {new Date(post.createdAt).toLocaleDateString()}
                  {post.tags?.map(tag => (
                    <span key={tag} className="text-gold-600">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <h1 className="font-playfair font-bold text-4xl text-ink-900 mb-6 leading-tight">{post.title}</h1>
            <p className="text-ink-700 text-lg leading-relaxed whitespace-pre-wrap mb-10">{post.content}</p>

            <div className="flex items-center gap-6 pt-8 border-t border-parchment-100">
              <button 
                onClick={handleUpvote}
                className="flex items-center gap-2 text-sm font-bold text-ink-400 hover:text-forest-600 transition-all bg-parchment-50 px-4 py-2 rounded-xl"
              >
                <ThumbsUp className="w-5 h-5" /> {post.upvotes}
              </button>
              <div className="flex items-center gap-2 text-sm font-bold text-ink-400 bg-parchment-50 px-4 py-2 rounded-xl">
                <MessageSquare className="w-5 h-5" /> {post.replies?.length || 0} Replies
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 mb-12">
          <h2 className="font-playfair font-bold text-2xl text-ink-900 px-4">Responses</h2>
          {post.replies?.map((reply, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx} 
              className="bg-white p-8 rounded-[2rem] border border-parchment-200 shadow-lg"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-parchment-50 rounded-xl flex items-center justify-center text-ink-400 font-bold text-sm border border-parchment-100">
                  {reply.author?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-bold text-ink-900">{reply.author?.name}</p>
                    <p className="text-[10px] text-ink-400 font-bold uppercase tracking-widest">{new Date(reply.createdAt).toLocaleDateString()}</p>
                  </div>
                  <p className="text-ink-700 leading-relaxed italic">"{reply.content}"</p>
                </div>
              </div>
            </motion.div>
          ))}
          {post.replies?.length === 0 && (
            <div className="text-center py-12 text-ink-300 italic">No replies yet. Be the first to respond.</div>
          )}
        </div>

        <form onSubmit={handleReply} className="sticky bottom-8 bg-white p-6 rounded-3xl border border-parchment-200 shadow-2xl flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-[10px] font-bold text-ink-400 uppercase tracking-widest mb-2 px-2">Join the conversation</label>
            <textarea 
              required
              rows="2"
              placeholder="What are your thoughts on this?"
              className="w-full bg-parchment-50 border border-parchment-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 font-medium text-sm transition-all"
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
            />
          </div>
          <button 
            disabled={submitting}
            className="bg-forest-600 text-white p-5 rounded-2xl font-bold hover:bg-forest-700 shadow-xl transition-all disabled:opacity-50"
          >
            {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForumPostDetail;
