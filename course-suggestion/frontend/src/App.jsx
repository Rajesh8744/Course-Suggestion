import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import PrivateRoute from './components/common/PrivateRoute';
import AdminRoute from './components/common/AdminRoute';
import PublicRoute from './components/common/PublicRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProfileSetup from './pages/ProfileSetup';
import { ToastProvider } from './context/ToastContext';
import { CompareProvider } from './context/CompareContext';
import { NotificationProvider } from './context/NotificationContext';
import FloatingChatBubble from './components/FloatingChatBubble';
import ComparisonBar from './components/ComparisonBar';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import AdminCourses from './pages/AdminCourses';
import Quiz from './pages/Quiz';
import Compare from './pages/Compare';
import Bookmarks from './pages/Bookmarks';
import Goals from './pages/Goals';
import Exams from './pages/Exams';
import Forum from './pages/Forum';
import ForumPostDetail from './pages/ForumPostDetail';
import Mentors from './pages/Mentors';
import ShortlistBoard from './pages/ShortlistBoard';
import Suggestions from './pages/Suggestions';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import MyCourses from './pages/MyCourses';

function App() {
  return (
    <ToastProvider>
      <NotificationProvider>
        <CompareProvider>
          <Router>
            <div className="min-h-screen bg-parchment-50">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/courses/:id" element={<CourseDetail />} />

                  <Route element={<PublicRoute />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                  </Route>

                  <Route element={<PrivateRoute />}>
                    <Route path="/profile-setup" element={<ProfileSetup />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/my-courses" element={<MyCourses />} />
                    <Route path="/suggestions" element={<Suggestions />} />
                    <Route path="/quiz" element={<Quiz />} />
                    <Route path="/compare" element={<Compare />} />
                    <Route path="/bookmarks" element={<Bookmarks />} />
                    <Route path="/goals" element={<Goals />} />
                    <Route path="/shortlist" element={<ShortlistBoard />} />
                    <Route path="/exams" element={<Exams />} />
                    <Route path="/forum" element={<Forum />} />
                    <Route path="/forum/:id" element={<ForumPostDetail />} />
                    <Route path="/mentors" element={<Mentors />} />
                  </Route>

                  <Route element={<AdminRoute />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/courses" element={<AdminCourses />} />
                    <Route path="/admin/users" element={<AdminUsers />} />
                  </Route>
                </Routes>
              </main>
              <FloatingChatBubble />
              <ComparisonBar />
            </div>
          </Router>
        </CompareProvider>
      </NotificationProvider>
    </ToastProvider>
  );
};

export default App;
