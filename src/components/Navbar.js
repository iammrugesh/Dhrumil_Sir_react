import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Camera, Instagram, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { API_URL } from '../config/api';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const [siteMeta, setSiteMeta] = useState({ logoUrl: '', brandName: '' });
  const BinocularsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="h-10 w-10 text-emerald-800" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 24V14a4 4 0 014-4h2a4 4 0 014 4v10" />
      <path d="M34 24V14a4 4 0 014-4h2a4 4 0 014 4v10" />
      <rect x="6" y="24" width="20" height="24" rx="10" />
      <rect x="38" y="24" width="20" height="24" rx="10" />
      <path d="M26 28h12M26 36h12M26 44h12" />
    </svg>
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchSiteMeta = async () => {
      try {
        const res = await fetch(`${API_URL}/content/site`);
        if (res.ok) {
          const data = await res.json();
          setSiteMeta({
            logoUrl: data.logoUrl || '',
            brandName: data.brandName || ''
          });
        }
      } catch (e) {}
    };
    fetchSiteMeta();
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Expeditions', path: '/expeditions' },
    { name: 'Wallpaper', path: '/wallpaper' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-custom shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            {siteMeta.logoUrl ? (
              <img
                src={siteMeta.logoUrl}
                alt={siteMeta.brandName || 'Logo'}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <BinocularsIcon />
            )}
            <div className="hidden sm:block">
              <h1 className="text-xl md:text-2xl font-serif font-bold text-gray-900 dark:text-white">
                {siteMeta.brandName || 'Aryan Modi'}
              </h1>
              {siteMeta.brandTagline && (
                <p className="text-xs text-gray-600 dark:text-gray-400 -mt-1">{siteMeta.brandTagline}</p>
              )}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative font-medium transition-colors duration-300 ${
                  isActive(item.path)
                    ? 'text-primary-600'
                    : 'text-gray-700 dark:text-gray-300 hover:text-primary-600'
                }`}
              >
                {item.name}
                {isActive(item.path) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-600"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <div className="flex items-center space-x-3 pr-2">
              <a
                href="https://instagram.com/birdlens_gujarat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group relative p-2 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 text-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 ring-1 ring-white/40"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/birdlens-photographer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group relative p-2 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 ring-1 ring-white/40"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-lg transition-colors duration-300 ${
                      isActive(item.path)
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 font-medium'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary-600'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="px-4 py-1 flex items-center space-x-3">
                  <a
                    href="https://instagram.com/birdlens_gujarat"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 text-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 ring-1 ring-white/10"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com/in/birdlens-photographer"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 ring-1 ring-white/10"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
                <div className="px-4 py-3">
                  <ThemeToggle />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
