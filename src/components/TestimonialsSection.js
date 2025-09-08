import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { API_URL } from '../config/api';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [title, setTitle] = useState('What Clients Say');
  const [subtitle, setSubtitle] = useState("Don't just take our word for it. Here's what professionals and art enthusiasts have to say about the bird photography work.");
  const [dynamicList, setDynamicList] = useState([]);

  const testimonials = [
    {
      id: 1,
      name: "Dr. Priya Patel",
      role: "Wildlife Conservationist",
      company: "Gujarat Wildlife Trust",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 5,
      text: "The bird photography work is absolutely stunning. Each image captures not just the beauty of the subject, but also tells a story about the ecosystem. The attention to detail and patience required for these shots is remarkable."
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Art Director",
      company: "Nature Magazine",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 5,
      text: "Working with this photographer has been a dream. The technical expertise combined with artistic vision creates images that are both scientifically accurate and visually breathtaking. Perfect for our publication."
    },
    {
      id: 3,
      name: "Anita Desai",
      role: "Gallery Owner",
      company: "Art & Nature Gallery",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 5,
      text: "The bird photography collection we exhibited was a huge success. Visitors were mesmerized by the quality and composition. Each piece sold within days. Truly exceptional work."
    },
    {
      id: 4,
      name: "Vikram Singh",
      role: "Tourism Director",
      company: "Gujarat Tourism Board",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 5,
      text: "These photographs have been instrumental in promoting bird watching tourism in Gujarat. The images showcase our state's rich biodiversity and have attracted nature enthusiasts from around the world."
    },
    {
      id: 5,
      name: "Meera Iyer",
      role: "Environmental Educator",
      company: "EcoLearn Foundation",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 5,
      text: "The educational value of these bird photographs is immense. They help students understand avian behavior and habitat. The photographer's work has been crucial for our conservation education programs."
    }
  ];

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/content/home`);
        if (res.ok) {
          const json = await res.json();
          const data = json.data || {};
          if (data.homeTestimonialTitle) setTitle(data.homeTestimonialTitle);
          if (data.homeTestimonialSubtitle) setSubtitle(data.homeTestimonialSubtitle);
          if (Array.isArray(data.homeTestimonials)) {
            const normalized = data.homeTestimonials.map(t => ({
              ...t,
              image: (t?.image && String(t.image).startsWith('/uploads')) ? `${API_URL}${t.image}` : t?.image,
              rating: Number(t?.rating || 5)
            })).filter(t => t && t.text);
            if (normalized.length) setDynamicList(normalized);
          }
        }
      } catch {}
    };
    load();
  }, []);

  const list = dynamicList.length ? dynamicList : testimonials;

  const nextTestimonial = () => {
    const len = list.length || testimonials.length;
    if (!len) return;
    setCurrentIndex((prev) => (prev + 1) % len);
  };

  const prevTestimonial = () => {
    const len = list.length || testimonials.length;
    if (!len) return;
    setCurrentIndex((prev) => (prev - 1 + len) % len);
  };

  const goToTestimonial = (index) => {
    const len = list.length || testimonials.length;
    if (!len) return;
    const clamped = Math.max(0, Math.min(index, len - 1));
    setCurrentIndex(clamped);
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">{title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{subtitle}</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Cards */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8 md:p-12"
              >
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                  {/* Image */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      {list[currentIndex]?.image && (
                        <img
                          src={list[currentIndex].image}
                          alt={list[currentIndex]?.name || 'Client'}
                          className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover shadow-lg"
                        />
                      )}
                      <div className="absolute -top-2 -right-2 bg-primary-600 text-white p-2 rounded-full">
                        <Quote className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left">
                    {/* Rating */}
                    <div className="flex justify-center lg:justify-start space-x-1 mb-4">
                      {[...Array(list[currentIndex]?.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed italic">
                      "{list[currentIndex]?.text || ''}"
                    </blockquote>

                    {/* Author */}
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900">{list[currentIndex]?.name || ''}</h4>
                      <p className="text-primary-600 font-medium">{list[currentIndex]?.role || ''}</p>
                      <p className="text-gray-500 text-sm">{list[currentIndex]?.company || ''}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            {/* Dots */}
            <div className="flex space-x-2">
              {list.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary-600 scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
              <p className="text-gray-600">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">4.9/5</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
              <p className="text-gray-600">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">10+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

