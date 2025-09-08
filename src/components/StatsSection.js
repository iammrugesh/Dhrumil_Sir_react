import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Award, Users, MapPin, Heart, Eye } from 'lucide-react';

const StatsSection = () => {
  const [counts, setCounts] = useState({
    photos: 0,
    awards: 0,
    clients: 0,
    locations: 0,
    likes: 0,
    views: 0
  });

  const stats = [
    {
      icon: Camera,
      label: "Photos Captured",
      value: 5000,
      suffix: "+",
      color: "text-primary-600"
    },
    {
      icon: Award,
      label: "Awards Won",
      value: 25,
      suffix: "+",
      color: "text-yellow-600"
    },
    {
      icon: Users,
      label: "Happy Clients",
      value: 500,
      suffix: "+",
      color: "text-green-600"
    },
    {
      icon: MapPin,
      label: "Locations Explored",
      value: 50,
      suffix: "+",
      color: "text-purple-600"
    },
    {
      icon: Heart,
      label: "Social Likes",
      value: 25000,
      suffix: "+",
      color: "text-pink-600"
    },
    {
      icon: Eye,
      label: "Gallery Views",
      value: 100000,
      suffix: "+",
      color: "text-blue-600"
    }
  ];

  useEffect(() => {
    const animateCounts = () => {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounts({
          photos: Math.floor(5000 * progress),
          awards: Math.floor(25 * progress),
          clients: Math.floor(500 * progress),
          locations: Math.floor(50 * progress),
          likes: Math.floor(25000 * progress),
          views: Math.floor(100000 * progress)
        });

        if (currentStep >= steps) {
          clearInterval(interval);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounts();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsSection = document.querySelector('#stats-section');
    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats-section" className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Numbers That <span className="text-primary-200">Speak</span>
          </h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            A decade of dedication to bird photography has resulted in these impressive milestones 
            and countless unforgettable moments captured.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-custom rounded-full mb-4 group-hover:bg-white/20 transition-all duration-300">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                
                {/* Floating animation */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  className="absolute inset-0 w-16 h-16 bg-white/5 rounded-full"
                />
              </div>
              
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold">
                  {stat.value === 100000 ? counts.views.toLocaleString() :
                   stat.value === 25000 ? counts.likes.toLocaleString() :
                   stat.value === 5000 ? counts.photos.toLocaleString() :
                   stat.value === 500 ? counts.clients.toLocaleString() :
                   stat.value === 50 ? counts.locations.toLocaleString() :
                   counts.awards}
                  {stat.suffix}
                </div>
                <p className="text-sm md:text-base text-primary-200 font-medium">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-custom rounded-full px-8 py-4">
            <Award className="w-8 h-8 text-yellow-400" />
            <div className="text-left">
              <p className="text-lg font-semibold">Top 10 Gujarat Photographer</p>
              <p className="text-sm text-primary-200">Recognized for Excellence in Wildlife Photography</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;

