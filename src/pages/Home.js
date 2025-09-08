import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import { API_URL, mockAPI, defaultMockData } from '../config/api';

import FeaturedPhotos from '../components/FeaturedPhotos';
import StatsSection from '../components/StatsSection';
import TestimonialsSection from '../components/TestimonialsSection';

const Home = () => {
  const [slides, setSlides] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadingHero, setLoadingHero] = useState(true);
  const [heroError, setHeroError] = useState(null);
  const [featuredTitle, setFeaturedTitle] = useState('Featured Captures');
  const [featuredSubtitle, setFeaturedSubtitle] = useState("A curated collection of my finest bird photography moments, showcasing the diverse avian life found across Gujarat's beautiful landscapes.");

  useEffect(() => {
    const fetchHero = async () => {
      try {
        // Try backend hero sliders first
        const res = await fetch(`${API_URL}/api/hero-sliders`);
        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.data) ? json.data : [];
          if (list.length) {
            const normalized = list
              .filter(s => s && (s.isActive !== false))
              .map(s => ({
                image: (s.image && s.image.startsWith('/uploads')) ? `${API_URL}${s.image}` : s.image,
                title: s.title || '',
                subtitle: s.subtitle || ''
              }))
              .filter(s => !!s.image);
            if (normalized.length) {
              setSlides(normalized);
              return;
            }
          }
        }
        // Fallback to local content if server not available or no slides
        const local = mockAPI.getContent('homeHero');
        if (local && Object.keys(local).length > 0) setSlides([{ image: local.image, title: `${local.headingLine1} ${local.headingEmphasis}`, subtitle: local.subtitle }]);
      } catch (e) {
        setHeroError('Failed to load hero content');
      } finally {
        setLoadingHero(false);
      }
    };
    fetchHero();
    // Load home content (featured section)
    (async () => {
      try {
        const res = await fetch(`${API_URL}/content/home`);
        if (res.ok) {
          const json = await res.json();
          const data = json.data || {};
          if (data.featuredTitle) setFeaturedTitle(data.featuredTitle);
          if (data.featuredSubtitle) setFeaturedSubtitle(data.featuredSubtitle);
        }
      } catch {}
    })();
  }, []);

  useEffect(() => {
    if (!slides.length) return;
    const id = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  const fallbackSlide = useMemo(() => ([{
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80',
    title: "Capturing Nature's Winged Wonders",
    subtitle: "Professional bird photography that tells the story of Gujarat's diverse avian life, from majestic eagles to delicate hummingbirds"
  }]), []);
  const slidesToShow = slides.length ? slides : fallbackSlide;
  const current = slidesToShow[Math.min(activeIdx, slidesToShow.length - 1)];

  return (
    <>
      <Helmet>
        <title>Bird Photography Portfolio - Top 10 Gujarat Photographer | Bird Lens</title>
        <meta name="description" content="Discover stunning bird photography by a Top 10 Gujarat photographer. Professional avian photography capturing the beauty of nature's winged wonders." />
        <meta name="keywords" content="Gujarat bird photographer, wildlife photography, birding workshops, avian photography, nature photography, professional photographer, bird photography Gujarat" />
      </Helmet>

      {/* Fullscreen Hero Banner */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {slidesToShow.map((s, idx) => (
            <img
              key={idx}
              src={s.image}
              alt="Bird Photography Hero"
              className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-700 ${idx === activeIdx ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            {/* Top 10 Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center space-x-2 bg-primary-600 bg-opacity-90 backdrop-blur-sm px-6 py-3 rounded-full mb-8"
            >
              <Award className="w-6 h-6" />
              <span className="font-semibold text-lg">Top 10 Bird Photographer in Gujarat</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight"
            >
              {current.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              {current.subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Link 
                to="/gallery" 
                className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-3 hover:scale-105 transition-transform duration-200"
              >
                <span>View Gallery</span>
                <ArrowRight className="w-6 h-6" />
              </Link>
              
              <Link 
                to="/blog" 
                className="btn-secondary text-lg px-8 py-4 inline-flex items-center space-x-3 hover:scale-105 transition-transform duration-200"
              >
                <span>Read Blog</span>
                <ArrowRight className="w-6 h-6" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
          {slidesToShow.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`w-2.5 h-2.5 rounded-full ${i === activeIdx ? 'bg-white' : 'bg-white/50'} transition-colors`}
              aria-label={`Go to slide ${i+1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Photos Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">{featuredTitle}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{featuredSubtitle}</p>
          </motion.div>
          
          <FeaturedPhotos />
          
          <div className="text-center mt-12">
            <Link to="/gallery" className="btn-primary inline-flex items-center space-x-2">
              <span>View Full Gallery</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* About Preview Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                The <span className="gradient-text">Story</span> Behind the Lens
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                With over a decade of experience in bird photography, I've dedicated my life to 
                capturing the essence of avian beauty. From the majestic eagles soaring over 
                Gujarat's mountains to the delicate hummingbirds in urban gardens, every shot 
                tells a unique story.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                My approach combines technical expertise with artistic vision, ensuring each 
                photograph not only documents the subject but also evokes emotion and wonder. 
                As a Top 10 Gujarat photographer, I'm committed to showcasing the incredible 
                biodiversity of our region.
              </p>
              <Link to="/about" className="btn-secondary inline-flex items-center space-x-2">
                <span>Learn More About Me</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Photographer in the field"
                  className="rounded-2xl shadow-2xl w-full h-96 md:h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-200 rounded-full opacity-20"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-nature-300 rounded-full opacity-30"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA removed as requested */}
    </>
  );
};

export default Home;
