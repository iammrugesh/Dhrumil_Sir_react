import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Heart, MapPin } from 'lucide-react';

const FeaturedPhotos = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const featuredPhotos = [
    {
      id: 1,
      title: "Golden Eagle in Flight",
      location: "Gir Forest, Gujarat",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Birds of Prey",
      likes: 1247,
      views: 8923
    },
    {
      id: 2,
      title: "Indian Peafowl Display",
      location: "Sasan Gir, Gujarat",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Peafowl",
      likes: 2156,
      views: 15678
    },
    {
      id: 3,
      title: "Sarus Crane Pair",
      location: "Nalsarovar, Gujarat",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Cranes",
      likes: 1892,
      views: 12345
    },
    {
      id: 4,
      title: "Indian Roller in Blue",
      location: "Rann of Kutch, Gujarat",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Rollers",
      likes: 987,
      views: 6543
    },
    {
      id: 5,
      title: "Painted Stork Feeding",
      location: "Thol Lake, Gujarat",
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Storks",
      likes: 1456,
      views: 9876
    },
    {
      id: 6,
      title: "Black-winged Kite",
      location: "Velavadar, Gujarat",
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Birds of Prey",
      likes: 1123,
      views: 7654
    }
  ];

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {featuredPhotos.map((photo, index) => (
        <motion.div
          key={photo.id}
          variants={itemVariants}
          className={`group relative overflow-hidden rounded-xl shadow-lg ${
            index === 0 ? 'md:col-span-2 md:row-span-2' : ''
          }`}
          onMouseEnter={() => setHoveredId(photo.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={photo.image}
              alt={photo.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: hoveredId === photo.id ? 1 : 0,
                  y: hoveredId === photo.id ? 0 : 20
                }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{photo.location}</span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-serif font-semibold">
                  {photo.title}
                </h3>
                
                <p className="text-primary-300 font-medium">
                  {photo.category}
                </p>
                
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{photo.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{photo.views}</span>
                    </div>
                  </div>
                  
                  <Link
                    to={`/photo/${photo.id}`}
                    className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-custom hover:bg-white/30 px-4 py-2 rounded-lg transition-all duration-300"
                  >
                    <span className="text-sm font-medium">View</span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default FeaturedPhotos;

