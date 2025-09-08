import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { motion } from 'framer-motion';
import { 
  Camera, 
  FileText, 
  Plus, 
  LogOut, 
  Users, 
  Image,
  Edit,
  Trash2,
  Eye,
  Menu,
  X
} from 'lucide-react';
import { mockAPI, defaultMockData, heroSliderAPI } from '../config/api';

// Using the centralized storage keys from api.js

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    photos: 0,
    blogs: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentPhotos, setRecentPhotos] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState('');
  const [heroSlides, setHeroSlides] = useState([]);
  const [heroLoading, setHeroLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
    loadHeroSlides();
  }, []);

  // Using mockAPI functions instead of direct localStorage access

  const fetchStats = async () => {
    try {
      setLoading(true);
      const photos = mockAPI.getPhotos();
      const blogs = mockAPI.getBlogs();

      const recentPhotosData = photos.slice(-5).reverse();
      const recentBlogsData = blogs.slice(-5).reverse();

      setStats({ photos: photos.length, blogs: blogs.length });
      setRecentPhotos(recentPhotosData);
      setRecentBlogs(recentBlogsData);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    mockAPI.logout();
    navigate('/admin/login');
  };

  const quickActions = [
    {
      title: 'Add New Photo',
      description: 'Upload a new photo to the gallery',
      icon: Plus,
      color: 'bg-blue-500',
      action: 'addPhoto'
    },
    {
      title: 'Add New Blog',
      description: 'Create a new blog post',
      icon: FileText,
      color: 'bg-green-500',
      action: 'addBlog'
    },
    {
      title: 'Manage Gallery',
      description: 'Edit and organize photos',
      icon: Image,
      color: 'bg-purple-500',
      href: '/admin/gallery'
    },
    {
      title: 'Manage Blog',
      description: 'Edit and organize blog posts',
      icon: Edit,
      color: 'bg-orange-500',
      href: '/admin/blog'
    },
    {
      title: 'Manage Hero Sliders',
      description: 'Add, edit, and organize hero slider images',
      icon: Image,
      color: 'bg-indigo-500',
      href: '/admin/hero-sliders'
    },
    {
      title: 'Edit About Page',
      description: 'Update About content, image, and sections',
      icon: Edit,
      color: 'bg-cyan-500',
      href: '/admin/about'
    },
    {
      title: 'Manage Wallpapers',
      description: 'Add, edit, and organize wallpaper downloads',
      icon: Image,
      color: 'bg-pink-500',
      href: '/admin/wallpapers'
    },
    {
      title: 'Manage Expeditions',
      description: 'Create and edit expeditions and services',
      icon: Users,
      color: 'bg-blue-500',
      href: '/admin/expeditions'
    },
    {
      title: 'View Subscribers',
      description: 'See blog newsletter signups',
      icon: Users,
      color: 'bg-slate-600',
      href: '/admin/subscribers'
    },
    {
      title: 'Edit Homepage',
      description: 'Update featured section title and subtitle',
      icon: Edit,
      color: 'bg-green-600',
      href: '/admin/home'
    },
    {
      title: 'Seed Demo Data',
      description: 'Populate local data with example content',
      icon: Plus,
      color: 'bg-teal-500',
      action: 'seedData'
    }
  ];

  const handleSeed = async () => {
    if (seeding) return;
    setSeeding(true);
    setSeedMessage('');
    try {
      // Use default mock data from api.js
      mockAPI.savePhotos(defaultMockData.photos);
      mockAPI.saveBlogs(defaultMockData.blogs);
      mockAPI.saveWallpapers(defaultMockData.wallpapers);
      mockAPI.saveExpeditions(defaultMockData.expeditions);
      mockAPI.saveHeroSliders(defaultMockData.heroSliders);
      mockAPI.saveAboutContent(defaultMockData.aboutContent);
      mockAPI.saveSocialMedia(defaultMockData.socialMedia);
      
      // Save content sections
      Object.keys(defaultMockData.content).forEach(key => {
        mockAPI.saveContent(key, defaultMockData.content[key]);
      });

      setSeedMessage('Seeding complete. Demo content has been added.');
      await fetchStats();
    } catch (e) {
      console.error(e);
      setSeedMessage('Seeding failed.');
    } finally {
      setSeeding(false);
    }
  };

  const loadHeroSlides = async () => {
    try {
      setHeroLoading(true);
      // Try to load from backend API first
      const sliders = await heroSliderAPI.getAll();
      setHeroSlides(sliders);
    } catch (error) {
      console.error('Failed to load hero slides from API, using fallback:', error);
      // Fallback to localStorage
      const heroData = mockAPI.getContent('homeHero');
      const localSliders = mockAPI.getHeroSliders();
      
      if (localSliders.length > 0) {
        setHeroSlides(localSliders);
      } else if (heroData && heroData.image) {
        setHeroSlides([{
          image: heroData.image,
          title: heroData.headingLine1 || '',
          subtitle: heroData.subtitle || ''
        }]);
      } else {
        setHeroSlides([]);
      }
    } finally {
      setHeroLoading(false);
    }
  };

  const addEmptySlide = () => {
    setHeroSlides(prev => ([...prev, { image: '', headingLine1: '', headingEmphasis: '', headingLine2: '', subtitle: '' }]));
  };

  const updateSlide = (idx, field, value) => {
    setHeroSlides(prev => prev.map((s, i) => i === idx ? { ...s, [field]: value } : s));
  };

  const removeSlide = (idx) => {
    setHeroSlides(prev => prev.filter((_, i) => i !== idx));
  };

  const moveSlide = (idx, dir) => {
    setHeroSlides(prev => {
      const arr = [...prev];
      const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= arr.length) return prev;
      [arr[idx], arr[swapIdx]] = [arr[swapIdx], arr[idx]];
      return arr;
    });
  };

  const saveHeroSlides = async () => {
    try {
      const validSlides = heroSlides.filter(s => s.image);
      
      // Try to save to backend API first
      if (validSlides.length > 0) {
        // For now, we'll save to localStorage as fallback
        // In a full implementation, you'd update existing slides or create new ones
        mockAPI.saveHeroSliders(validSlides);
        alert('Hero slides saved to local storage');
      } else {
        alert('Please add at least one slide with an image');
      }
    } catch (error) {
      console.error('Error saving hero slides:', error);
      alert('Failed to save slides');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <>

      <div className="min-h-screen bg-gray-50">
        {/* Responsive Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-14 sm:h-16">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-900">Admin Dashboard</h1>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="sm:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  aria-label="Toggle mobile menu"
                >
                  {mobileMenuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </button>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm sm:text-base"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </div>
            
            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="sm:hidden border-t border-gray-200 py-4"
              >
                <div className="space-y-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={action.title}
                      onClick={() => {
                        if (action.action === 'addPhoto') {
                          navigate('/admin/gallery?add=1');
                        } else if (action.action === 'addBlog') {
                          navigate('/admin/blog?add=1');
                        } else if (action.action === 'seedData') {
                          handleSeed();
                        } else if (action.href) {
                          navigate(action.href);
                        }
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200"
                    >
                      <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center`}>
                        <action.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{action.title}</p>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </button>
                  ))}
                  
                  {/* Mobile Logout Button */}
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center space-x-3 p-3 text-left hover:bg-red-50 rounded-lg transition-colors duration-200 border-t border-gray-200 pt-4 mt-4"
                  >
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                      <LogOut className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-red-900">Logout</p>
                      <p className="text-sm text-red-600">Sign out of admin panel</p>
                    </div>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm p-3 sm:p-4 lg:p-6"
            >
              <div className="flex items-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Camera className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-600" />
                </div>
                <div className="ml-2 sm:ml-3 lg:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Total Photos</p>
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{stats.photos}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Blogs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.blogs}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Eye className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-2xl font-bold text-gray-900">2.4K</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items center justify-center">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-gray-900">156</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-6 sm:mb-8"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {quickActions.map((action, index) => (
                <motion.button
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  onClick={() => {
                    if (action.action === 'addPhoto') {
                      navigate('/admin/gallery?add=1');
                    } else if (action.action === 'addBlog') {
                      navigate('/admin/blog?add=1');
                    } else if (action.action === 'seedData') {
                      handleSeed();
                    } else if (action.href) {
                      navigate(action.href);
                    }
                  }}
                  className="bg-white rounded-xl shadow-sm p-4 sm:p-5 lg:p-6 text-left hover:shadow-md transition-shadow duration-200 group"
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 ${action.color} rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <action.icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">{action.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">{action.description}</p>
                </motion.button>
              ))}
            </div>
            {seedMessage && (
              <p className="text-sm text-gray-600 mt-3">{seedMessage}</p>
            )}
          </motion.div>

          {/* Recent Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {/* Hero Slides Editor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Homepage Hero Slides</h3>
                <div className="flex items-center space-x-2">
                  <button onClick={addEmptySlide} className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">Add Slide</button>
                  <button onClick={saveHeroSlides} className="px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Save</button>
                </div>
              </div>
              {heroLoading ? (
                <p className="text-gray-500">Loading slides...</p>
              ) : heroSlides.length === 0 ? (
                <p className="text-gray-500">No slides configured. Add one to begin.</p>
              ) : (
                <div className="space-y-4">
                  {heroSlides.map((s, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm text-gray-500">Slide #{idx + 1}</span>
                        <div className="space-x-2">
                          <button onClick={() => moveSlide(idx, 'up')} className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200">Up</button>
                          <button onClick={() => moveSlide(idx, 'down')} className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200">Down</button>
                          <button onClick={() => removeSlide(idx)} className="px-2 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100">Remove</button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input value={s.image} onChange={(e) => updateSlide(idx, 'image', e.target.value)} placeholder="Image URL" className="px-3 py-2 border rounded" />
                        <input value={s.headingLine1} onChange={(e) => updateSlide(idx, 'headingLine1', e.target.value)} placeholder="Heading Line 1" className="px-3 py-2 border rounded" />
                        <input value={s.headingEmphasis} onChange={(e) => updateSlide(idx, 'headingEmphasis', e.target.value)} placeholder="Heading Emphasis" className="px-3 py-2 border rounded" />
                        <input value={s.headingLine2} onChange={(e) => updateSlide(idx, 'headingLine2', e.target.value)} placeholder="Heading Line 2" className="px-3 py-2 border rounded" />
                        <input value={s.subtitle} onChange={(e) => updateSlide(idx, 'subtitle', e.target.value)} placeholder="Subtitle" className="px-3 py-2 border rounded md:col-span-2" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
            {/* Recent Photos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Photos</h3>
                <button
                  onClick={() => navigate('/admin/gallery')}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View All
                </button>
              </div>
              
              {recentPhotos.length > 0 ? (
                <div className="space-y-4">
                  {recentPhotos.map((photo) => (
                    <div key={photo.id || photo.title} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <img
                        src={photo.image || photo.thumbnail}
                        alt={photo.title}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{photo.title}</p>
                        <p className="text-xs text-gray-500">{photo.category}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No photos uploaded yet</p>
              )}
            </motion.div>

            {/* Recent Blogs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Blogs</h3>
                <button
                  onClick={() => navigate('/admin/blog')}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View All
                </button>
              </div>
              
              {recentBlogs.length > 0 ? (
                <div className="space-y-4">
                  {recentBlogs.map((blog) => (
                    <div key={blog.id || blog.title} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <img
                        src={blog.thumbnail}
                        alt={blog.title}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{blog.title}</p>
                        <p className="text-xs text-gray-500">{blog.category}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No blog posts created yet</p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
