import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Download, Heart, Eye, Filter, Search } from 'lucide-react';
import { API_URL, mockAPI, defaultMockData } from '../config/api';

const Wallpaper = () => {
  const [wallpapers, setWallpapers] = useState([]);
  const [filteredWallpapers, setFilteredWallpapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Fallback data if Firebase is not set up
  const fallbackWallpapers = [
    {
      id: 1,
      title: "Golden Eagle in Flight",
      description: "Majestic golden eagle soaring over the mountains",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      category: "Eagles",
      resolution: "4K",
      downloads: 1247,
      likes: 8923,
      tags: ["eagle", "flight", "wildlife", "mountains"]
    },
    {
      id: 2,
      title: "Sarus Crane at Sunset",
      description: "Beautiful Sarus crane silhouetted against the setting sun",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      category: "Cranes",
      resolution: "4K",
      downloads: 2156,
      likes: 12450,
      tags: ["crane", "sunset", "silhouette", "wetlands"]
    },
    {
      id: 3,
      title: "Kingfisher Perched",
      description: "Vibrant kingfisher perched on a branch",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      category: "Kingfishers",
      resolution: "4K",
      downloads: 892,
      likes: 5678,
      tags: ["kingfisher", "colorful", "perched", "nature"]
    },
    {
      id: 4,
      title: "Barn Owl in Moonlight",
      description: "Mysterious barn owl in the moonlight",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      category: "Owls",
      resolution: "4K",
      downloads: 1456,
      likes: 7890,
      tags: ["owl", "moonlight", "nocturnal", "mysterious"]
    },
    {
      id: 5,
      title: "Flamingo Flock",
      description: "Graceful flamingos in their natural habitat",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      category: "Waterbirds",
      resolution: "4K",
      downloads: 2341,
      likes: 15678,
      tags: ["flamingo", "flock", "pink", "waterbirds"]
    },
    {
      id: 6,
      title: "Peacock Display",
      description: "Magnificent peacock showing its beautiful plumage",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      category: "Peacocks",
      resolution: "4K",
      downloads: 1876,
      likes: 11234,
      tags: ["peacock", "display", "colorful", "plumage"]
    }
  ];

  const categories = ['All', 'Eagles', 'Cranes', 'Kingfishers', 'Owls', 'Waterbirds', 'Peacocks'];

  useEffect(() => {
    const fetchWallpapers = async () => {
      try {
        // Try backend first
        const res = await fetch(`${API_URL}/wallpapers`);
        if (!res.ok) throw new Error('Failed to fetch from API');
        const apiData = await res.json();
        const normalized = (Array.isArray(apiData) ? apiData : []).map(w => {
          const image = typeof w.image === 'string' && w.image.startsWith('/uploads')
            ? `${API_URL}${w.image}`
            : w.image;
          const thumbnail = typeof w.thumbnail === 'string' && w.thumbnail.startsWith('/uploads')
            ? `${API_URL}${w.thumbnail}`
            : (w.thumbnail || image);
          return {
            id: w.id || w._id || String(w.createdAt || Date.now()),
            title: w.title || '',
            description: w.description || '',
            category: w.category || 'Wallpapers',
            image,
            thumbnail,
            resolution: w.resolution || '4K',
            downloads: w.downloads || 0,
            likes: w.likes || 0,
            tags: w.tags || []
          };
        });

        setWallpapers(normalized);
        setFilteredWallpapers(normalized);
      } catch (err) {
        // Fallback to local storage/mock
        try {
          const storedWallpapers = mockAPI.getWallpapers();
          const data = storedWallpapers.length > 0 ? storedWallpapers : defaultMockData.wallpapers;
          setWallpapers(data);
          setFilteredWallpapers(data);
        } catch {
          setWallpapers(defaultMockData.wallpapers);
          setFilteredWallpapers(defaultMockData.wallpapers);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWallpapers();
  }, []);

  useEffect(() => {
    let filtered = wallpapers;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(wallpaper => wallpaper.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(wallpaper => 
        wallpaper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wallpaper.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wallpaper.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredWallpapers(filtered);
  }, [wallpapers, selectedCategory, searchTerm]);

  const handleDownload = (wallpaper) => {
    // Create a temporary link to download the image
    const link = document.createElement('a');
    link.href = wallpaper.image;
    link.download = `${wallpaper.title.replace(/\s+/g, '_')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading wallpapers...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Wallpapers - Bird Photography | Free HD Downloads</title>
        <meta name="description" content="Download free high-quality bird photography wallpapers. 4K resolution wallpapers featuring eagles, cranes, kingfishers, and more." />
        <meta name="keywords" content="bird wallpapers, wildlife wallpapers, free downloads, 4K wallpapers, bird photography, nature wallpapers" />
      </Helmet>

      <div className="pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                Free <span className="text-primary-200">Wallpapers</span>
              </h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Download stunning bird photography wallpapers in 4K resolution. Perfect for your desktop, mobile, or tablet.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              {/* Search Bar */}
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search wallpapers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Count */}
            <p className="text-gray-600 mb-8">
              Showing {filteredWallpapers.length} of {wallpapers.length} wallpapers
            </p>
          </div>
        </section>

        {/* Wallpapers Grid */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWallpapers.map((wallpaper, index) => (
                <motion.div
                  key={wallpaper.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative group">
                    <img
                      src={wallpaper.thumbnail || wallpaper.image}
                      alt={wallpaper.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                        <button
                          onClick={() => handleDownload(wallpaper)}
                          className="bg-white text-gray-900 px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-100 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {wallpaper.resolution}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                      {wallpaper.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {wallpaper.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Download className="w-4 h-4" />
                          <span>{wallpaper.downloads?.toLocaleString() || 0}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{wallpaper.likes?.toLocaleString() || 0}</span>
                        </div>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                        {wallpaper.category}
                      </span>
                    </div>

                    <button
                      onClick={() => handleDownload(wallpaper)}
                      className="w-full btn-primary flex items-center justify-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Free</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredWallpapers.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No wallpapers found matching your criteria.</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                  }}
                  className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                Want More <span className="text-primary-200">Wallpapers?</span>
              </h2>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                Follow me on social media for the latest bird photography wallpapers and updates.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://instagram.com/birdlens" target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg px-8 py-4">
                  Follow on Instagram
                </a>
                <a href="/contact" className="btn-outline text-lg px-8 py-4">
                  Request Custom Wallpaper
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Wallpaper;

