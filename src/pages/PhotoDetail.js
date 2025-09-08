import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Camera, MapPin, Share2, Download, Heart, Eye } from 'lucide-react';

const PhotoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);

  // Mock photo data - replace with actual Firebase data fetching
  const mockPhotos = [
    {
      id: '1',
      title: 'Majestic Kingfisher',
      description: 'A stunning Common Kingfisher captured during the golden hour at Kutch wetlands. The vibrant blue and orange plumage creates a perfect contrast against the calm waters.',
      imageUrl: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800',
      photographer: 'Your Name',
      location: 'Kutch, Gujarat',
      date: '2024-01-15',
      camera: 'Canon EOS R5',
      lens: '100-400mm f/4.5-5.6L',
      settings: 'f/5.6, 1/1000s, ISO 800',
      category: 'Wildlife',
      tags: ['kingfisher', 'bird', 'wildlife', 'nature', 'gujarat'],
      views: 1250,
      likes: 89
    },
    {
      id: '2',
      title: 'Painted Stork in Flight',
      description: 'A graceful Painted Stork soaring through the morning sky at Nalsarovar Bird Sanctuary. The extended wings showcase the intricate feather patterns.',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800',
      photographer: 'Your Name',
      location: 'Nalsarovar, Gujarat',
      date: '2024-01-10',
      camera: 'Canon EOS R5',
      lens: '600mm f/4L',
      settings: 'f/4, 1/2000s, ISO 400',
      category: 'Flight',
      tags: ['stork', 'flight', 'bird', 'wildlife', 'nalsarovar'],
      views: 980,
      likes: 67
    }
  ];

  useEffect(() => {
    // Simulate API call - replace with actual Firebase data fetching
    const fetchPhoto = () => {
      setLoading(true);
      setTimeout(() => {
        const foundPhoto = mockPhotos.find(p => p.id === id);
        setPhoto(foundPhoto);
        setLoading(false);
      }, 1000);
    };

    fetchPhoto();
  }, [id]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: photo.title,
          text: photo.description,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('URL copied to clipboard!');
    }
  };

  const handleDownload = () => {
    // In a real app, this would handle downloading the high-res image
    const link = document.createElement('a');
    link.href = photo.imageUrl;
    link.download = `${photo.title.replace(/\s+/g, '_')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading photo...</p>
        </div>
      </div>
    );
  }

  if (!photo) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Photo Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">The photo you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/gallery')}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{photo.title} - Bird Photography Portfolio</title>
        <meta name="description" content={photo.description} />
        <meta name="keywords" content={photo.tags.join(', ')} />
        <meta property="og:title" content={photo.title} />
        <meta property="og:description" content={photo.description} />
        <meta property="og:image" content={photo.imageUrl} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={photo.title} />
        <meta name="twitter:description" content={photo.description} />
        <meta name="twitter:image" content={photo.imageUrl} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/gallery')}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Gallery</span>
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              
              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <button
                  onClick={() => setLiked(!liked)}
                  className={`p-3 rounded-full backdrop-blur-sm transition-colors ${
                    liked 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button
                  onClick={handleDownload}
                  className="p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>

              {/* Stats */}
              <div className="absolute bottom-4 left-4 flex space-x-4">
                <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">{photo.views}</span>
                </div>
                <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{photo.likes}</span>
                </div>
              </div>
            </motion.div>

            {/* Photo Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Title and Description */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  {photo.title}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  {photo.description}
                </p>
              </div>

              {/* Photo Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                      <p className="font-medium text-gray-900 dark:text-white">{photo.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(photo.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Camera className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Camera</p>
                      <p className="font-medium text-gray-900 dark:text-white">{photo.camera}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Lens</p>
                    <p className="font-medium text-gray-900 dark:text-white">{photo.lens}</p>
                  </div>
                </div>
              </div>

              {/* Camera Settings */}
              <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Camera Settings
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-mono text-sm">
                  {photo.settings}
                </p>
              </div>

              {/* Tags */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {photo.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div>
                <span className="inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                  {photo.category}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PhotoDetail;























