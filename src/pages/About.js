import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Award, Camera, MapPin, Calendar, Users, Star } from 'lucide-react';
import { API_URL } from '../config/api';

const About = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const res = await fetch(`${API_URL}/content/about`);
        if (res.ok) {
          const json = await res.json();
          const raw = (json && json.data) || {};
          // Normalize uploads paths
          const normalized = { ...raw };
          if (normalized.personalStory && typeof normalized.personalStory.image === 'string' && normalized.personalStory.image.startsWith('/uploads')) {
            normalized.personalStory = {
              ...normalized.personalStory,
              image: `${API_URL}${normalized.personalStory.image}`
            };
          }
          setAboutData(Object.keys(normalized).length ? normalized : null);
        }
      } catch {}
      finally {
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  // Fallback data if Firebase is not set up
  const fallbackData = {
    personalStory: {
      title: "The Journey Begins",
      content: [
        "My love for bird photography began in the lush wetlands of Gujarat, where I first encountered the majestic Sarus Crane. That moment changed everything. What started as a hobby quickly became a passion, and then a profession that has taken me across the length and breadth of Gujarat.",
        "Over the past decade, I've dedicated myself to capturing the incredible diversity of bird life that calls Gujarat home. From the rare Indian Bustard in the grasslands to the colorful Indian Roller in urban gardens, every species has its own story to tell."
      ],
      quote: "In every bird photograph, there's a moment of connection between the wild and the human spirit. That's what I strive to capture.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    achievements: [
      { icon: Award, title: "Top 10 Gujarat Photographer", description: "Recognized as one of the top 10 photographers in Gujarat" },
      { icon: Camera, title: "10+ Years Experience", description: "Over a decade of professional bird photography experience" },
      { icon: Users, title: "500+ Happy Clients", description: "Satisfied clients across Gujarat and beyond" },
      { icon: Star, title: "50+ Awards", description: "National and international photography awards" }
    ],
    equipment: [
      { name: "Canon EOS R5", type: "Camera Body" },
      { name: "Canon EF 600mm f/4L IS III", type: "Primary Lens" },
      { name: "Canon EF 100-400mm f/4.5-5.6L IS II", type: "Telephoto Zoom" },
      { name: "Canon EF 24-70mm f/2.8L II", type: "Standard Zoom" },
      { name: "Gitzo GT3543LS", type: "Tripod" },
      { name: "Wimberley WH-200", type: "Gimbal Head" }
    ],
    skills: [
      { name: "Bird Photography", level: 95 },
      { name: "Wildlife Photography", level: 90 },
      { name: "Nature Photography", level: 88 },
      { name: "Photo Editing", level: 85 },
      { name: "Conservation Photography", level: 80 }
    ]
  };

  const dataToShow = aboutData || fallbackData;

  const getAchievementIcon = (achievement) => {
    // Support Firestore data using iconName strings or no icon at all
    const iconName = achievement.iconName || achievement.icon;
    if (typeof iconName === 'string') {
      switch (iconName.toLowerCase()) {
        case 'award':
          return <Award className="w-8 h-8 text-primary-600" />;
        case 'camera':
          return <Camera className="w-8 h-8 text-primary-600" />;
        case 'users':
          return <Users className="w-8 h-8 text-primary-600" />;
        case 'star':
          return <Star className="w-8 h-8 text-primary-600" />;
        default:
          return <Award className="w-8 h-8 text-primary-600" />;
      }
    }
    // If a React component was provided (fallback local data)
    if (achievement.icon) {
      const IconComp = achievement.icon;
      return <IconComp className="w-8 h-8 text-primary-600" />;
    }
    return <Award className="w-8 h-8 text-primary-600" />;
  };

  if (loading) {
    return (
      <div className="pt-16 md:pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading about information...</p>
        </div>
      </div>
    );
  }

  // If there is an error or missing doc, we silently render with fallback data

  return (
    <>
      <Helmet>
        <title>About Me - Bird Photography Portfolio | Top 10 Gujarat Photographer</title>
        <meta name="description" content="Learn about my journey as a bird photographer in Gujarat, my achievements, equipment, and passion for capturing nature's winged wonders." />
        <meta name="keywords" content="Gujarat bird photographer, wildlife photography, birding workshops, about bird photographer, Gujarat photographer story, wildlife photography journey, bird photography experience" />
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
                My <span className="text-primary-200">Story</span>
              </h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                A journey through Gujarat's avian wonders, one photograph at a time
              </p>
            </motion.div>
          </div>
        </section>

        {/* Personal Story Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                  The <span className="gradient-text">Journey</span> Begins
                </h2>
                {dataToShow.personalStory.content.map((paragraph, index) => (
                  <p key={index} className="text-lg text-gray-600 mb-6">
                    {paragraph}
                  </p>
                ))}
                <blockquote className="border-l-4 border-primary-500 pl-6 my-8">
                  <p className="text-xl italic text-gray-700">
                    "{dataToShow.personalStory.quote}"
                  </p>
                </blockquote>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src={dataToShow.personalStory.image}
                  alt="Photographer in the field"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                My <span className="gradient-text">Achievements</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Recognition and milestones that mark my journey in bird photography
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {dataToShow.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center bg-white p-6 rounded-2xl shadow-lg"
                >
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    {getAchievementIcon(achievement)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Equipment Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                My <span className="gradient-text">Equipment</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Professional gear that helps me capture the perfect shot every time
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dataToShow.equipment.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-4 rounded-xl"
                >
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.type}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                My <span className="gradient-text">Skills</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Expertise developed through years of dedicated practice and field experience
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto space-y-6">
              {dataToShow.skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-2xl shadow-lg"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-gray-900">{skill.name}</h3>
                    <span className="text-primary-600 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        {Array.isArray(dataToShow.certifications) && dataToShow.certifications.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Professional <span className="gradient-text">Certifications</span>
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Recognitions and credentials that reflect ongoing commitment to excellence
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dataToShow.certifications.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-gray-50 p-6 rounded-xl shadow"
                  >
                    <h3 className="font-semibold text-gray-900">{cert.title}</h3>
                    {cert.issuer && (
                      <p className="text-sm text-gray-600 mt-1">{cert.issuer}</p>
                    )}
                    {cert.year && (
                      <p className="text-xs text-gray-500 mt-1">{cert.year}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonials (About page specific) */}
        {Array.isArray(dataToShow.testimonials) && dataToShow.testimonials.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Client <span className="gradient-text">Testimonials</span>
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {dataToShow.testimonials.map((t, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-gray-50 p-6 rounded-2xl shadow"
                  >
                    <div className="flex items-center space-x-1 mb-3">
                      {Array.from({ length: Math.max(0, Math.min(5, t.rating || 5)) }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 italic mb-4">"{t.content}"</p>
                    <div>
                      <h4 className="font-semibold text-gray-900">{t.name}</h4>
                      {t.role && <p className="text-sm text-gray-500">{t.role}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Download CV CTA removed per request */}
        {/* Awards Gallery */}
        {Array.isArray(dataToShow.awards) && dataToShow.awards.length > 0 && (
          <section className="section-padding bg-gray-50">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Awards <span className="gradient-text">Gallery</span>
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {dataToShow.awards.map((award, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl shadow overflow-hidden"
                  >
                    {award.image && (
                      <img src={award.image} alt={award.title || 'Award'} className="w-full h-48 object-cover" />
                    )}
                    <div className="p-5">
                      <h3 className="font-semibold text-gray-900">{award.title}</h3>
                      {award.year && <p className="text-sm text-gray-600">{award.year}</p>}
                      {award.description && <p className="text-gray-600 mt-2">{award.description}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Press Mentions */}
        {Array.isArray(dataToShow.press) && dataToShow.press.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                  In the <span className="gradient-text">Press</span>
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dataToShow.press.map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="block bg-gray-50 p-6 rounded-xl shadow hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    {item.outlet && <p className="text-sm text-gray-600 mt-1">{item.outlet}</p>}
                    {item.date && <p className="text-xs text-gray-500 mt-1">{item.date}</p>}
                    {item.summary && <p className="text-gray-600 mt-3">{item.summary}</p>}
                  </motion.a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        {Array.isArray(dataToShow.faqs) && dataToShow.faqs.length > 0 && (
          <section className="section-padding bg-gray-50">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Frequently Asked <span className="gradient-text">Questions</span>
                </h2>
              </motion.div>
              <div className="max-w-4xl mx-auto space-y-4">
                {dataToShow.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-xl shadow">
                    <h3 className="font-semibold text-gray-900">{faq.q}</h3>
                    <p className="text-gray-600 mt-2">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        {/* Timeline Section */}
        {Array.isArray(dataToShow.timeline) && dataToShow.timeline.length > 0 && (
          <section className="section-padding bg-gray-50">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Career <span className="gradient-text">Timeline</span>
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Key milestones that shaped my journey in bird photography
                </p>
              </motion.div>

              <div className="relative">
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gray-200 rounded-full" />
                <div className="space-y-8">
                  {dataToShow.timeline.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      viewport={{ once: true }}
                      className="relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-10"
                    >
                      <div className={`md:text-right ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        {item.year && (
                          <p className="text-sm text-primary-600 font-medium">{item.year}</p>
                        )}
                        {item.description && (
                          <p className="text-gray-600 mt-2">{item.description}</p>
                        )}
                      </div>
                      <div className={`hidden md:block ${idx % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}></div>
                      <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-1.5 w-3 h-3 bg-primary-600 rounded-full" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Partners Section */}
        {Array.isArray(dataToShow.partners) && dataToShow.partners.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                  Trusted <span className="gradient-text">Partners</span>
                </h2>
              </motion.div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
                {dataToShow.partners.map((partner, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center p-4 bg-gray-50 rounded-xl"
                  >
                    {partner.logo ? (
                      <img src={partner.logo} alt={partner.name || 'Partner'} className="h-10 object-contain" />
                    ) : (
                      <span className="text-gray-600 font-medium">{partner.name}</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                Let's <span className="text-primary-200">Connect</span>
              </h2>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                Ready to embark on a bird photography adventure? Let's create something amazing together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" className="btn-secondary text-lg px-8 py-4">
                  Get in Touch
                </a>
                <a href="/expeditions" className="btn-outline text-lg px-8 py-4">
                  Join an Expedition
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
