import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { motion } from 'framer-motion';
import { 
  Image, 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  X, 
  Save,
  ArrowLeft,
  Search,
  Filter,
  LogOut,
  Download,
  Heart,
  Eye
} from 'lucide-react';
import { API_URL, authHeader, mockAPI, defaultMockData } from '../config/api';

const AdminWallpapers = () => {
  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingWallpaper, setEditingWallpaper] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const categories = ['Eagles', 'Cranes', 'Kingfishers', 'Owls', 'Waterbirds', 'Peacocks'];

  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'Eagles',
    image: null,
    resolution: '4K',
    tags: '',
    downloads: 0,
    likes: 0
  });

  useEffect(() => {
    fetchWallpapers();
    
    if (searchParams.get('add') === '1') {
      setShowUploadModal(true);
      navigate('/admin/wallpapers', { replace: true });
    }
  }, [searchParams, navigate]);

  const fetchWallpapers = async () => {
    try {
      setLoading(true);
      // Try to fetch from server first
      const res = await fetch(`${API_URL}/wallpapers`);
      if (res.ok) {
        const data = await res.json();
        setWallpapers(data);
      } else {
        throw new Error('Server not available');
      }
    } catch (error) {
      console.log('Server not available, using local storage:', error);
      // Fallback to localStorage
      const localWallpapers = mockAPI.getWallpapers();
      const data = localWallpapers.length > 0 ? localWallpapers : defaultMockData.wallpapers;
      setWallpapers(data);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const maxSize = 10 * 1024 * 1024;
      if (file.size > maxSize) {
        alert('File size must be less than 10MB. Please choose a smaller image.');
        return;
      }
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }
      setUploadForm(prev => ({ ...prev, image: file }));
    }
  };

  const fileToDataURL = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadForm.image) return;

    try {
      setUploading(true);
      const dataUrl = await fileToDataURL(uploadForm.image);

      const wallpaperData = {
        title: uploadForm.title,
        description: uploadForm.description,
        category: uploadForm.category,
        image: dataUrl,
        thumbnail: dataUrl,
        resolution: uploadForm.resolution,
        tags: uploadForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        downloads: parseInt(uploadForm.downloads) || 0,
        likes: parseInt(uploadForm.likes) || 0
      };

      try {
        // Try to save to server first
        const res = await fetch(`${API_URL}/wallpapers`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...authHeader() },
          body: JSON.stringify(wallpaperData)
        });
        
        if (res.ok) {
          const newWallpaper = await res.json();
          setWallpapers(prev => [newWallpaper, ...prev]);
        } else {
          throw new Error('Server save failed');
        }
      } catch (serverError) {
        console.log('Server save failed, saving locally:', serverError);
        // Fallback to localStorage
        const newWallpaper = {
          ...wallpaperData,
          id: Date.now().toString()
        };
        const updatedWallpapers = [newWallpaper, ...wallpapers];
        setWallpapers(updatedWallpapers);
        mockAPI.saveWallpapers(updatedWallpapers);
      }

      setUploadForm({
        title: '',
        description: '',
        category: 'Eagles',
        image: null,
        resolution: '4K',
        tags: '',
        downloads: 0,
        likes: 0
      });
      setShowUploadModal(false);
    } catch (error) {
      console.error('Error uploading wallpaper:', error);
      alert('Error uploading wallpaper. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = async (wallpaperId, updatedData) => {
    try {
      try {
        // Try to update on server first
        const res = await fetch(`${API_URL}/wallpapers/${wallpaperId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...authHeader() },
          body: JSON.stringify(updatedData)
        });
        
        if (res.ok) {
          const updatedWallpaper = await res.json();
          setWallpapers(prev => prev.map(w => w.id === wallpaperId ? updatedWallpaper : w));
        } else {
          throw new Error('Server update failed');
        }
      } catch (serverError) {
        console.log('Server update failed, updating locally:', serverError);
        // Fallback to localStorage
        const updatedWallpapers = wallpapers.map(w => 
          w.id === wallpaperId ? { ...w, ...updatedData } : w
        );
        setWallpapers(updatedWallpapers);
        mockAPI.saveWallpapers(updatedWallpapers);
      }
      
      setEditingWallpaper(null);
    } catch (error) {
      console.error('Error updating wallpaper:', error);
      alert('Error updating wallpaper. Please try again.');
    }
  };

  const handleDelete = async (wallpaperId) => {
    if (window.confirm('Are you sure you want to delete this wallpaper?')) {
      try {
        try {
          // Try to delete from server first
          const res = await fetch(`${API_URL}/wallpapers/${wallpaperId}`, {
            method: 'DELETE',
            headers: { ...authHeader() }
          });
          
          if (res.ok) {
            setWallpapers(prev => prev.filter(w => w.id !== wallpaperId));
          } else {
            throw new Error('Server delete failed');
          }
        } catch (serverError) {
          console.log('Server delete failed, deleting locally:', serverError);
          // Fallback to localStorage
          const updatedWallpapers = wallpapers.filter(w => w.id !== wallpaperId);
          setWallpapers(updatedWallpapers);
          mockAPI.saveWallpapers(updatedWallpapers);
        }
      } catch (error) {
        console.error('Error deleting wallpaper:', error);
        alert('Error deleting wallpaper. Please try again.');
      }
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const filteredWallpapers = wallpapers.filter(wallpaper => {
    const title = (wallpaper.title || '').toLowerCase();
    const desc = (wallpaper.description || '').toLowerCase();
    const matchesSearch = title.includes(searchTerm.toLowerCase()) || desc.includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || wallpaper.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate('/admin/dashboard')}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Image className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Wallpaper Management</h1>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Wallpaper</span>
                </button>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search wallpapers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Wallpapers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredWallpapers.map((wallpaper) => (
              <motion.div
                key={wallpaper.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <div className="relative aspect-square">
                  <img
                    src={wallpaper.image || wallpaper.thumbnail}
                    alt={wallpaper.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 flex space-x-2">
                    <button
                      onClick={() => setEditingWallpaper(wallpaper)}
                      className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors duration-200"
                    >
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(wallpaper.id)}
                      className="p-2 bg-white/90 rounded-lg hover:bg-red-50 transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="bg-primary-600 text-white px-2 py-1 rounded text-xs font-medium">
                      {wallpaper.resolution || '4K'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{wallpaper.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{wallpaper.category}</p>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-3">{wallpaper.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Download className="w-3 h-3" />
                        <span>{wallpaper.downloads || 0}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-3 h-3" />
                        <span>{wallpaper.likes || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredWallpapers.length === 0 && (
            <div className="text-center py-12">
              <Image className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No wallpapers found</h3>
              <p className="text-gray-500">Upload your first wallpaper to get started</p>
            </div>
          )}
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Upload New Wallpaper</h2>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="p-2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleUpload} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Wallpaper Title
                    </label>
                    <input
                      type="text"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={uploadForm.description}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={uploadForm.category}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Resolution
                    </label>
                    <select
                      value={uploadForm.resolution}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, resolution: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="4K">4K</option>
                      <option value="2K">2K</option>
                      <option value="1080p">1080p</option>
                      <option value="720p">720p</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={uploadForm.tags}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                      placeholder="e.g., eagle, flight, wildlife"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Wallpaper File
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        required
                        className="hidden"
                        id="wallpaper-upload"
                      />
                      <label
                        htmlFor="wallpaper-upload"
                        className="cursor-pointer text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Choose a file
                      </label>
                      <p className="text-sm text-gray-500 mt-1">
                        {uploadForm.image ? uploadForm.image.name : 'or drag and drop'}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        Max file size: 10MB • Recommended width: 3840px (4K)
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowUploadModal(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={uploading}
                      className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      {uploading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          <span>Upload Wallpaper</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}

        {/* Edit Modal */}
        {editingWallpaper && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Edit Wallpaper</h2>
                  <button
                    onClick={() => setEditingWallpaper(null)}
                    className="p-2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Wallpaper Title
                    </label>
                    <input
                      type="text"
                      value={editingWallpaper.title}
                      onChange={(e) => setEditingWallpaper(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={editingWallpaper.description}
                      onChange={(e) => setEditingWallpaper(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={editingWallpaper.category}
                      onChange={(e) => setEditingWallpaper(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setEditingWallpaper(null)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleEdit(editingWallpaper.id, editingWallpaper)}
                      className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminWallpapers;












