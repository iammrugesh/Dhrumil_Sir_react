import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Camera, MapPin, Users, Star, ArrowRight, CheckCircle, Clock, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { API_URL, mockAPI, defaultMockData } from '../config/api';

const Expeditions = () => {
  const [expeditions, setExpeditions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [heroTitle, setHeroTitle] = useState('Our Expeditions');
  const [heroSubtitle, setHeroSubtitle] = useState("From beginner workshops to advanced expeditions, we offer comprehensive bird photography experiences that will transform your skills and deepen your connection with nature.");
  const [testimonialTitle, setTestimonialTitle] = useState('What Our Clients Say');
  const [testimonialSubtitle, setTestimonialSubtitle] = useState("Don't just take our word for it. Here's what participants have to say about our expeditions.");
  const [expTestimonials, setExpTestimonials] = useState([]);

  useEffect(() => {
    const fetchExpeditions = async () => {
      try {
        const res = await fetch(`${API_URL}/api/expeditions`);
        if (!res.ok) throw new Error('failed');
        const json = await res.json();
        const items = (json.data || []).map(e => ({
          ...e,
          id: e._id || e.id,
          image: (e.image && e.image.startsWith('/uploads')) ? `${API_URL}${e.image}` : e.image,
          features: Array.isArray(e.features) ? e.features : []
        }));
        setExpeditions(items);
      } catch (err) {
        setError('Failed to load expeditions');
        const storedExpeditions = mockAPI.getExpeditions();
        const data = storedExpeditions.length > 0 ? storedExpeditions : defaultMockData.expeditions;
        setExpeditions(data);
      } finally {
        setLoading(false);
      }
    };

    fetchExpeditions();
    // Load dynamic hero content
    (async () => {
      try {
        const res = await fetch(`${API_URL}/content/expeditions`);
        if (res.ok) {
          const json = await res.json();
          const data = json.data || {};
          if (data.heroTitle) setHeroTitle(data.heroTitle);
          if (data.heroSubtitle) setHeroSubtitle(data.heroSubtitle);
          if (data.testimonialTitle) setTestimonialTitle(data.testimonialTitle);
          if (data.testimonialSubtitle) setTestimonialSubtitle(data.testimonialSubtitle);
          let tList = [];
          if (Array.isArray(data.testimonials)) tList = data.testimonials;
          else if (data.testimonials && typeof data.testimonials === 'object') tList = [data.testimonials];
          if (tList.length) {
            const normalized = tList.map(t => ({
              ...t,
              photo: (t?.photo && String(t.photo).startsWith('/uploads')) ? `${API_URL}${t.photo}` : t?.photo
            }));
            setExpTestimonials(normalized);
          }
        }
      } catch {}
    })();
  }, []);

  // Fallback data if Firebase is not set up
  const fallbackExpeditions = [
    {
      id: 1,
      title: "Bird Photography Workshops",
      description: "Learn the art of bird photography from a Top 10 Gujarat photographer. Hands-on workshops covering equipment, techniques, and field experience.",
      price: "₹15,000",
      duration: "2 Days",
      maxParticipants: 8,
      features: [
        "Professional camera and lens guidance",
        "Field photography sessions",
        "Post-processing techniques",
        "Equipment recommendations",
        "Certificate of completion",
        "Lunch and refreshments included"
      ],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Workshops",
      rating: 4.9,
      reviews: 127
    },
    {
      id: 2,
      title: "Guided Birding Tours",
      description: "Explore Gujarat's best birding locations with expert guidance. Discover rare species and capture stunning photographs in their natural habitat.",
      price: "₹8,000",
      duration: "1 Day",
      maxParticipants: 6,
      features: [
        "Expert bird identification",
        "Transportation included",
        "Professional photography guidance",
        "Visit to multiple locations",
        "Bird behavior insights",
        "Photography tips throughout"
      ],
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Tours",
      rating: 4.8,
      reviews: 89
    },
    {
      id: 3,
      title: "Fine Art Print Sales",
      description: "Own a piece of nature's beauty with our limited edition fine art prints. Each print is carefully selected and professionally produced.",
      price: "₹2,500",
      duration: "Various Sizes",
      maxParticipants: "Limited Edition",
      features: [
        "High-quality archival prints",
        "Multiple size options",
        "Signed and numbered",
        "Certificate of authenticity",
        "Professional framing available",
        "Worldwide shipping"
      ],
      image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Prints",
      rating: 4.9,
      reviews: 203
    },
    {
      id: 4,
      title: "Corporate Photography Services",
      description: "Professional bird photography for corporate events, publications, and marketing materials. High-quality images that tell your story.",
      price: "₹25,000",
      duration: "Project Based",
      maxParticipants: "Custom",
      features: [
        "Custom photography sessions",
        "High-resolution images",
        "Commercial usage rights",
        "Professional editing",
        "Quick turnaround time",
        "Multiple format delivery"
      ],
      image: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Corporate",
      rating: 4.7,
      reviews: 45
    }
  ];

  const expeditionsToShow = expeditions.length > 0 ? expeditions : fallbackExpeditions;

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Amateur Photographer",
      content: "The workshop completely transformed my bird photography. The instructor's expertise and patience made learning enjoyable and effective.",
      rating: 5
    },
    {
      id: 2,
      name: "Rajesh Patel",
      role: "Wildlife Enthusiast",
      content: "The guided tour was incredible! We spotted rare species I never thought I'd see in Gujarat. The photography tips were invaluable.",
      rating: 5
    },
    {
      id: 3,
      name: "Meera Desai",
      role: "Art Collector",
      content: "The fine art prints are absolutely stunning. Each piece tells a story and the quality is exceptional. Highly recommended!",
      rating: 5
    }
  ];

  if (loading) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading expeditions...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Expeditions - Bird Photography Services | Top 10 Gujarat Photographer</title>
        <meta name="description" content="Join our bird photography workshops, guided tours, and expeditions. Professional bird photography services in Gujarat with expert guidance." />
        <meta name="keywords" content="bird photography workshops, guided birding tours, photography expeditions, Gujarat bird photography, wildlife photography services, bird photography classes" />
      </Helmet>

      <div className="pt-16 md:pt-20">
        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 mx-auto mb-4 rounded-lg max-w-4xl px-4 py-3">
            <p className="font-medium">{error}</p>
            <p className="text-sm">Showing demo expeditions instead.</p>
          </div>
        )}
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
                Photography <span className="text-primary-200">Expeditions</span>
              </h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Embark on unforgettable journeys to capture Gujarat's most magnificent avian wonders
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                {heroTitle}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {heroSubtitle}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {expeditionsToShow.map((expedition, index) => (
                <motion.div
                  key={expedition.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={expedition.image}
                      alt={expedition.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {expedition.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 flex items-center space-x-1 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">{expedition.rating}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
                      {expedition.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {expedition.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{expedition.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{expedition.maxParticipants}</span>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-primary-600">
                        {expedition.price}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {expedition.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Link to={`/expeditions/${expedition.id}`} className="btn-outline flex items-center justify-center space-x-2">
                        <span>Details</span>
                      </Link>
                      <a href={`/contact?subject=${encodeURIComponent('Expedition Booking: ' + expedition.title)}&message=${encodeURIComponent('I would like to book the expedition ' + expedition.title + ' (' + expedition.duration + ').')}`} className="btn-primary flex items-center justify-center space-x-2">
                        <span>Book Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials removed as requested */}

        {/* CTA Section */}
        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                Ready to Start Your <span className="text-primary-200">Adventure?</span>
              </h2>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                Join us on an expedition that will not only improve your photography skills 
                but also deepen your appreciation for Gujarat's incredible bird life.
              </p>
              <div className="flex justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center text-lg px-10 py-4 rounded-xl font-semibold bg-white text-primary-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 ring-2 ring-white/60"
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Expeditions;


