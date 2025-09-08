import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Instagram, Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { API_URL } from '../config/api';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [siteMeta, setSiteMeta] = useState({ logoUrl: '', brandName: '', brandTagline: '' });

  useEffect(() => {
    const fetchSiteMeta = async () => {
      try {
        const res = await fetch(`${API_URL}/content/site`);
        if (res.ok) {
          const data = await res.json();
          if (data) {
            setSiteMeta({
              logoUrl: data.logoUrl || '',
              brandName: data.brandName || '',
              brandTagline: data.brandTagline || ''
            });
          }
        }
      } catch {}
    };
    fetchSiteMeta();
  }, []);

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/birdlens_gujarat', color: 'hover:text-pink-600' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/birdlens-photographer', color: 'hover:text-blue-600' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/birdlens.gujarat', color: 'hover:text-blue-500' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/birdlens_gujarat', color: 'hover:text-blue-400' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Expeditions', path: '/expeditions' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {siteMeta.logoUrl ? (
                <img src={siteMeta.logoUrl} alt={siteMeta.brandName || 'Logo'} className="h-10 w-auto object-contain rounded-md" />
              ) : (
                <div className="p-2 bg-primary-600 rounded-lg">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              )}
              <div>
                <h3 className="text-xl font-serif font-bold">{siteMeta.brandName || 'Aryan Modi'}</h3>
                {siteMeta.brandTagline && (
                  <p className="text-sm text-gray-400">{siteMeta.brandTagline}</p>
                )}
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Capturing the beauty of avian life in Gujarat and beyond. Professional bird photography 
              that tells stories through the lens of nature's most magnificent creatures.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 bg-gray-800 rounded-lg transition-colors duration-300 ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <a
                  href="mailto:contact@birdlens.com"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                >
                  contact@birdlens.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <a
                  href="tel:+919876543210"
                  className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-0.5" />
                <span className="text-gray-300">
                  Gujarat, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Bird Lens Photography. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-primary-400 transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

