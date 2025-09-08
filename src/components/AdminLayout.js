import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AdminLogin from '../pages/AdminLogin';
import AdminDashboard from '../pages/AdminDashboard';
import AdminGallery from '../pages/AdminGallery';
import AdminBlog from '../pages/AdminBlog';
import AdminHeroSliders from '../pages/AdminHeroSliders';
import AdminAbout from '../pages/AdminAbout';
import AdminExpeditions from '../pages/AdminExpeditions';
import AdminWallpapers from '../pages/AdminWallpapers';
import AdminHome from '../pages/AdminHome';
import ProtectedRoute from './ProtectedRoute';
import AdminSubscribers from '../pages/AdminSubscribers';

const AdminLayout = () => {
  return (
    <div className="AdminApp min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Helmet>
        <title>Admin Panel - Bird Photography Portfolio</title>
        <meta name="description" content="Admin panel for managing bird photography portfolio." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <main className="flex-grow">
        <Routes>
          <Route index element={<AdminLogin />} />
          <Route path="login" element={<AdminLogin />} />
          <Route path="dashboard" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="gallery" element={
            <ProtectedRoute>
              <AdminGallery />
            </ProtectedRoute>
          } />
          <Route path="blog" element={
            <ProtectedRoute>
              <AdminBlog />
            </ProtectedRoute>
          } />
          <Route path="hero-sliders" element={
            <ProtectedRoute>
              <AdminHeroSliders />
            </ProtectedRoute>
          } />
          <Route path="about" element={
            <ProtectedRoute>
              <AdminAbout />
            </ProtectedRoute>
          } />
          <Route path="expeditions" element={
            <ProtectedRoute>
              <AdminExpeditions />
            </ProtectedRoute>
          } />
          <Route path="wallpapers" element={
            <ProtectedRoute>
              <AdminWallpapers />
            </ProtectedRoute>
          } />
          <Route path="home" element={
            <ProtectedRoute>
              <AdminHome />
            </ProtectedRoute>
          } />
          <Route path="subscribers" element={
            <ProtectedRoute>
              <AdminSubscribers />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
    </div>
  );
};

export default AdminLayout;
