import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Users, BookOpen, Zap, TrendingUp, GraduationCap, Briefcase, ArrowRight, Upload, FileText, CheckCircle2, AlertCircle, BarChart3, PieChart as PieIcon, Loader2 } from 'lucide-react';
import { Line, Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [signupData, setSignupData] = useState(null);
  const [topCourses, setTopCourses] = useState(null);
  const [categoryData, setCategoryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [csvPreview, setCsvPreview] = useState(null);
  const [importResult, setImportResult] = useState(null);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [statsRes, signupRes, topCoursesRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/analytics/signups?days=30'),
          api.get('/admin/analytics/top-courses'),
          api.get('/admin/analytics/categories')
        ]);
        
        setStats(statsRes.data);
        
        // Process Signup Data
        setSignupData({
          labels: signupRes.data.map(d => d._id),
          datasets: [{
            label: 'New Signups',
            data: signupRes.data.map(d => d.count),
            fill: true,
            borderColor: '#1B4332',
            backgroundColor: 'rgba(27, 67, 50, 0.1)',
            tension: 0.4
          }]
        });

        // Process Category Data
        setCategoryData({
          labels: apiResCache[3].data.map(d => d._id),
          datasets: [{
            data: apiResCache[3].data.map(d => d.count),
            backgroundColor: ['#1B4332', '#B7892A', '#2D6A4F', '#D4A373', '#081C15', '#FFD700', '#A4161A'],
            borderWidth: 0
          }]
        });

      } catch (err) {
        console.error('Failed to fetch admin data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const rows = text.split('\n').filter(r => r.trim());
      const headers = rows[0].split(',').map(h => h.trim());
      
      const data = rows.slice(1).map(row => {
        const values = row.split(',').map(v => v.trim());
        return headers.reduce((obj, header, i) => {
          obj[header] = values[i];
          return obj;
        }, {});
      });
      setCsvPreview(data);
    };
    reader.readAsText(file);
  };

  const processImport = async () => {
    setImporting(true);
    try {
      const formattedCourses = csvPreview.map(c => ({
        ...c,
        fees: Number(c.fees) || 0,
        minGrade12Percentage: Number(c.minGrade12Percentage) || 0,
        skills: c.skills?.split('|').map(s => s.trim()) || [],
        targetStudentType: c.targetStudentType?.split('|').map(s => s.trim()) || [],
        eligibleStreams: c.eligibleStreams?.split('|').map(s => s.trim()) || [],
        interestTags: c.interestTags?.split('|').map(s => s.trim()) || [],
        careerTags: c.careerTags?.split('|').map(s => s.trim()) || []
      }));

      const res = await api.post('/admin/courses/bulk', { courses: formattedCourses });
      setImportResult({ success: true, count: res.data.imported });
      setCsvPreview(null);
    } catch (err) {
      setImportResult({ success: false, message: err.response?.data?.message || 'Import failed' });
    } finally {
      setImporting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-parchment-50">
      <div className="text-center">
        <Loader2 className="w-10 h-10 animate-spin text-forest-600 mx-auto mb-4" />
        <p className="text-ink-500 font-bold uppercase tracking-widest text-xs">Accessing Command Centre...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-parchment-50">
      {/* Hero Header */}
      <div className="bg-dark-900 pt-32 pb-20 relative overflow-hidden text-white border-b-4 border-gold-500">
        <div className="absolute inset-0 bg-paper opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-gold-500 text-dark-900 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-4">
                <Zap className="w-3 h-3 fill-dark-900" /> Administrative Console
              </div>
              <h1 className="font-playfair font-bold text-6xl">Platform Intel</h1>
              <p className="text-parchment-300 mt-2">Real-time oversight of the CourseCompass ecosystem.</p>
            </div>
            <div className="flex gap-4">
               <Link to="/admin/courses" className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-bold border border-white/20 transition-all flex items-center gap-2">
                 <BookOpen className="w-4 h-4" /> Course Assets
               </Link>
               <Link to="/admin/users" className="bg-forest-600 hover:bg-forest-700 px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg">
                 <Users className="w-4 h-4" /> Identity Index
               </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 -mt-10 pb-20 relative z-20">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Scholars', value: stats.totalUsers, icon: Users, color: 'forest' },
            { label: 'Course Directory', value: stats.totalCourses, icon: BookOpen, color: 'gold' },
            { label: 'Matches Secured', value: stats.totalSuggestions, icon: Zap, color: 'rust' },
            { label: 'Saved Assets', value: stats.totalBookmarks, icon: TrendingUp, color: 'indigo' }
          ].map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-parchment-200 shadow-xl group hover:border-gold-300 transition-all">
               <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center bg-parchment-50 border border-parchment-100 group-hover:scale-110 transition-transform`}>
                 <s.icon className="w-6 h-6 text-dark-800" />
               </div>
               <p className="font-mono text-[10px] text-ink-400 uppercase tracking-widest mb-1">{s.label}</p>
               <p className="text-4xl font-bold text-dark-900 tracking-tight">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Charts Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-parchment-200 shadow-xl">
              <div className="flex justify-between items-center mb-10">
                <h3 className="font-playfair font-bold text-2xl flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-forest-600" /> Signup Velocity
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-ink-300">Last 30 Days</span>
              </div>
              <div className="h-[300px]">
                {signupData && <Line 
                  data={signupData} 
                  options={{ 
                    responsive: true, 
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: { y: { beginAtZero: true, grid: { color: '#F1E9DA' } }, x: { grid: { display: false } } }
                  }} 
                />}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-parchment-200 shadow-xl">
              <div className="flex justify-between items-center mb-10">
                <h3 className="font-playfair font-bold text-2xl flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-gold-600" /> Popular Matches
                </h3>
              </div>
              <div className="h-[300px]">
                {topCourses && <Bar 
                  data={topCourses} 
                  options={{ 
                    responsive: true, 
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: { y: { beginAtZero: true, grid: { color: '#F1E9DA' } }, x: { grid: { display: false } } }
                  }} 
                />}
              </div>
            </div>
          </div>

          {/* Import & Tools Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border-2 border-dashed border-parchment-300 shadow-lg text-center">
              <Upload className="w-12 h-12 text-parchment-300 mx-auto mb-4" />
              <h4 className="font-playfair font-bold text-xl mb-2 text-dark-900">Bulk Import Engine</h4>
              <p className="text-xs text-ink-400 mb-6">Import courses via CSV file (Title, Institution, Fees, etc.)</p>
              
              <label className="bg-dark-900 text-white px-8 py-4 rounded-2xl font-bold cursor-pointer hover:bg-forest-700 transition-all inline-block shadow-lg">
                <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
                Select CSV File
              </label>

              {csvPreview && (
                <div className="mt-8 text-left">
                   <div className="p-4 bg-parchment-50 rounded-2xl border border-parchment-200 mb-4">
                     <p className="text-xs font-bold text-ink-900">Found {csvPreview.length} items</p>
                     <p className="text-[10px] text-ink-400 mt-1">Ready for verification and merge.</p>
                   </div>
                   <button 
                     onClick={processImport}
                     disabled={importing}
                     className="w-full bg-forest-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-forest-700"
                   >
                     {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                     Execute Import
                   </button>
                </div>
              )}

              {importResult && (
                <div className={`mt-6 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold ${importResult.success ? 'bg-forest-50 text-forest-700 border border-forest-100' : 'bg-red-50 text-rust-600 border border-rust-100'}`}>
                  {importResult.success ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                  {importResult.success ? `Successfully merged ${importResult.count} courses.` : importResult.message}
                </div>
              )}
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-parchment-200 shadow-xl">
               <h4 className="font-playfair font-bold text-xl mb-6 flex items-center gap-2">
                 <GraduationCap className="w-5 h-5 text-indigo-600" /> Demographics
               </h4>
               <div className="space-y-6">
                 <div>
                   <div className="flex justify-between text-xs font-bold mb-2">
                     <span className="text-ink-400">Pre-College</span>
                     <span className="text-ink-900">{stats.preCollegeCount}</span>
                   </div>
                   <div className="h-2 bg-parchment-100 rounded-full overflow-hidden">
                     <div className="h-full bg-forest-500" style={{ width: `${(stats.preCollegeCount / stats.totalUsers) * 100}%` }} />
                   </div>
                 </div>
                 <div>
                   <div className="flex justify-between text-xs font-bold mb-2">
                     <span className="text-ink-400">Post-Graduate</span>
                     <span className="text-ink-900">{stats.postCollegeCount}</span>
                   </div>
                   <div className="h-2 bg-parchment-100 rounded-full overflow-hidden">
                     <div className="h-full bg-gold-500" style={{ width: `${(stats.postCollegeCount / stats.totalUsers) * 100}%` }} />
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
