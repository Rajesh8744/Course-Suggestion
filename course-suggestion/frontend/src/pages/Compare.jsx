import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Check, X, ArrowLeft, BookOpen, Clock, Wifi, IndianRupee } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { Link, useNavigate } from 'react-router-dom';

const Compare = () => {
  const { selectedCourses, clearCompare } = useCompare();
  const navigate = useNavigate();

  if (selectedCourses.length < 2) {
    return (
      <div className="min-h-screen pt-32 pb-12 px-4 bg-parchment-50 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-parchment-200 rounded-full flex items-center justify-center mb-8">
          <Scale className="w-12 h-12 text-ink-300" />
        </div>
        <h2 className="font-playfair font-bold text-4xl text-ink-900 mb-4">Comparison Required</h2>
        <p className="text-ink-500 max-w-md mx-auto mb-8">
          Please select at least two courses from the course catalog to see a side-by-side comparison.
        </p>
        <Link 
          to="/courses" 
          className="bg-forest-600 text-white px-8 py-4 rounded-full font-bold hover:bg-forest-700 transition-all shadow-lg"
        >
          Browse Courses
        </Link>
      </div>
    );
  }

  const features = [
    { label: 'Institution', key: 'institution' },
    { label: 'Category', key: 'category' },
    { label: 'Mode', key: 'mode', icon: <Wifi className="w-4 h-4" /> },
    { label: 'Duration', key: 'duration', icon: <Clock className="w-4 h-4" /> },
    { label: 'Fees', key: 'fees', isPrice: true, icon: <IndianRupee className="w-4 h-4" /> },
    { label: 'Eligible Streams', key: 'eligibleStreams', isList: true },
    { label: 'Skills Covered', key: 'skills', isList: true }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-parchment-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-ink-500 hover:text-forest-600 transition-colors mb-4 font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> Go Back
            </button>
            <h1 className="font-playfair font-bold text-5xl text-dark-800">Course Comparison</h1>
          </div>
          <button 
            onClick={clearCompare}
            className="text-red-600 hover:text-red-700 font-bold transition-colors"
          >
            Clear Selection
          </button>
        </div>

        <div className="overflow-x-auto rounded-3xl shadow-2xl bg-white border border-parchment-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="p-8 border-b border-parchment-100 bg-parchment-50/50 w-64">
                  <div className="text-gold-700 font-mono text-xs uppercase tracking-widest">Comparison Tool</div>
                </th>
                {selectedCourses.map(course => (
                  <th key={course._id} className="p-8 border-b border-parchment-100 min-w-[300px]">
                    <div className="bg-forest-50 p-6 rounded-2xl border border-forest-100 mb-4 h-40 flex flex-col justify-between">
                      <h3 className="font-playfair font-bold text-xl text-forest-900 leading-tight">
                        {course.title}
                      </h3>
                      <Link 
                        to={`/courses/${course._id}`}
                        className="text-xs text-forest-600 font-bold flex items-center gap-1 hover:underline"
                      >
                        View Full Details <ArrowLeft className="w-3 h-3 rotate-180" />
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((feature, idx) => (
                <tr key={feature.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-parchment-50/30'}>
                  <td className="p-8 border-b border-parchment-100 font-bold text-ink-900 flex items-center gap-3">
                    {feature.icon && <span className="text-gold-500">{feature.icon}</span>}
                    {feature.label}
                  </td>
                  {selectedCourses.map(course => (
                    <td key={course._id} className="p-8 border-b border-parchment-100">
                      {feature.isPrice ? (
                        <span className="text-lg font-bold text-ink-900">
                          ₹{course[feature.key]?.toLocaleString() || 'N/A'}
                        </span>
                      ) : feature.isList ? (
                        <div className="flex flex-wrap gap-2">
                          {course[feature.key]?.map(item => (
                            <span key={item} className="bg-white border border-parchment-200 px-3 py-1 rounded-full text-xs text-ink-600">
                              {item}
                            </span>
                          )) || 'None'}
                        </div>
                      ) : (
                        <span className="text-ink-700 capitalize">
                          {course[feature.key] || 'Not specified'}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-8 border-b border-parchment-100 font-bold text-ink-900">Decision Support</td>
                {selectedCourses.map(course => (
                  <td key={course._id} className="p-8 border-b border-parchment-100">
                    <button className="w-full bg-forest-600 text-white py-4 rounded-xl font-bold hover:bg-forest-700 transition-all">
                      Choose This Course
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Compare;
