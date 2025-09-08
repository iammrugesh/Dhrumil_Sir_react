import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Blog from './pages/Blog';
import Expeditions from './pages/Services';
import ExpeditionDetail from './pages/ExpeditionDetail';
import Wallpaper from './pages/Wallpaper';
import Contact from './pages/Contact';
import PhotoDetail from './pages/PhotoDetail';
import BlogDetail from './pages/BlogDetail';
import AdminLayout from './components/AdminLayout';
import UserLayout from './components/UserLayout';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminGallery from './pages/AdminGallery';
import AdminBlog from './pages/AdminBlog';
import AdminHeroSliders from './pages/AdminHeroSliders';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <div className="App min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Helmet>
          <title>Bird Photography Portfolio - Top 10 Gujarat Photographer</title>
          <meta name="description" content="Professional bird photography portfolio by a Top 10 Gujarat photographer. Capturing the beauty of avian life in stunning detail." />
          <meta name="keywords" content="Gujarat bird photographer, wildlife photography, birding workshops, bird photography, Gujarat photographer, avian photography, nature photography" />
          <link rel="canonical" href="https://your-domain.com" />
        </Helmet>
        
        <Routes>
          {/* Admin Routes - No Navbar/Footer */}
          <Route path="/admin/*" element={<AdminLayout />} />
          
          {/* User Routes - With Navbar/Footer */}
          <Route path="/*" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="about" element={<About />} />
            <Route path="blog" element={<Blog />} />
            <Route path="expeditions" element={<Expeditions />} />
            <Route path="expeditions/:id" element={<ExpeditionDetail />} />
            <Route path="wallpaper" element={<Wallpaper />} />
            <Route path="contact" element={<Contact />} />
            <Route path="photo/:id" element={<PhotoDetail />} />
            <Route path="blog/:id" element={<BlogDetail />} />
          </Route>
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;
