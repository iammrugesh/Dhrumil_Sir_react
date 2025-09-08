import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Grid, List, X, ChevronLeft, ChevronRight, Download, Share2, Heart } from 'lucide-react';
import { API_URL, mockAPI, defaultMockData } from '../config/api';

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [filteredPhotos, setFilteredPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Mock photo data with specific categories
  const mockPhotos = useMemo(() => [
    {
      id: 1,
      title: "Barn Owl in Flight",
      location: "Gir Forest, Gujarat",
      category: "Owls",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A majestic barn owl captured during its nocturnal hunt",
      likes: 1247,
      views: 8923
    },
    {
      id: 2,
      title: "Golden Eagle Soaring",
      location: "Gir Forest, Gujarat",
      category: "Eagles",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A golden eagle soaring over the Gir Forest landscape",
      likes: 2156,
      views: 12450
    },
    {
      id: 3,
      title: "Common Kingfisher",
      location: "Nalsarovar, Gujarat",
      category: "Kingfishers",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A common kingfisher perched on a branch",
      likes: 892,
      views: 5678
    },
    {
      id: 4,
      title: "Sarus Crane Pair",
      location: "Nalsarovar, Gujarat",
      category: "Waterbirds",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A pair of Sarus cranes in their natural habitat",
      likes: 1567,
      views: 9876
    },
    {
      id: 5,
      title: "Spotted Owl",
      location: "Gir Forest, Gujarat",
      category: "Owls",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A spotted owl camouflaged in the forest",
      likes: 743,
      views: 4321
    },
    {
      id: 6,
      title: "Bald Eagle",
      location: "Gir Forest, Gujarat",
      category: "Eagles",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A bald eagle in its majestic pose",
      likes: 1892,
      views: 11234
    },
    {
      id: 7,
      title: "White-throated Kingfisher",
      location: "Nalsarovar, Gujarat",
      category: "Kingfishers",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A white-throated kingfisher with its vibrant colors",
      likes: 634,
      views: 3456
    },
    {
      id: 8,
      title: "Great Egret",
      location: "Nalsarovar, Gujarat",
      category: "Waterbirds",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
      description: "A great egret wading in the shallow waters",
      likes: 445,
      views: 2789
    }
  ], []);

  const categories = ['All', 'Owls', 'Eagles', 'Kingfishers', 'Waterbirds'];

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        // Try backend first
        const res = await fetch(`${API_URL}/photos`);
        if (!res.ok) throw new Error('failed');
        const api = await res.json();
        const data = (Array.isArray(api) ? api : []).map(p => ({
          ...p,
          id: p.id || p._id || String(p.createdAt || Math.random()),
          image: (typeof p.image === 'string' && p.image.startsWith('/uploads')) ? `${API_URL}${p.image}` : p.image,
          thumbnail: (typeof p.thumbnail === 'string' && p.thumbnail.startsWith('/uploads')) ? `${API_URL}${p.thumbnail}` : (p.thumbnail || p.image)
        }));
        setPhotos(data);
        setFilteredPhotos(data);
      } catch {
        // Fallback to local
        const storedPhotos = mockAPI.getPhotos();
        const data = storedPhotos.length > 0 ? storedPhotos : defaultMockData.photos;
        setPhotos(data);
        setFilteredPhotos(data);
      } finally {
        setLoading(false);
      }
    };
    loadPhotos();
  }, []);

  useEffect(() => {
    let filtered = photos;

    if (searchTerm) {
      filtered = filtered.filter(photo =>
        (photo.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (photo.location || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (photo.description || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(photo => photo.category === selectedCategory);
    }

    setFilteredPhotos(filtered);
  }, [searchTerm, selectedCategory, photos]);

  const openLightbox = (photo) => {
    setSelectedPhoto(photo);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedPhoto(null);
  };

  const navigateLightbox = (direction) => {
    if (!selectedPhoto) return;
    
    const currentIndex = filteredPhotos.findIndex(photo => photo.id === selectedPhoto.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredPhotos.length;
    } else {
      newIndex = currentIndex === 0 ? filteredPhotos.length - 1 : currentIndex - 1;
    }
    
    setSelectedPhoto(filteredPhotos[newIndex]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Bird Photography Gallery - Top 10 Gujarat Photographer | Bird Lens</title>
        <meta name="description" content="Explore our comprehensive bird photography gallery featuring stunning captures from Gujarat and beyond. Browse by category or search for specific species." />
        <meta name="keywords" content="Gujarat bird photographer, wildlife photography, birding workshops, bird photography gallery, Gujarat bird photos, avian photography, bird species, owls, eagles, kingfishers, waterbirds" />
      </Helmet>

      <div className="pt-16 md:pt-20">
        {/* Header */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                Photography <span className="text-primary-200">Gallery</span>
              </h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Discover the beauty of avian life through our carefully curated collection of bird photography. 
                Each image tells a unique story of nature's winged wonders.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters and Search */}
        <section className="bg-white py-8 border-b border-gray-200">
          <div className="container-custom">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search photos, locations, or species..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'grid'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'list'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12 bg-gray-50">
          <div className="container-custom">
            {filteredPhotos.length === 0 ? (
              <div className="text-center py-16">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">No photos found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'space-y-6'
                }
              >
                {filteredPhotos.map((photo) => (
                  <motion.div
                    key={photo.id}
                    variants={itemVariants}
                    className={
                      viewMode === 'grid'
                        ? 'bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group'
                        : 'bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 cursor-pointer group'
                    }
                    onClick={() => openLightbox(photo)}
                  >
                    {viewMode === 'grid' ? (
                      <>
                        <div className="relative overflow-hidden">
                          <img
                            src={photo.thumbnail}
                            alt={photo.title}
                            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center">
                              <p className="font-semibold">Click to view</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{photo.title}</h3>
                          <p className="text-gray-600 mb-2">{photo.location}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-primary-600 font-medium">{photo.category}</span>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center space-x-1">
                                <Heart className="w-4 h-4" />
                                <span>{photo.likes}</span>
                              </span>
                              <span>{photo.views} views</span>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center space-x-6">
                        <img
                          src={photo.thumbnail}
                          alt={photo.title}
                          className="w-32 h-24 object-cover rounded-lg"
                          loading="lazy"
                        />
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{photo.title}</h3>
                          <p className="text-gray-600 mb-2">{photo.location}</p>
                          <p className="text-gray-700 mb-3">{photo.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-primary-600 font-medium">{photo.category}</span>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center space-x-1">
                                <Heart className="w-4 h-4" />
                                <span>{photo.likes}</span>
                              </span>
                              <span>{photo.views} views</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-6xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 text-white hover:text-gray-300 transition-colors duration-200"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateLightbox('prev')}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:text-gray-300 transition-colors duration-200"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={() => navigateLightbox('next')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:text-gray-300 transition-colors duration-200"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              {/* Image */}
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />

              {/* Photo Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-50 backdrop-blur-sm rounded-lg p-4 text-white">
                <h3 className="text-xl font-bold mb-2">{selectedPhoto.title}</h3>
                <p className="text-gray-300 mb-2">{selectedPhoto.location}</p>
                <p className="text-gray-300 mb-3">{selectedPhoto.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-primary-300 font-medium">{selectedPhoto.category}</span>
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 hover:text-primary-300 transition-colors duration-200">
                      <Heart className="w-5 h-5" />
                      <span>{selectedPhoto.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 hover:text-primary-300 transition-colors duration-200">
                      <Share2 className="w-5 h-5" />
                      <span>Share</span>
                    </button>
                    <button className="flex items-center space-x-2 hover:text-primary-300 transition-colors duration-200">
                      <Download className="w-5 h-5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
