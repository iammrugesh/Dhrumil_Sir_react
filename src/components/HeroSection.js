import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { API_URL } from '../config/api';

const HeroSection = () => {
  const fallbackSlides = useMemo(() => ([
    {
      image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      headingLine1: 'Capturing',
      headingEmphasis: "Nature's",
      headingLine2: 'Winged Wonders',
      subtitle: "Professional bird photography that tells stories through the lens of nature's most magnificent creatures. From Gujarat's diverse landscapes to the world beyond."
    }
  ]), []);

  const [slides, setSlides] = useState(fallbackSlides);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch(`${API_URL}/content/homeHero`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.slides) && data.slides.length > 0) {
            setSlides(data.slides);
            setIndex(0);
            return;
          }
          if (data && data.image) {
            setSlides([{ 
              image: data.image,
              headingLine1: data.headingLine1 || 'Capturing',
              headingEmphasis: data.headingEmphasis || "Nature's",
              headingLine2: data.headingLine2 || 'Winged Wonders',
              subtitle: data.subtitle || fallbackSlides[0].subtitle
            }]);
            setIndex(0);
          }
        }
      } catch {}
    };
    fetchContent();
  }, [fallbackSlides]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(id);
  }, [slides]);

  const current = slides[index] || fallbackSlides[0];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${current.image}')`,
          transform: 'translateZ(0)',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-custom rounded-full px-6 py-3 mb-8"
          >
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium">Top 10 Gujarat Photographer</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight"
          >
            {current.headingLine1 || 'Capturing'}
            <br />
            <span className="gradient-text bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              {current.headingEmphasis || "Nature's"}
            </span>
            <br />
            {current.headingLine2 || 'Winged Wonders'}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            {current.subtitle || fallbackSlides[0].subtitle}
          </motion.p>
          {/* Slider Dots */}
          {slides.length > 1 && (
            <div className="mt-6 flex justify-center space-x-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          )}

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link 
              to="/gallery"
              className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>Explore Gallery</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <button className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-custom hover:bg-white/30 text-white font-medium py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
              <Play className="w-5 h-5" />
              <span>Watch Story</span>
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-white rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-10 w-16 h-16 bg-primary-400/20 rounded-full blur-xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute top-40 right-20 w-24 h-24 bg-primary-600/20 rounded-full blur-xl"
      />
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 4 }}
        className="absolute bottom-40 left-20 w-20 h-20 bg-primary-500/20 rounded-full blur-xl"
      />
    </section>
  );
};

export default HeroSection;

