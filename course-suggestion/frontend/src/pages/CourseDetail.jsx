import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { ArrowLeft, Clock, Wifi, WifiOff, Blend, MapPin, IndianRupee, GraduationCap, Briefcase, ExternalLink, BookOpen, CheckCircle, Star, Send, Loader2, Sparkles, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';
import CheckoutModal from '../components/CheckoutModal';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { addToast } = useToast();

  const fetchCourseData = async () => {
    try {
      const [courseRes, reviewsRes, enrollmentRes] = await Promise.all([
        api.get(`/courses/${id}`),
        api.get(`/courses/${id}/reviews`),
        api.get(`/payments/status/${id}`).catch(() => ({ data: { isEnrolled: false } }))
      ]);
      setCourse(courseRes.data);
      setReviews(reviewsRes.data);
      setIsEnrolled(enrollmentRes.data.isEnrolled);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnrollment = async () => {
    try {
      // 1. Initiate
      const initRes = await api.post('/payments/initiate', { 
        courseId: id, 
        amount: course.fees 
      });
      
      // 2. Verify (Simulated after modal confirm)
      await api.post('/payments/verify', { 
        paymentId: initRes.data._id 
      });
      
      setIsEnrolled(true);
      setIsCheckoutOpen(false);
      addToast('Successfully enrolled in the course!', 'success');
    } catch (error) {
      addToast('Enrollment failed. Please try again.', 'error');
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/courses/${id}/reviews`, newReview);
      addToast('Review published!', 'success');
      setNewReview({ rating: 5, comment: '' });
      setShowReviewForm(false);
      fetchCourseData();
    } catch (error) {
      addToast('Failed to post review', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-parchment-50">
      <div className="w-10 h-10 border-4 border-forest-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!course) return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-parchment-50">
      <BookOpen className="w-12 h-12 text-parchment-300 mb-4" />
      <p className="font-display text-xl font-bold text-ink-900 mb-2">Course Not Found</p>
      <Link to="/courses" className="btn-primary-outline text-sm mt-2">Back to Directory</Link>
    </div>
  );

  const modeMap = { online: 'Online', offline: 'Offline', hybrid: 'Hybrid' };
  const ModeIcon = course.mode === 'online' ? Wifi : course.mode === 'offline' ? WifiOff : Blend;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-parchment-50">
      {/* Hero header */}
      <div className="relative h-[400px] lg:h-[500px] overflow-hidden bg-forest-900">
        {course.imageUrl ? (
          <img 
            src={course.imageUrl} 
            alt={course.institution} 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=2000&auto=format&fit=crop'; // SRCC Fallback
            }}
          />
        ) : (
          <div className="w-full h-full bg-forest-700" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end pb-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <Link to="/courses" className="inline-flex items-center gap-1 font-body text-sm text-parchment-200/70 hover:text-white transition-colors mb-6 backdrop-blur-md bg-black/20 px-3 py-1.5 rounded-full">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Directory
            </Link>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge bg-gold-500 text-ink-900 font-bold border-none capitalize">{course.category}</span>
              <span className="badge bg-white/20 backdrop-blur-md border-white/30 text-white capitalize">{course.durationType}</span>
              <span className="badge bg-white/20 backdrop-blur-md border-white/30 text-white capitalize flex items-center gap-1">
                <ModeIcon className="w-3 h-3" /> {modeMap[course.mode]}
              </span>
            </div>

            <h1 className="font-display text-4xl lg:text-6xl font-black text-white leading-tight mb-3 drop-shadow-2xl">
              {course.title}
            </h1>
            <div className="flex items-center gap-2 text-gold-400 font-body text-lg lg:text-xl">
              <MapPin className="w-5 h-5" />
              <span>{course.institution}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Main */}
          <div className="lg:col-span-2 space-y-10">
            {/* Description */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="card p-8 bg-white"
            >
              <h2 className="font-display text-2xl font-bold text-ink-900 mb-6 flex items-center gap-3">
                <div className="w-1.5 h-8 bg-gold-500 rounded-full" />
                About this Program
              </h2>
              <p className="font-body text-lg text-ink-700 leading-relaxed">{course.description}</p>
            </motion.div>

            {/* Admission Process */}
            {course.admissionProcess && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card p-8 bg-forest-900 text-white border-none shadow-forest-200 shadow-2xl overflow-hidden relative"
              >
                <div className="absolute right-[-20px] top-[-20px] opacity-10">
                  <GraduationCap className="w-40 h-40 text-white" />
                </div>
                <h2 className="font-display text-2xl font-bold mb-6 flex items-center gap-3">
                  Admission Process
                </h2>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-2xl">
                    <Send className="w-6 h-6 text-gold-500" />
                  </div>
                  <p className="font-body text-parchment-100 text-lg leading-relaxed">{course.admissionProcess}</p>
                </div>
              </motion.div>
            )}

            {/* Curriculum */}
            {course.curriculum?.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card p-8 bg-white"
              >
                <h2 className="font-display text-2xl font-bold text-ink-900 mb-8 flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-indigo-500 rounded-full" />
                  Program Curriculum
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.curriculum.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-parchment-50 rounded-2xl border border-parchment-100 group hover:border-indigo-200 transition-all">
                      <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">
                        {idx + 1}
                      </span>
                      <span className="font-body font-medium text-ink-800">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Skills */}
            {course.skills?.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card p-8 bg-white"
              >
                <h2 className="font-display text-2xl font-bold text-ink-900 mb-6 flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-forest-500 rounded-full" />
                  Skills You'll Gain
                </h2>
                <div className="flex flex-wrap gap-3">
                  {course.skills.map(s => (
                    <span key={s} className="bg-forest-50 text-forest-700 px-5 py-2.5 rounded-2xl font-bold text-sm border border-forest-100 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />{s}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Career Prospects */}
            {course.careerProspects?.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="card p-8 bg-gold-50 border-gold-200"
              >
                <h2 className="font-display text-2xl font-bold text-ink-900 mb-6 flex items-center gap-3">
                  <Briefcase className="w-7 h-7 text-gold-600" />
                  Career Prospects
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.careerProspects.map((job, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-gold-100">
                      <div className="w-2 h-2 rounded-full bg-gold-500" />
                      <span className="font-body font-bold text-ink-800">{job}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tags */}
            {(course.interestTags?.length > 0 || course.careerTags?.length > 0) && (
              <div className="card p-6">
                <h2 className="font-display text-lg font-bold text-ink-900 mb-4">Related Tags</h2>
                <div className="space-y-4">
                  {course.interestTags?.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] text-gold-500 uppercase tracking-widest mb-2">Interest Areas</p>
                      <div className="flex flex-wrap gap-2">
                        {course.interestTags.map(t => <span key={t} className="badge-gold">{t}</span>)}
                      </div>
                    </div>
                  )}
                  {course.careerTags?.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] text-gold-500 uppercase tracking-widest mb-2">Career Paths</p>
                      <div className="flex flex-wrap gap-2">
                        {course.careerTags.map(t => <span key={t} className="badge-green">{t}</span>)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Reviews Section */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-display text-lg font-bold text-ink-900 flex items-center gap-2">
                  <Star className="w-5 h-5 text-gold-500 fill-gold-500" /> Student Reviews
                </h2>
                <button 
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="text-xs font-bold text-forest-600 hover:text-forest-700 underline"
                >
                  {showReviewForm ? 'Cancel' : 'Write a Review'}
                </button>
              </div>

              {showReviewForm && (
                <form onSubmit={submitReview} className="mb-8 p-4 bg-parchment-50 rounded-2xl border border-parchment-200">
                   <div className="mb-4">
                     <label className="block text-xs font-bold text-gold-600 uppercase tracking-widest mb-2">Rating</label>
                     <div className="flex gap-2">
                       {[1, 2, 3, 4, 5].map(star => (
                         <button 
                           key={star} 
                           type="button"
                           onClick={() => setNewReview({ ...newReview, rating: star })}
                           className={`p-1 transition-all ${newReview.rating >= star ? 'text-gold-500' : 'text-parchment-300'}`}
                         >
                           <Star className={`w-6 h-6 ${newReview.rating >= star ? 'fill-gold-500' : ''}`} />
                         </button>
                       ))}
                     </div>
                   </div>
                   <div className="mb-4">
                     <label className="block text-xs font-bold text-gold-600 uppercase tracking-widest mb-2">Your Experience</label>
                     <textarea 
                       required
                       className="w-full bg-white border border-parchment-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-forest-500 min-h-[100px]"
                       placeholder="Share your thoughts about this program..."
                       value={newReview.comment}
                       onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                     />
                   </div>
                   <button 
                     type="submit" 
                     disabled={submitting}
                     className="btn-forest w-full flex justify-center items-center gap-2"
                   >
                     {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                     Post Review
                   </button>
                </form>
              )}

              <div className="space-y-6">
                {reviews.length > 0 ? reviews.map((review) => (
                  <div key={review._id} className="border-b border-parchment-100 last:border-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-forest-100 text-forest-600 flex items-center justify-center font-bold text-xs">
                           {review.user?.name?.charAt(0).toUpperCase()}
                         </div>
                         <p className="font-bold text-ink-900 text-sm">{review.user?.name}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className={`w-3 h-3 ${review.rating >= star ? 'text-gold-500 fill-gold-500' : 'text-parchment-200'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-ink-700 text-sm leading-relaxed">{review.comment}</p>
                    <p className="text-[10px] text-ink-300 mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
                  </div>
                )) : (
                  <div className="text-center py-6 text-ink-400 italic text-sm">No reviews yet. Be the first to share your thoughts!</div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="mt-8 lg:mt-0">
            <div className="card border-t-4 border-t-forest-500 p-6 sticky top-20 space-y-5">
              <h3 className="font-display text-lg font-bold text-ink-900 mb-4">Program Details</h3>

              {/* Enrollment & Actions */}
              <div className="flex flex-col gap-3">
                {isEnrolled ? (
                  <div className="bg-forest-50 p-4 rounded-2xl border border-forest-100 text-center mb-3">
                    <p className="text-forest-600 font-display font-bold flex items-center justify-center gap-2">
                      <CheckCircle className="w-5 h-5" /> Already Enrolled
                    </p>
                    <p className="text-[10px] text-forest-500/70 font-mono uppercase tracking-widest mt-1">Full Access Granted</p>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsCheckoutOpen(true)}
                    className="btn-gold w-full justify-center text-lg py-4 shadow-gold"
                  >
                    Buy Now <IndianRupee className="w-4 h-4 ml-1" />
                  </button>
                )}
                
                <button 
                  onClick={async () => {
                    try {
                      await api.post('/shortlist', { 
                        collegeName: course.institution,
                        courseApplying: course.title,
                        category: 'target',
                        status: 'planning'
                      });
                      addToast('Successfully added to shortlist!', 'success');
                    } catch (error) {
                      addToast(error.response?.data?.message || 'Failed to add to shortlist', 'error');
                    }
                  }}
                  className="btn-primary-outline w-full justify-center group"
                >
                  <Sparkles className="w-4 h-4 group-hover:fill-current" /> Add to Shortlist
                </button>
                <button 
                  onClick={async () => {
                    try {
                      await api.post(`/bookmarks/${course._id}`);
                      addToast('Bookmark updated', 'success');
                    } catch (error) {
                      addToast('Failed to toggle bookmark', 'error');
                    }
                  }}
                  className="btn-ghost border border-parchment-200 w-full justify-center"
                >
                  <Heart className="w-4 h-4 text-rust-500" /> Bookmark Course
                </button>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex justify-between items-center border-b border-parchment-100 pb-3">
                  <dt className="font-mono text-[10px] text-gold-500 uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Duration
                  </dt>
                  <dd className="font-body font-semibold text-ink-900">{course.duration}</dd>
                </div>
                <div className="flex justify-between items-center border-b border-parchment-100 pb-3">
                  <dt className="font-mono text-[10px] text-gold-500 uppercase tracking-wider flex items-center gap-1">
                    <ModeIcon className="w-3 h-3" /> Mode
                  </dt>
                  <dd className="font-body font-semibold text-ink-900 capitalize">{modeMap[course.mode]}</dd>
                </div>
                {course.fees > 0 && (
                  <div className="flex justify-between items-center border-b border-parchment-100 pb-3">
                    <dt className="font-mono text-[10px] text-gold-500 uppercase tracking-wider flex items-center gap-1">
                      <IndianRupee className="w-3 h-3" /> Fees
                    </dt>
                    <dd className="font-body font-semibold text-ink-900">₹{Number(course.fees).toLocaleString()}</dd>
                  </div>
                )}
              </dl>

              {/* Eligibility */}
              <div className="pt-2">
                <p className="font-mono text-[10px] text-gold-500 uppercase tracking-widest mb-3">Eligibility</p>
                <div className="space-y-2">
                  {course.targetStudentType?.map(t => (
                    <div key={t} className="flex items-center gap-2 text-sm font-body text-ink-900/70">
                      {t === 'pre-college' ? <GraduationCap className="w-4 h-4 text-forest-500" /> : <Briefcase className="w-4 h-4 text-gold-600" />}
                      <span className="capitalize">{t.replace('-', ' ')}</span>
                    </div>
                  ))}
                  {course.eligibleStreams?.length > 0 && (
                    <p className="font-body text-xs text-ink-900/50 ml-6">Streams: {course.eligibleStreams.join(', ')}</p>
                  )}
                  {course.minGrade12Percentage > 0 && (
                    <p className="font-body text-xs text-ink-900/50 ml-6">Min 12th %: {course.minGrade12Percentage}%</p>
                  )}
                  {course.requiredDegrees?.length > 0 && (
                    <p className="font-body text-xs text-ink-900/50 ml-6">Degrees: {course.requiredDegrees.join(', ')}</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onConfirm={handleEnrollment}
        courseTitle={course.title}
        amount={course.fees}
      />
    </div>
  );
};

export default CourseDetail;
