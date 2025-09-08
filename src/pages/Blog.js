import React, { useState, useEffect, useMemo } from 'react';
import SubscribeForm from '../components/SubscribeForm';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowRight, Tag } from 'lucide-react';
import { API_URL, mockAPI, defaultMockData } from '../config/api';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock blog data
  const mockBlogs = [
    {
      id: 1,
      title: "The Art of Bird Photography: A Beginner's Guide",
      excerpt: "Discover the essential techniques and equipment needed to capture stunning bird photographs. From understanding bird behavior to mastering camera settings, this comprehensive guide will help you start your journey in avian photography.",
      content: `
        <h2>Introduction to Bird Photography</h2>
        <p>Bird photography is one of the most challenging yet rewarding forms of wildlife photography. It requires patience, technical skill, and a deep understanding of avian behavior. In this comprehensive guide, I'll share the knowledge I've gained over a decade of photographing birds in Gujarat and beyond.</p>
        
        <h2>Essential Equipment</h2>
        <p>Your choice of equipment can make or break your bird photography experience. Here's what you'll need:</p>
        <ul>
          <li><strong>Camera:</strong> A DSLR or mirrorless camera with fast autofocus</li>
          <li><strong>Lens:</strong> A telephoto lens (300mm or longer) for close-up shots</li>
          <li><strong>Tripod:</strong> Essential for stability, especially with heavy lenses</li>
          <li><strong>Gimbal Head:</strong> For smooth panning and tracking</li>
        </ul>
        
        <h2>Understanding Bird Behavior</h2>
        <p>Successful bird photography starts with understanding your subjects. Birds have predictable patterns:</p>
        <ul>
          <li>Early morning and late afternoon are prime feeding times</li>
          <li>Birds are most active during breeding seasons</li>
          <li>Weather conditions affect bird activity</li>
          <li>Habitat preferences vary by species</li>
        </ul>
        
        <h2>Camera Settings for Bird Photography</h2>
        <p>Mastering your camera settings is crucial:</p>
        <ul>
          <li><strong>Aperture:</strong> Use f/4 to f/8 for good depth of field</li>
          <li><strong>Shutter Speed:</strong> 1/1000s or faster for flying birds</li>
          <li><strong>ISO:</strong> Start at 400, adjust based on lighting</li>
          <li><strong>Focus Mode:</strong> Continuous autofocus for moving subjects</li>
        </ul>
        
        <h2>Composition Techniques</h2>
        <p>Great bird photography goes beyond technical perfection:</p>
        <ul>
          <li>Use the rule of thirds for balanced compositions</li>
          <li>Include the bird's environment for context</li>
          <li>Capture birds in action for dynamic shots</li>
          <li>Pay attention to background and lighting</li>
        </ul>
        
        <h2>Best Locations in Gujarat</h2>
        <p>Gujarat offers incredible bird photography opportunities:</p>
        <ul>
          <li><strong>Nalsarovar:</strong> Famous for waterbirds and migratory species</li>
          <li><strong>Gir Forest:</strong> Home to raptors and forest birds</li>
          <li><strong>Rann of Kutch:</strong> Unique desert bird species</li>
          <li><strong>Thol Lake:</strong> Excellent for wetland birds</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Bird photography is a journey of continuous learning. Start with common species, practice regularly, and don't get discouraged by initial challenges. Remember, every great bird photographer started as a beginner.</p>
      `,
      author: "Bird Lens",
      date: "2024-01-15",
      readTime: "8 min read",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Photography Tips",
      tags: ["Bird Photography", "Beginner Guide", "Equipment", "Techniques"]
    },
    {
      id: 2,
      title: "Rare Bird Species Found in Gujarat's Wetlands",
      excerpt: "Explore the diverse avian life that calls Gujarat's wetlands home. From the majestic Sarus Crane to the elusive Indian Skimmer, discover the rare and beautiful birds that make this region a birdwatcher's paradise.",
      content: `
        <h2>Gujarat's Wetland Wonders</h2>
        <p>Gujarat's wetlands are among the most important bird habitats in India, supporting hundreds of species throughout the year. These ecosystems provide crucial breeding, feeding, and resting grounds for both resident and migratory birds.</p>
        
        <h2>The Majestic Sarus Crane</h2>
        <p>The Sarus Crane (Grus antigone) is the world's tallest flying bird and a symbol of Gujarat's wetland conservation success. These elegant birds can be found in pairs or small family groups, performing their famous courtship dances during breeding season.</p>
        
        <h2>Rare Migratory Visitors</h2>
        <p>Every winter, Gujarat's wetlands welcome thousands of migratory birds from as far as Siberia and Central Asia. Some of the rarest visitors include:</p>
        <ul>
          <li><strong>Demoiselle Crane:</strong> Graceful visitors from Central Asia</li>
          <li><strong>Common Crane:</strong> Large flocks from Siberia</li>
          <li><strong>Greater Flamingo:</strong> Pink spectacles in coastal areas</li>
          <li><strong>Painted Stork:</strong> Colorful residents of freshwater wetlands</li>
        </ul>
        
        <h2>Conservation Challenges</h2>
        <p>Despite their importance, Gujarat's wetlands face several threats:</p>
        <ul>
          <li>Habitat loss due to development</li>
          <li>Water pollution from agricultural runoff</li>
          <li>Disturbance from human activities</li>
          <li>Climate change affecting migration patterns</li>
        </ul>
        
        <h2>Photography Opportunities</h2>
        <p>Wetland photography offers unique challenges and rewards:</p>
        <ul>
          <li>Early morning light creates magical reflections</li>
          <li>Water provides natural backgrounds</li>
          <li>Birds are often more approachable near water</li>
          <li>Dramatic weather conditions add atmosphere</li>
        </ul>
      `,
      author: "Bird Lens",
      date: "2024-01-10",
      readTime: "6 min read",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Wildlife",
      tags: ["Wetlands", "Sarus Crane", "Migration", "Conservation"]
    },
    {
      id: 3,
      title: "Seasonal Bird Photography: What to Expect Each Month",
      excerpt: "Plan your bird photography adventures with this month-by-month guide to Gujarat's avian calendar. Learn when to find specific species and how to adapt your techniques to different seasons.",
      content: `
        <h2>Understanding Seasonal Patterns</h2>
        <p>Bird photography success depends heavily on timing. Understanding seasonal patterns helps you plan trips and capture specific behaviors at their peak.</p>
        
        <h2>Winter (December - February)</h2>
        <p>Winter brings the most diverse bird population to Gujarat:</p>
        <ul>
          <li><strong>Migratory Waterbirds:</strong> Flamingos, cranes, and ducks arrive</li>
          <li><strong>Raptors:</strong> Eagles and hawks are more visible</li>
          <li><strong>Best Locations:</strong> Nalsarovar, Thol Lake, coastal areas</li>
          <li><strong>Photography Tips:</strong> Focus on large flocks and dramatic lighting</li>
        </ul>
        
        <h2>Spring (March - May)</h2>
        <p>Spring is breeding season for many resident birds:</p>
        <ul>
          <li><strong>Courtship Displays:</strong> Peafowl, cranes, and waterfowl</li>
          <li><strong>Nesting Activity:</strong> Great opportunities for behavior shots</li>
          <li><strong>Best Locations:</strong> Gir Forest, rural areas</li>
          <li><strong>Photography Tips:</strong> Be patient and respectful of nesting birds</li>
        </ul>
        
        <h2>Monsoon (June - September)</h2>
        <p>Monsoon brings unique challenges and opportunities:</p>
        <ul>
          <li><strong>Lush Landscapes:</strong> Beautiful green backgrounds</li>
          <li><strong>Frog-eating Birds:</strong> Herons and egrets are active</li>
          <li><strong>Best Locations:</strong> Wetlands and forest edges</li>
          <li><strong>Photography Tips:</strong> Protect equipment from rain, use dramatic lighting</li>
        </ul>
        
        <h2>Autumn (October - November)</h2>
        <p>Autumn marks the beginning of migration season:</p>
        <ul>
          <li><strong>Departing Migrants:</strong> Last chances to photograph summer visitors</li>
          <li><strong>Arriving Winter Birds:</strong> Early migrants start appearing</li>
          <li><strong>Best Locations:</strong> All major wetlands</li>
          <li><strong>Photography Tips:</strong> Focus on flight shots and group behavior</li>
        </ul>
        
        <h2>Equipment Considerations by Season</h2>
        <p>Different seasons require different approaches:</p>
        <ul>
          <li><strong>Winter:</strong> Cold weather protection for equipment</li>
          <li><strong>Monsoon:</strong> Waterproof gear and lens protection</li>
          <li><strong>Summer:</strong> Heat management and dust protection</li>
          <li><strong>All Seasons:</strong> Proper clothing and comfort gear</li>
        </ul>
      `,
      author: "Bird Lens",
      date: "2024-01-05",
      readTime: "7 min read",
      thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Seasonal Guide",
      tags: ["Seasonal Photography", "Migration", "Breeding", "Weather"]
    }
  ];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_URL}/api/blogs`);
        if (!res.ok) throw new Error('failed');
        const json = await res.json();
        const apiBlogs = (json.data || []).map(b => ({
          ...b,
          id: b._id || b.id,
          thumbnail: (b.thumbnail && b.thumbnail.startsWith('/uploads')) ? `${API_URL}${b.thumbnail}` : b.thumbnail,
          date: b.publishedAt || b.createdAt,
          readTime: b.readTime || '5 min read',
          tags: b.tags || []
        }));
        setBlogs(apiBlogs);
      } catch (e) {
        const storedBlogs = mockAPI.getBlogs();
        const data = storedBlogs.length > 0 ? storedBlogs : defaultMockData.blogs;
        setBlogs(data);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(blogs.map(b => b.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [blogs]);

  const tags = useMemo(() => {
    const set = new Set();
    blogs.forEach(b => (b.tags || []).forEach(t => t && set.add(t)));
    return ['All', ...Array.from(set)];
  }, [blogs]);

  const filtered = useMemo(() => {
    return blogs.filter(b => {
      const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
      const matchesTag = selectedTag === 'All' || (b.tags || []).includes(selectedTag);
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch = !q ||
        (b.title || '').toLowerCase().includes(q) ||
        (b.excerpt || '').toLowerCase().includes(q) ||
        (b.author || '').toLowerCase().includes(q);
      return matchesCategory && matchesTag && matchesSearch;
    });
  }, [blogs, selectedCategory, selectedTag, searchTerm]);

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Blog - Bird Photography News & Tips | Top 10 Gujarat Photographer</title>
        <meta name="description" content="Read the latest bird photography tips, wildlife stories, and conservation news from a Top 10 Gujarat photographer. Expert insights and behind-the-scenes stories." />
        <meta name="keywords" content="Gujarat bird photographer, wildlife photography, birding workshops, bird photography blog, wildlife photography tips, Gujarat birding, photography tutorials, conservation news" />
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
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                Photography <span className="text-primary-200">Blog</span>
              </h1>
              <p className="text-xl text-primary-100 max-w-3xl mx-auto">
                Insights, tips, and stories from the field. Discover the art and science of bird photography 
                through expert guidance and real-world experiences.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search by title, excerpt, author..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {tags.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {filtered.map((blog) => (
                <motion.article
                  key={blog.id}
                  variants={itemVariants}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Blog Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={blog.thumbnail}
                      alt={blog.title}
                      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {blog.category}
                      </span>
                    </div>
                  </div>

                  {/* Blog Content */}
                  <div className="p-8">
                    {/* Meta Information */}
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(blog.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{blog.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{blog.readTime}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4 hover:text-primary-600 transition-colors duration-200">
                      <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                    </h2>

                    {/* Excerpt */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {blog.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {blog.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="flex items-center space-x-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm"
                        >
                          <Tag className="w-3 h-3" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    {/* Read More Button */}
                    <Link
                      to={`/blog/${blog.id}`}
                      className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-16 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white text-center"
            >
              <h3 className="text-2xl font-serif font-bold mb-4">
                Stay Updated with Bird Photography Tips
              </h3>
              <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
                Subscribe to our newsletter for the latest photography tips, wildlife stories, and exclusive 
                behind-the-scenes content from the field.
              </p>
              <SubscribeForm />
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;
