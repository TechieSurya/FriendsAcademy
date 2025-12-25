import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AdminLayout from './layouts/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import UserAccess from './pages/admin/UserAccess';
import StudyMaterial from './pages/admin/StudyMaterial';
import Test from './pages/admin/Test';
import AppBanner from './pages/admin/AppBanner';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Routes (Protected by Layout) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="user-access" element={<UserAccess />} />
          <Route path="study-material" element={<StudyMaterial />} />
          <Route path="tests" element={<Test />} />
          <Route path="app-banner" element={<AppBanner />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
