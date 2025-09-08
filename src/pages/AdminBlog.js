import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { motion } from 'framer-motion';
import { 
  FileText, 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  X, 
  Save,
  ArrowLeft,
  Search,
  Filter,
  Calendar,
  User,
  LogOut
} from 'lucide-react';
import { API_URL, authHeader, mockAPI } from '../config/api';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
const fileToDataURL = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

const AdminBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const categories = ['Bird Photography', 'Wildlife', 'Conservation', 'Travel', 'Tips & Techniques'];

  const [uploadForm, setUploadForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: 'Bird Photography',
    thumbnail: null,
    author: '',
    tags: ''
  });
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    fetchBlogs();
    
    // Auto-open add modal if URL contains add=1
    if (searchParams.get('add') === '1') {
      setShowUploadModal(true);
      // Clean up the URL
      navigate('/admin/blog', { replace: true });
    }
  }, [searchParams, navigate]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/blogs`);
      if (!res.ok) throw new Error('failed');
      const json = await res.json();
      const apiBlogs = (json.data || []).map(b => ({
        ...b,
        id: b._id || b.id,
        thumbnail: (b.thumbnail && b.thumbnail.startsWith('/uploads')) ? `${API_URL}${b.thumbnail}` : b.thumbnail,
        createdAt: b.createdAt || new Date().toISOString(),
      }));
      setBlogs(apiBlogs);
    } catch (error) {
      const local = mockAPI.getBlogs();
      setBlogs(local);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadForm(prev => ({ ...prev, thumbnail: file }));
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadForm.thumbnail) return;

    try {
      setUploading(true);
      // Build multipart form data for server (with thumbnail upload)
      const formData = new FormData();
      formData.append('title', uploadForm.title);
      formData.append('content', uploadForm.content);
      formData.append('excerpt', uploadForm.excerpt);
      formData.append('category', uploadForm.category);
      if (uploadForm.author) formData.append('author', uploadForm.author);
      if (uploadForm.tags) formData.append('tags', uploadForm.tags);
      formData.append('thumbnail', uploadForm.thumbnail);

      let saved = false;
      try {
        const tokenHeader = authHeader();
        const res = await fetch(`${API_URL}/api/blogs`, {
          method: 'POST',
          headers: { ...(tokenHeader || {}) },
          body: formData
        });
        const json = await res.json();
        if (res.ok && json.success) {
          saved = true;
        }
      } catch {}

      if (!saved) {
        // Fallback to localStorage only if server failed
        const dataUrl = await fileToDataURL(uploadForm.thumbnail);
        const existingBlogs = mockAPI.getBlogs();
        const newBlog = {
          id: Date.now().toString(),
          title: uploadForm.title,
          content: uploadForm.content,
          excerpt: uploadForm.excerpt,
          category: uploadForm.category,
          thumbnail: dataUrl,
          author: uploadForm.author,
          tags: uploadForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          publishedAt: new Date().toISOString()
        };
        const updatedBlogs = [...existingBlogs, newBlog];
        mockAPI.saveBlogs(updatedBlogs);
      }
      
      // Reset form and close modal
      setUploadForm({
        title: '',
        content: '',
        excerpt: '',
        category: 'Bird Photography',
        thumbnail: null,
        author: '',
        tags: ''
      });
      setShowUploadModal(false);
      
      // Refresh blogs list
      fetchBlogs();
    } catch (error) {
      console.error('Error uploading blog:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = async (blogId, updatedData) => {
    try {
      // Try API first
      const tokenHeader = authHeader();
      const formData = new FormData();
      Object.entries(updatedData || {}).forEach(([k, v]) => {
        if (v !== undefined && v !== null) formData.append(k, v);
      });
      const res = await fetch(`${API_URL}/api/blogs/${blogId}`, {
        method: 'PUT',
        headers: { ...(tokenHeader || {}) },
        body: formData
      });
      if (!res.ok) throw new Error('api fail');
    } catch {
      // Fallback to local
      const existingBlogs = mockAPI.getBlogs();
      const updatedBlogs = existingBlogs.map(blog => 
        String(blog.id) === String(blogId)
          ? { ...blog, ...updatedData, updatedAt: new Date().toISOString() }
          : blog
      );
      mockAPI.saveBlogs(updatedBlogs);
    } finally {
      setEditingBlog(null);
      fetchBlogs();
    }
  };

  const handleDelete = async (blogId, thumbnailUrl) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        let deleted = false;
        try {
          const tokenHeader = authHeader();
          const res = await fetch(`${API_URL}/api/blogs/${blogId}`, {
            method: 'DELETE',
            headers: { ...(tokenHeader || {}) }
          });
          if (res.ok) deleted = true;
        } catch {}

        if (!deleted) {
          const existingBlogs = mockAPI.getBlogs();
          const updatedBlogs = existingBlogs.filter(blog => String(blog.id) !== String(blogId));
          mockAPI.saveBlogs(updatedBlogs);
        }
        fetchBlogs();
      } catch (error) {
        console.error('Error deleting blog:', error);
      }
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Blog Management</h1>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Blog</span>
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
                    placeholder="Search blogs..."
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

          {/* Blogs List */}
          <div className="space-y-6">
            {filteredBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-48 md:h-32 flex-shrink-0">
                    <img
                      src={blog.thumbnail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{blog.title}</h3>
                        <p className="text-gray-600 mb-3 line-clamp-2">{blog.excerpt}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <User className="w-4 h-4" />
                            <span>{blog.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(blog.createdAt)}</span>
                          </div>
                          <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
                            {blog.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => setEditingBlog(blog)}
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(blog.id, blog.thumbnail)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {blog.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No blog posts found</h3>
              <p className="text-gray-500">Create your first blog post to get started</p>
            </div>
          )}
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Create New Blog Post</h2>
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
                      Blog Title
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
                      Excerpt
                    </label>
                    <textarea
                      value={uploadForm.excerpt}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, excerpt: e.target.value }))}
                      rows={3}
                      placeholder="Brief summary of the blog post..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content
                    </label>
                    <div className="border rounded-lg">
                      <ReactQuill
                        theme="snow"
                        value={uploadForm.content}
                        onChange={(value) => setUploadForm(prev => ({ ...prev, content: value }))}
                        placeholder="Write your blog post content here..."
                      />
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <label className="flex items-center gap-2 text-sm text-gray-600">
                        <input type="checkbox" checked={showPreview} onChange={(e)=>setShowPreview(e.target.checked)} />
                        Live preview
                      </label>
                    </div>
                    {showPreview && (
                      <div className="mt-3 p-4 border rounded-lg bg-gray-50">
                        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: uploadForm.content }} />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        Author
                      </label>
                      <input
                        type="text"
                        value={uploadForm.author}
                        onChange={(e) => setUploadForm(prev => ({ ...prev, author: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags
                    </label>
                    <input
                      type="text"
                      value={uploadForm.tags}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                      placeholder="bird photography, wildlife, gujarat (comma separated)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Thumbnail Image
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        required
                        className="hidden"
                        id="blog-thumbnail"
                      />
                      <label
                        htmlFor="blog-thumbnail"
                        className="cursor-pointer text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Choose a file
                      </label>
                      <p className="text-sm text-gray-500 mt-1">
                        {uploadForm.thumbnail ? uploadForm.thumbnail.name : 'or drag and drop'}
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
                          <span>Publishing...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          <span>Publish Blog</span>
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
        {editingBlog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Edit Blog Post</h2>
                  <button
                    onClick={() => setEditingBlog(null)}
                    className="p-2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Blog Title
                    </label>
                    <input
                      type="text"
                      value={editingBlog.title}
                      onChange={(e) => setEditingBlog(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Excerpt
                    </label>
                    <textarea
                      value={editingBlog.excerpt}
                      onChange={(e) => setEditingBlog(prev => ({ ...prev, excerpt: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content
                    </label>
                    <div className="border rounded-lg">
                      <ReactQuill
                        theme="snow"
                        value={editingBlog.content}
                        onChange={(value) => setEditingBlog(prev => ({ ...prev, content: value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={editingBlog.category}
                        onChange={(e) => setEditingBlog(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        {categories.map(category => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Author
                      </label>
                      <input
                        type="text"
                        value={editingBlog.author}
                        onChange={(e) => setEditingBlog(prev => ({ ...prev, author: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setEditingBlog(null)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleEdit(editingBlog.id, editingBlog)}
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

export default AdminBlog;

