import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { API_URL } from '../config/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [contactContent, setContactContent] = useState(null);
  const [loadingContent, setLoadingContent] = useState(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: "info@birdlens.com",
      link: "mailto:info@birdlens.com"
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+91 98765 43210",
      link: "tel:+919876543210"
    },
    {
      icon: MapPin,
      title: "Location",
      details: "Ahmedabad, Gujarat, India",
      link: "#"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Mon - Sat: 9:00 AM - 6:00 PM",
      link: "#"
    }
  ];

  const socialLinks = [
    { icon: Instagram, name: "Instagram", url: "https://instagram.com/birdlens", color: "hover:text-pink-600" },
    { icon: Facebook, name: "Facebook", url: "https://facebook.com/birdlens", color: "hover:text-blue-600" },
    { icon: Twitter, name: "Twitter", url: "https://twitter.com/birdlens", color: "hover:text-blue-400" },
    { icon: Youtube, name: "YouTube", url: "https://youtube.com/birdlens", color: "hover:text-red-600" }
  ];

  useEffect(() => {
    const loadContact = async () => {
      try {
        const res = await fetch(`${API_URL}/content/contact`);
        if (res.ok) {
          const data = await res.json();
          setContactContent(data);
        }
      } catch (e) {
      } finally {
        setLoadingContent(false);
      }
    };
    loadContact();
  }, []);

  const iconFromName = (name) => {
    switch ((name || '').toLowerCase()) {
      case 'mail':
      case 'email':
        return Mail;
      case 'phone':
        return Phone;
      case 'mappin':
      case 'location':
        return MapPin;
      case 'clock':
      case 'hours':
        return Clock;
      case 'instagram':
        return Instagram;
      case 'facebook':
        return Facebook;
      case 'twitter':
        return Twitter;
      case 'youtube':
        return Youtube;
      default:
        return Mail;
    }
  };

  const infoItems = Array.isArray(contactContent?.info)
    ? contactContent.info.map((i) => ({
        icon: iconFromName(i.icon),
        title: i.title,
        details: i.details,
        link: i.link || '#'
      }))
    : contactInfo;

  const socials = Array.isArray(contactContent?.socials)
    ? contactContent.socials.map((s) => ({
        icon: iconFromName(s.icon),
        name: s.name,
        url: s.url,
        color: s.color || ''
      }))
    : socialLinks;

  const headerTitle = contactContent?.header?.title || 'Get in Touch';
  const headerSubtitle = contactContent?.header?.subtitle || "Ready to start your bird photography journey? Have questions about workshops, tours, or prints? I'd love to hear from you and help you capture nature's winged wonders.";
  const whatsappNumber = contactContent?.whatsappNumber || '919876543210';
  const emailAddress = contactContent?.email || 'info@birdlens.com';
  const ctaTitle = contactContent?.cta?.title || 'Ready to Start Your Journey?';
  const ctaSubtitle = contactContent?.cta?.subtitle || "Don't wait to begin your bird photography adventure. Contact me today and let's create something beautiful together.";
  const whatsappText = contactContent?.cta?.whatsappText || "Hi! I'm interested in your bird photography services.";
  const whatsappLabel = contactContent?.cta?.whatsappLabel || 'WhatsApp Now';
  const emailLabel = contactContent?.cta?.emailLabel || 'Send Email';

  return (
    <>
      <Helmet>
        <title>Contact - Bird Photography Portfolio | Top 10 Gujarat Photographer</title>
        <meta name="description" content="Get in touch for bird photography workshops, guided tours, or fine art prints. Contact a Top 10 Gujarat photographer for professional services." />
        <meta name="keywords" content="Gujarat bird photographer, wildlife photography, birding workshops, contact bird photographer, Gujarat photography services, bird photography workshops, guided tours" />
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
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">{headerTitle}</h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">{headerSubtitle}</p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                  Send a <span className="gradient-text">Message</span>
                </h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and I'll get back to you within 24 hours. Whether you're interested 
                  in workshops, tours, prints, or just want to say hello, I'm here to help.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200 resize-none"
                      placeholder="Tell me about your photography interests, questions, or how I can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary inline-flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg"
                    >
                      Thank you! Your message has been sent successfully. I'll get back to you within 24 hours.
                    </motion.div>
                  )}
                </form>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                  Contact <span className="gradient-text">Information</span>
                </h2>
                <p className="text-gray-600 mb-8">
                  Prefer to reach out directly? Here are all the ways you can get in touch with me.
                </p>

                <div className="space-y-6">
                  {infoItems.map((info, index) => (
                    <motion.a
                      key={index}
                      href={info.link}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                    >
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{info.title}</h3>
                        <p className="text-gray-600">{info.details}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* WhatsApp Quick Contact */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="mt-8"
                >
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 bg-green-500 text-white px-6 py-4 rounded-lg hover:bg-green-600 transition-colors duration-200"
                  >
                    <MessageCircle className="w-6 h-6" />
                    <div>
                      <h3 className="font-semibold">Quick WhatsApp Chat</h3>
                      <p className="text-sm text-green-100">Get instant responses to your questions</p>
                    </div>
                  </a>
                </motion.div>

                {/* Social Media */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="mt-8"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Follow My Work</h3>
                  <div className="flex space-x-4">
                    {socials.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 transition-colors duration-200 ${social.color}`}
                      >
                        <social.icon className="w-6 h-6" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Find answers to common questions about my photography services and workshops.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">What equipment do I need for workshops?</h3>
                <p className="text-gray-600">
                  While having your own camera is ideal, I can provide equipment recommendations and some gear 
                  for beginners. The most important thing is your enthusiasm to learn!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">How far in advance should I book?</h3>
                <p className="text-gray-600">
                  I recommend booking workshops and tours at least 2-3 weeks in advance, especially during 
                  peak birding seasons (winter months). Custom services may require more notice.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Do you offer group discounts?</h3>
                <p className="text-gray-600">
                  Yes! I offer special rates for groups of 4 or more people. This is perfect for families, 
                  friends, or photography clubs. Contact me for group pricing details.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">What if the weather is bad?</h3>
                <p className="text-gray-600">
                  I monitor weather conditions closely and will reschedule outdoor sessions if conditions 
                  are unfavorable. Your safety and the quality of your experience are my top priorities.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{ctaTitle}</h2>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">{ctaSubtitle}</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary bg-green-500 hover:bg-green-600 inline-flex items-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{whatsappLabel}</span>
                </a>
                <a href={`mailto:${emailAddress}`} className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
                  {emailLabel}
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
