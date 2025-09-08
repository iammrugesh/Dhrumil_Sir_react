## Backend API (Node.js + Express + MongoDB)

Added in `server/`.

Run locally:
1. cd server && npm install
2. Create `.env` with:
```
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/bird_app
JWT_SECRET=dev_secret
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=admin123
```
3. npm run dev

Deploy (free):
- Use MongoDB Atlas (free cluster) for `MONGODB_URI`.
- Deploy to Render as a Web Service (root: server), set env vars above.
- Set `REACT_APP_API_URL` in frontend `.env` to your Render URL.

# Bird Photography Portfolio Website

A professional, elegant, and modern bird photography portfolio website for a Top 10 Gujarat photographer. Built with React, Tailwind CSS, and Firebase backend.

## 🌟 Features

### Frontend (User Side)
- **Responsive Design**: Mobile-first, fully responsive layout
- **Modern UI/UX**: Elegant design inspired by professional photography portfolios
- **SEO Optimized**: Comprehensive meta tags, Open Graph, and Twitter Cards
- **Performance**: Lazy loading, optimized images, and smooth animations
- **Pages**:
  - Home: Fullscreen hero banner with CTA buttons
  - Gallery: Grid layout with categories and lightbox modal
  - Blog: List and detailed blog posts with social sharing
  - Services: Workshops, tours, and print sales
  - About: Photographer's story and achievements
  - Contact: Contact form and social media links

### Backend (Admin Side)
- **Secure Authentication**: Firebase Authentication with email/password
- **Gallery Management**: Upload, edit, delete photos with Firebase Storage
- **Blog Management**: Create, edit, delete blog posts
- **Admin Dashboard**: Statistics and quick actions
- **Protected Routes**: Secure access to admin features

## 🛠️ Tech Stack

- **Frontend**: React 18, Tailwind CSS 3.3, Framer Motion
- **Backend**: Firebase (Firestore, Storage, Authentication)
- **Routing**: React Router DOM
- **SEO**: React Helmet Async
- **Icons**: Lucide React
- **Development**: Create React App

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Bird_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Enable Storage
   - Get your Firebase config

4. **Configure Firebase**
   - Update `src/firebase/config.js` with your Firebase configuration:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "your-sender-id",
     appId: "your-app-id"
   };
   ```

5. **Environment Variables** (Optional)
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_FIREBASE_API_KEY=your-api-key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   REACT_APP_FIREBASE_PROJECT_ID=your-project-id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   REACT_APP_FIREBASE_APP_ID=your-app-id
   ```

6. **Start Development Server**
   ```bash
   npm start
   ```

## 🔧 Configuration

### Firebase Security Rules

**Firestore Rules:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Photos collection
    match /photos/{photoId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Blogs collection
    match /blogs/{blogId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

**Storage Rules:**
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /photos/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /blog-thumbnails/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### Customization

1. **Colors**: Update `tailwind.config.js` to customize the color scheme
2. **Fonts**: Modify Google Fonts in `public/index.html`
3. **Content**: Update text content in respective component files
4. **Images**: Replace placeholder images with actual photography content

## 🚀 Deployment

### Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

5. **Deploy**
   ```bash
   firebase deploy
   ```

### Alternative Deployment Options

- **Vercel**: Connect your GitHub repository to Vercel for automatic deployments
- **Netlify**: Drag and drop the `build` folder or connect to Git
- **GitHub Pages**: Use `gh-pages` package for GitHub Pages deployment

## 📱 Admin Access

### Default Admin Credentials
- **Email**: admin@yourdomain.com
- **Password**: admin123

### Admin Routes
- `/admin/login` - Admin login page
- `/admin/dashboard` - Main admin dashboard
- `/admin/gallery` - Gallery management
- `/admin/blog` - Blog management

### Creating Admin User
1. Go to Firebase Console > Authentication
2. Add a new user with email and password
3. Use these credentials to log into the admin panel

## 🎨 Customization Guide

### Adding New Categories
1. Update categories array in `AdminGallery.js` and `AdminBlog.js`
2. Update filter options in `Gallery.js`
3. Add corresponding mock data if needed

### Modifying Styling
1. **Colors**: Edit `tailwind.config.js` color palette
2. **Components**: Modify component files in `src/components/`
3. **Global Styles**: Update `src/index.css`

### Adding New Pages
1. Create new component in `src/pages/`
2. Add route in `src/App.js`
3. Update navigation in `src/components/Navbar.js`

## 🔒 Security Considerations

1. **Firebase Rules**: Always configure proper security rules
2. **Admin Access**: Use strong passwords and consider 2FA
3. **Environment Variables**: Never commit sensitive data to version control
4. **Image Optimization**: Compress images before upload
5. **Rate Limiting**: Consider implementing rate limiting for uploads

## 📊 Performance Optimization

1. **Image Optimization**: Use WebP format and proper sizing
2. **Lazy Loading**: Images are lazy-loaded for better performance
3. **Code Splitting**: React Router provides automatic code splitting
4. **Caching**: Firebase provides automatic caching
5. **CDN**: Firebase Hosting uses global CDN

## 🐛 Troubleshooting

### Common Issues

1. **Firebase Connection Error**
   - Check Firebase config in `src/firebase/config.js`
   - Verify Firebase project settings
   - Check internet connection

2. **Upload Failures**
   - Verify Firebase Storage rules
   - Check file size limits
   - Ensure proper file format

3. **Authentication Issues**
   - Verify Firebase Authentication is enabled
   - Check admin credentials
   - Clear browser cache

4. **Build Errors**
   - Run `npm install` to ensure all dependencies
   - Check for syntax errors in components
   - Verify environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by [The Flacks Photography](https://theflacks.co.za)
- Built with React and Firebase
- Icons by Lucide React
- Animations by Framer Motion

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Note**: This is a production-ready portfolio website. Make sure to replace placeholder content, images, and Firebase configuration with your actual data before deployment.
