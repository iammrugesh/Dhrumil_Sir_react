import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Bookmark } from 'lucide-react';
import { API_URL, mockAPI, defaultMockData } from '../config/api';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  // Mock blog data (same as in Blog.js)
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
          <li>Climate change affecting water levels</li>
          <li>Human disturbance during breeding seasons</li>
        </ul>
        
        <h2>Photography Tips for Wetland Birds</h2>
        <p>Capturing wetland birds requires special techniques:</p>
        <ul>
          <li>Use camouflage and blinds for close approaches</li>
          <li>Time your visits during low tide for better access</li>
          <li>Be patient and observe bird behavior patterns</li>
          <li>Respect breeding areas and maintain distance</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Gujarat's wetlands are a treasure trove of avian diversity. By understanding and respecting these fragile ecosystems, we can ensure they continue to support both resident and migratory birds for generations to come.</p>
      `,
      author: "Bird Lens",
      date: "2024-01-10",
      readTime: "6 min read",
      thumbnail: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Wildlife",
      tags: ["Wetlands", "Rare Birds", "Conservation", "Gujarat"]
    },
    {
      id: 3,
      title: "Seasonal Bird Migration Patterns in Gujarat",
      excerpt: "Understanding the seasonal movements of birds in Gujarat is crucial for successful photography. Learn about the best times to photograph different species and the factors that influence their migration patterns.",
      content: `
        <h2>Understanding Bird Migration</h2>
        <p>Bird migration is one of nature's most fascinating phenomena. In Gujarat, we witness both resident birds and migratory visitors throughout the year, creating unique photography opportunities in every season.</p>
        
        <h2>Winter Migration (October - March)</h2>
        <p>Winter brings the largest influx of migratory birds to Gujarat:</p>
        <ul>
          <li><strong>Waterfowl:</strong> Ducks, geese, and swans from Central Asia</li>
          <li><strong>Waders:</strong> Sandpipers, plovers, and stints from Arctic regions</li>
          <li><strong>Raptors:</strong> Eagles, harriers, and falcons from northern latitudes</li>
          <li><strong>Passerines:</strong> Warblers, flycatchers, and thrushes</li>
        </ul>
        
        <h2>Summer Breeding Season (March - June)</h2>
        <p>Summer is the breeding season for resident birds:</p>
        <ul>
          <li>Colorful courtship displays and nest building</li>
          <li>Parent birds feeding their young</li>
          <li>Territorial behavior and singing</li>
          <li>Best time for behavioral photography</li>
        </ul>
        
        <h2>Monsoon Season (July - September)</h2>
        <p>The monsoon brings unique challenges and opportunities:</p>
        <ul>
          <li>Lush green landscapes and fresh water</li>
          <li>Birds taking advantage of abundant food</li>
          <li>Challenging lighting conditions</li>
          <li>Opportunities for dramatic weather shots</li>
        </ul>
        
        <h2>Photography Planning by Season</h2>
        <p>Each season requires different approaches:</p>
        <ul>
          <li><strong>Winter:</strong> Focus on large flocks and dramatic landscapes</li>
          <li><strong>Summer:</strong> Capture intimate moments and breeding behavior</li>
          <li><strong>Monsoon:</strong> Embrace the weather for unique compositions</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Understanding seasonal patterns helps you plan your photography trips and capture the best moments. Each season offers unique opportunities to document the incredible diversity of bird life in Gujarat.</p>
      `,
      author: "Bird Lens",
      date: "2024-01-05",
      readTime: "7 min read",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      category: "Migration",
      tags: ["Migration", "Seasons", "Planning", "Behavior"]
    }
  ];

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`${API_URL}/api/blogs/${id}`);
        if (!res.ok) throw new Error('failed');
        const json = await res.json();
        const b = json.data || null;
        if (b) {
          const normalized = {
            ...b,
            id: b._id || b.id,
            thumbnail: (b.thumbnail && b.thumbnail.startsWith('/uploads')) ? `${API_URL}${b.thumbnail}` : b.thumbnail,
            date: b.publishedAt || b.createdAt,
            readTime: b.readTime || '5 min read',
            tags: b.tags || []
          };
          setBlog(normalized);
        } else {
          throw new Error('not found');
        }
        // related
        try {
          const listRes = await fetch(`${API_URL}/api/blogs`);
          const listJson = await listRes.json();
          const pool = (listJson.data || []).filter(x => String(x._id || x.id) !== String(id)).slice(0,3).map(b => ({
            ...b,
            id: b._id || b.id,
            thumbnail: (b.thumbnail && b.thumbnail.startsWith('/uploads')) ? `${API_URL}${b.thumbnail}` : b.thumbnail,
          }));
          setRelatedBlogs(pool);
        } catch {
          setRelatedBlogs([]);
        }
      } catch (e) {
        // fallback
        const stored = mockAPI.getBlogs();
        const all = stored.length ? stored : defaultMockData.blogs || mockBlogs;
        const one = all.find(b => String(b.id) === String(id));
        setBlog(one || null);
        const related = all.filter(b => String(b.id) !== String(id)).slice(0, 3);
        setRelatedBlogs(related);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = blog?.title || 'Bird Photography Blog';
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      default:
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
        <div className="container-custom py-12">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
        <div className="container-custom py-12">
          <div className="text-center">
            <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">
              Blog Post Not Found
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              The blog post you're looking for doesn't exist.
            </p>
            <Link
              to="/blog"
              className="btn-primary inline-flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title} - Bird Photography Blog | Top 10 Gujarat Photographer</title>
        <meta name="description" content={blog.excerpt} />
        <meta name="keywords" content={`Gujarat bird photographer, wildlife photography, birding workshops, ${blog.tags.join(', ')}`} />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={blog.excerpt} />
        <meta property="og:image" content={blog.thumbnail} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog.title} />
        <meta name="twitter:description" content={blog.excerpt} />
        <meta name="twitter:image" content={blog.thumbnail} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
        {/* Back Button */}
        <div className="container-custom py-6">
          <Link
            to="/blog"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>

        <div className="container-custom py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {/* Blog Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 px-3 py-1 rounded-full text-xs font-medium">
                  {blog.category}
                </span>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(blog.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {blog.readTime}
                </div>
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {blog.author}
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                {blog.title}
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                {blog.excerpt}
              </p>

              {/* Featured Image */}
              <div className="relative rounded-2xl overflow-hidden mb-8">
                <img
                  src={blog.thumbnail}
                  alt={blog.title}
                  className="w-full h-64 md:h-96 object-cover"
                />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Blog Content */}
            <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-serif prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-strong:text-primary-600 dark:prose-strong:text-primary-400 prose-ul:text-gray-700 dark:prose-ul:text-gray-300 prose-li:text-gray-700 dark:prose-li:text-gray-300">
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </div>

            {/* Share and Bookmark */}
            <div className="border-t border-gray-200 dark:border-gray-700 mt-12 pt-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">Share this post:</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleShare('facebook')}
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
                      aria-label="Share on Facebook"
                    >
                      <Facebook className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare('twitter')}
                      className="p-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors duration-300"
                      aria-label="Share on Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare('linkedin')}
                      className="p-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors duration-300"
                      aria-label="Share on LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <button
                  className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300"
                  aria-label="Bookmark this post"
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  Bookmark
                </button>
              </div>
            </div>
          </motion.div>

          {/* Related Posts */}
          {relatedBlogs.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-8">
                Related Posts
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedBlogs.map((relatedBlog) => (
                  <motion.div
                    key={relatedBlog.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <Link to={`/blog/${relatedBlog.id}`}>
                      <img
                        src={relatedBlog.thumbnail}
                        alt={relatedBlog.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-6">
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                          <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 px-2 py-1 rounded-full text-xs font-medium">
                            {relatedBlog.category}
                          </span>
                          <span>{relatedBlog.readTime}</span>
                        </div>
                        <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                          {relatedBlog.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 line-clamp-3">
                          {relatedBlog.excerpt}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogDetail;





