import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, ArrowRight, CheckCircle2, Trophy, Clock } from 'lucide-react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';

const questions = [
  {
    id: 1,
    text: "What excites you most in a project?",
    options: ["Building things", "Helping people", "Analysing data", "Creating art", "Leading teams", "Discovering science"]
  },
  {
    id: 2,
    text: "How do you prefer to spend your weekends?",
    options: ["Solving puzzles", "Reading literature", "Socializing", "Exploring outdoors", "Watching documentaries", "Gaming"]
  },
  {
    id: 3,
    text: "Which subject did you enjoy most in school?",
    options: ["Maths", "Biology", "Economics", "Physics", "Computer Science", "History"]
  },
  {
    id: 4,
    text: "What is your primary career goal?",
    options: ["Wealth", "Impact", "Innovation", "Security", "Creativity", "Leadership"]
  },
  {
    id: 5,
    text: "Which environment do you work best in?",
    options: ["Quiet office", "Collaborative studio", "Home", "Field/Outdoors", "High-stress corporate", "Laboratory"]
  },
  {
    id: 6,
    text: "Short-term or long-term courses?",
    options: ["Short-term (Boost skills)", "Long-term (Full degree)", "Any"]
  },
  {
    id: 7,
    text: "Preferred mode of learning?",
    options: ["Online", "Offline", "Hybrid"]
  },
  {
    id: 8,
    text: "What is your approximate budget for a course?",
    options: ["Under ₹50,000", "₹50k - ₹2 Lakhs", "₹2 Lakhs - ₹10 Lakhs", "Above ₹10 Lakhs", "Free/Scholarship"]
  }
];

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isFinished, setIsFinished] = useState(false);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();

  const handleOptionSelect = (option) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = option;
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get(`/quiz/result?answers=${answers.join(',')}`);
      setResults(data);
      setIsFinished(true);
    } catch (error) {
      addToast('Failed to calculate results. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  if (isFinished && results) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-parchment-200"
          >
            <div className="p-8 md:p-12 text-center bg-forest-700 text-white">
              <div className="w-20 h-20 bg-gold-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Trophy className="w-10 h-10 text-forest-900" />
              </div>
              <h2 className="font-playfair font-bold text-4xl mb-2">Quiz Complete!</h2>
              <p className="text-forest-100 text-lg">Your academic personality has been revealed.</p>
            </div>

            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-gold-700 font-mono text-sm tracking-widest uppercase mb-4">Personality Type</h3>
                  <h4 className="font-playfair font-bold text-5xl text-dark-800 mb-6">{results.personalityType}</h4>
                  <p className="text-ink-600 leading-relaxed text-lg italic border-l-4 border-gold-200 pl-6 mb-8">
                    "{results.summary}"
                  </p>
                  <Link 
                    to="/suggestions" 
                    className="inline-flex items-center gap-2 bg-forest-600 text-white px-8 py-4 rounded-full font-bold hover:bg-forest-700 transition-all shadow-lg hover:shadow-forest-200"
                  >
                    View All Suggested Courses <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
                <div>
                  <h3 className="text-ink-500 font-mono text-sm tracking-widest uppercase mb-6">Top Matches for You</h3>
                  <div className="space-y-4">
                    {results.matchedCourses.map((course, idx) => (
                      <Link 
                        key={course._id} 
                        to={`/courses/${course._id}`}
                        className="flex items-center gap-4 p-4 bg-parchment-50 rounded-2xl border border-parchment-200 hover:border-gold-300 transition-all group"
                      >
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-forest-600 text-xl group-hover:bg-gold-50 transition-colors">
                          {idx + 1}
                        </div>
                        <div>
                          <h5 className="font-bold text-ink-900 group-hover:text-forest-600 transition-colors">{course.title}</h5>
                          <p className="text-xs text-ink-500">{course.institution}</p>
                        </div>
                        <CheckCircle2 className="w-5 h-5 text-gold-500 ml-auto" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-100 text-gold-700 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-widest mb-4">
            <Brain className="w-4 h-4" /> Academic DNA Quiz
          </div>
          <h1 className="font-playfair font-bold text-4xl text-ink-900 mb-4">Discover Your Path</h1>
          <p className="text-ink-500">Answer 8 questions to unlock personalised course recommendations.</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-parchment-200 h-2 rounded-full mb-12 overflow-hidden shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gold-500"
          />
        </div>

        {/* Question Area */}
        <div className="relative h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-parchment-200 min-h-[400px]"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-gold-600 font-mono font-bold">Step {currentStep + 1} of {questions.length}</span>
                <Clock className="w-5 h-5 text-parchment-300" />
              </div>

              <h2 className="font-playfair font-bold text-3xl text-ink-900 mb-10 leading-tight">
                {questions[currentStep].text}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[currentStep].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleOptionSelect(option)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all font-medium ${
                      answers[currentStep] === option
                        ? 'bg-forest-50 border-forest-600 text-forest-900 shadow-md'
                        : 'bg-white border-parchment-100 text-ink-600 hover:border-gold-300 hover:bg-parchment-50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-8 flex justify-between">
            <button
              disabled={currentStep === 0}
              onClick={() => setCurrentStep(prev => prev - 1)}
              className="text-ink-400 hover:text-ink-900 disabled:opacity-30 font-bold transition-colors"
            >
              Back
            </button>
            {currentStep === questions.length - 1 && answers[currentStep] && (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="bg-gold-500 text-white px-10 py-4 rounded-full font-bold hover:bg-gold-600 transition-all shadow-lg flex items-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Reveal My Path'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
