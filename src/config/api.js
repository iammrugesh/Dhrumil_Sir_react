// API configuration for backend integration
export const API_URL = 'https://node-nhi7.onrender.com';
// export const API_URL = 'http://localhost:3001';

// Mock data storage keys
export const STORAGE_KEYS = {
  photos: 'birdApp_photos',
  blogs: 'birdApp_blogs',
  wallpapers: 'birdApp_wallpapers',
  expeditions: 'birdApp_expeditions',
  heroSliders: 'birdApp_heroSliders',
  aboutContent: 'birdApp_aboutContent',
  socialMedia: 'birdApp_socialMedia',
  content: 'birdApp_content',
  adminAuth: 'birdApp_adminAuth'
};

// Mock authentication helper
export const authHeader = () => {
  const token = localStorage.getItem('adminToken');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

// Mock API functions that work with localStorage
const isLocalDisabled = () => {
  // Force disabling localStorage mock to ensure live backend data is used
  return true;
};

export const mockAPI = {
  // Photos
  getPhotos: () => {
    try {
      if (isLocalDisabled()) return [];
      const photos = localStorage.getItem(STORAGE_KEYS.photos);
      return photos ? JSON.parse(photos) : [];
    } catch {
      return [];
    }
  },

  savePhotos: (photos) => {
    localStorage.setItem(STORAGE_KEYS.photos, JSON.stringify(photos));
    return photos;
  },

  // Blogs
  getBlogs: () => {
    try {
      if (isLocalDisabled()) return [];
      const blogs = localStorage.getItem(STORAGE_KEYS.blogs);
      return blogs ? JSON.parse(blogs) : [];
    } catch {
      return [];
    }
  },

  saveBlogs: (blogs) => {
    localStorage.setItem(STORAGE_KEYS.blogs, JSON.stringify(blogs));
    return blogs;
  },

  // Wallpapers
  getWallpapers: () => {
    try {
      if (isLocalDisabled()) return [];
      const wallpapers = localStorage.getItem(STORAGE_KEYS.wallpapers);
      return wallpapers ? JSON.parse(wallpapers) : [];
    } catch {
      return [];
    }
  },

  saveWallpapers: (wallpapers) => {
    localStorage.setItem(STORAGE_KEYS.wallpapers, JSON.stringify(wallpapers));
    return wallpapers;
  },

  // Expeditions
  getExpeditions: () => {
    try {
      if (isLocalDisabled()) return [];
      const expeditions = localStorage.getItem(STORAGE_KEYS.expeditions);
      return expeditions ? JSON.parse(expeditions) : [];
    } catch {
      return [];
    }
  },

  saveExpeditions: (expeditions) => {
    localStorage.setItem(STORAGE_KEYS.expeditions, JSON.stringify(expeditions));
    return expeditions;
  },

  // Hero Sliders
  getHeroSliders: () => {
    try {
      if (isLocalDisabled()) return [];
      const sliders = localStorage.getItem(STORAGE_KEYS.heroSliders);
      return sliders ? JSON.parse(sliders) : [];
    } catch {
      return [];
    }
  },

  saveHeroSliders: (sliders) => {
    localStorage.setItem(STORAGE_KEYS.heroSliders, JSON.stringify(sliders));
    return sliders;
  },

  // About Content
  getAboutContent: () => {
    try {
      if (isLocalDisabled()) return [];
      const content = localStorage.getItem(STORAGE_KEYS.aboutContent);
      return content ? JSON.parse(content) : [];
    } catch {
      return [];
    }
  },

  saveAboutContent: (content) => {
    localStorage.setItem(STORAGE_KEYS.aboutContent, JSON.stringify(content));
    return content;
  },

  // Social Media
  getSocialMedia: () => {
    try {
      if (isLocalDisabled()) return [];
      const social = localStorage.getItem(STORAGE_KEYS.socialMedia);
      return social ? JSON.parse(social) : [];
    } catch {
      return [];
    }
  },

  saveSocialMedia: (social) => {
    localStorage.setItem(STORAGE_KEYS.socialMedia, JSON.stringify(social));
    return social;
  },

  // Content
  getContent: (key) => {
    try {
      if (isLocalDisabled()) return {};
      const content = localStorage.getItem(STORAGE_KEYS.content);
      const data = content ? JSON.parse(content) : {};
      return data[key] || {};
    } catch {
      return {};
    }
  },

  saveContent: (key, data) => {
    try {
      const content = localStorage.getItem(STORAGE_KEYS.content);
      const existing = content ? JSON.parse(content) : {};
      existing[key] = data;
      localStorage.setItem(STORAGE_KEYS.content, JSON.stringify(existing));
      return data;
    } catch {
      return {};
    }
  },

  // Admin Authentication
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('isAdminAuthenticated', 'true');
        localStorage.setItem('adminEmail', email);
        return { success: true, token: data.token, admin: data.admin };
      } else {
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      // Fallback to mock authentication if server is not available
      if (email === 'aryan@gmail.com' && password === 'aryan@123456') {
        const token = 'mock-jwt-token-' + Date.now();
        localStorage.setItem('adminToken', token);
        localStorage.setItem('isAdminAuthenticated', 'true');
        localStorage.setItem('adminEmail', email);
        return { success: true, token, admin: { email, name: 'Aryan Modi' } };
      }
      return { success: false, error: 'Server connection failed. Please try again.' };
    }
  },

  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('isAdminAuthenticated');
    localStorage.removeItem('adminEmail');
  },

  isAuthenticated: () => {
    return localStorage.getItem('isAdminAuthenticated') === 'true';
  }
};

// Hero Slider API functions
export const heroSliderAPI = {
  // Get all hero sliders
  getAll: async () => {
    try {
      const response = await fetch(`${API_URL}/api/hero-sliders`);
      const data = await response.json();
      if (data.success) {
        return data.data;
      }
      throw new Error(data.error || 'Failed to fetch hero sliders');
    } catch (error) {
      console.error('Error fetching hero sliders:', error);
      // Fallback to localStorage
      return mockAPI.getHeroSliders();
    }
  },

  // Get single hero slider
  getById: async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/hero-sliders/${id}`);
      const data = await response.json();
      if (data.success) {
        return data.data;
      }
      throw new Error(data.error || 'Failed to fetch hero slider');
    } catch (error) {
      console.error('Error fetching hero slider:', error);
      throw error;
    }
  },

  // Create hero slider
  create: async (sliderData, imageFile = null) => {
    try {
      const formData = new FormData();

      // Add text fields
      Object.keys(sliderData).forEach(key => {
        if (sliderData[key] !== null && sliderData[key] !== undefined) {
          formData.append(key, sliderData[key]);
        }
      });

      // Add image file if provided
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/api/hero-sliders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        return data.data;
      }
      throw new Error(data.error || 'Failed to create hero slider');
    } catch (error) {
      console.error('Error creating hero slider:', error);
      throw error;
    }
  },

  // Update hero slider
  update: async (id, sliderData, imageFile = null) => {
    try {
      const formData = new FormData();

      // Add text fields
      Object.keys(sliderData).forEach(key => {
        if (sliderData[key] !== null && sliderData[key] !== undefined) {
          formData.append(key, sliderData[key]);
        }
      });

      // Add image file if provided
      if (imageFile) {
        formData.append('image', imageFile);
      }

      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/api/hero-sliders/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        return data.data;
      }
      throw new Error(data.error || 'Failed to update hero slider');
    } catch (error) {
      console.error('Error updating hero slider:', error);
      throw error;
    }
  },

  // Delete hero slider
  delete: async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/api/hero-sliders/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        return true;
      }
      throw new Error(data.error || 'Failed to delete hero slider');
    } catch (error) {
      console.error('Error deleting hero slider:', error);
      throw error;
    }
  },

  // Reorder hero sliders
  reorder: async (sliders) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/api/hero-sliders/reorder`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ sliders })
      });

      const data = await response.json();
      if (data.success) {
        return true;
      }
      throw new Error(data.error || 'Failed to reorder hero sliders');
    } catch (error) {
      console.error('Error reordering hero sliders:', error);
      throw error;
    }
  }
};

// Default mock data
export const defaultMockData = {
  photos: [
    {
      id: '1',
      title: 'Barn Owl in Flight',
      location: 'Gir Forest, Gujarat',
      category: 'Owls',
      image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=400&q=80',
      description: 'A majestic barn owl captured during its nocturnal hunt',
      likes: 1247,
      views: 8923
    },
    {
      id: '2',
      title: 'Golden Eagle Soaring',
      location: 'Gir Forest, Gujarat',
      category: 'Eagles',
      image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=400&q=80',
      description: 'A golden eagle soaring over the landscape',
      likes: 2156,
      views: 12450
    },
    {
      id: '3',
      title: 'Common Kingfisher',
      location: 'Nalsarovar, Gujarat',
      category: 'Kingfishers',
      image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=400&q=80',
      description: 'A common kingfisher perched on a branch',
      likes: 892,
      views: 5678
    }
  ],
  blogs: [
    {
      id: '1',
      title: "The Art of Bird Photography: A Beginner's Guide",
      excerpt: 'Essential techniques and equipment for stunning bird photographs.',
      content: '<h2>Introduction</h2><p>Bird photography is challenging yet rewarding...</p>',
      author: 'Aryan Modi',
      date: '2024-01-15',
      readTime: '8 min read',
      thumbnail: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=80',
      category: 'Photography Tips',
      tags: ['Bird Photography', 'Beginner Guide', 'Equipment', 'Techniques']
    },
    {
      id: '2',
      title: "Rare Bird Species Found in Gujarat's Wetlands",
      excerpt: "Explore the rare and beautiful birds of Gujarat's wetlands.",
      content: "<h2>Wetland Wonders</h2><p>Gujarat's wetlands support hundreds of species...</p>",
      author: 'Aryan Modi',
      date: '2024-01-10',
      readTime: '6 min read',
      thumbnail: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
      category: 'Wildlife',
      tags: ['Wetlands', 'Sarus Crane', 'Migration', 'Conservation']
    }
  ],
  wallpapers: [
    {
      id: '1',
      title: 'Golden Eagle in Flight',
      description: 'Majestic golden eagle soaring over the mountains',
      image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=2000&q=80',
      thumbnail: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=400&q=80',
      category: 'Eagles',
      resolution: '4K',
      downloads: 1247,
      likes: 8923,
      tags: ['eagle', 'flight', 'wildlife', 'mountains']
    }
  ],
  expeditions: [
    {
      id: '1',
      title: 'Gir Forest Bird Watching Tour',
      description: 'Explore the diverse bird species in Gir Forest with expert guidance.',
      price: '₹2,500',
      duration: '1 Day',
      maxParticipants: 8,
      features: ['Expert Guide', 'Transportation', 'Lunch', 'Binoculars'],
      image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
      category: 'Forest Tours',
      rating: 4.8,
      reviews: 24
    }
  ],
  heroSliders: [
    {
      id: '1',
      title: 'Capturing Nature\'s',
      subtitle: 'Professional bird photography that tells the story of Gujarat\'s diverse avian life',
      image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=2000&q=80',
      link: '/gallery',
      order: 1,
      isActive: true
    }
  ],
  aboutContent: [
    {
      id: '1',
      section: 'personalStory',
      title: 'The Journey Begins',
      content: 'My love for bird photography began in the lush wetlands of Gujarat, where I first encountered the majestic Sarus Crane. Over the past decade, I\'ve dedicated myself to capturing the incredible diversity of bird life that calls Gujarat home.',
      images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80'],
      order: 1
    }
  ],
  socialMedia: [
    {
      id: '1',
      platform: 'Instagram',
      url: 'https://instagram.com/aryanmodi',
      icon: 'instagram',
      isActive: true
    },
    {
      id: '2',
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/aryanmodi',
      icon: 'linkedin',
      isActive: true
    }
  ],
  content: {
    homeHero: {
      image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=2000&q=80',
      headingLine1: "Capturing Nature's",
      headingEmphasis: 'Winged Wonders',
      subtitle: "Professional bird photography that tells the story of Gujarat's diverse avian life, from majestic eagles to delicate hummingbirds"
    },
    site: {
      brandName: 'Aryan Modi',
      brandTagline: 'Young Birder',
      logoUrl: ''
    }
  }
};
