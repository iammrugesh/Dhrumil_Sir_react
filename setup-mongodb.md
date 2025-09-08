# MongoDB Compass Setup Guide for Bird App

## 🗄️ **Step-by-Step MongoDB Setup**

### **1. Install MongoDB Community Server**

1. **Download MongoDB**:
   - Go to: https://www.mongodb.com/try/download/community
   - Select "Windows" and download the MSI installer
   - Run the installer as Administrator

2. **Installation Options**:
   - Choose "Complete" installation
   - ✅ Install MongoDB Compass (GUI tool)
   - ✅ Install MongoDB as a Service
   - ✅ Run service as Network Service user
   - ✅ Install MongoDB Compass

### **2. Start MongoDB Service**

After installation, start MongoDB service:

**Option A: Using Services (Recommended)**
1. Press `Win + R`, type `services.msc`
2. Find "MongoDB" service
3. Right-click → Start (if not already running)

**Option B: Using Command Prompt (as Administrator)**
```cmd
net start MongoDB
```

**Option C: Manual Start**
```cmd
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath="C:\data\db"
```

### **3. Connect with MongoDB Compass**

1. **Open MongoDB Compass**
2. **Connection String**: `mongodb://127.0.0.1:27017`
3. **Click "Connect"**

### **4. Create Database and Collections**

In MongoDB Compass:

1. **Create Database**:
   - Click "Create Database"
   - Database Name: `bird_app`
   - Collection Name: `herosliders`

2. **Create Collections**:
   - `herosliders` - For hero slider images
   - `admins` - For admin users
   - `blogs` - For blog posts (optional)
   - `photos` - For gallery photos (optional)

### **5. Test Connection**

Run this command to test MongoDB connection:
```bash
cd server
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://127.0.0.1:27017/bird_app').then(() => console.log('✅ MongoDB Connected!')).catch(err => console.log('❌ Connection failed:', err.message))"
```

### **6. Initialize Admin User**

After MongoDB is running, initialize the admin user:

```bash
curl -X POST http://localhost:3001/auth/init-admin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "aryan@gmail.com",
    "password": "aryan@123456",
    "name": "Aryan Modi"
  }'
```

### **7. Start Your Applications**

**Terminal 1 - Backend Server**:
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend App**:
```bash
npm start
```

## 🔧 **Troubleshooting**

### **Common Issues:**

1. **"MongoDB service not found"**:
   - Reinstall MongoDB with "Install as Service" option
   - Run installer as Administrator

2. **"Connection refused"**:
   - Check if MongoDB service is running
   - Verify port 27017 is not blocked by firewall

3. **"Access denied"**:
   - Run command prompt as Administrator
   - Check MongoDB service permissions

### **Verify Installation:**

1. **Check MongoDB Version**:
   ```cmd
   mongod --version
   ```

2. **Check Service Status**:
   ```cmd
   sc query MongoDB
   ```

3. **Test Connection**:
   ```cmd
   mongo mongodb://127.0.0.1:27017/bird_app
   ```

## 📊 **MongoDB Compass Features**

Once connected, you can:

- **View Collections**: See all your data in a visual format
- **Query Data**: Run MongoDB queries with a GUI
- **Index Management**: Create and manage database indexes
- **Performance Monitoring**: Monitor database performance
- **Data Import/Export**: Import/export data easily

## 🎯 **Next Steps**

1. Install MongoDB Community Server
2. Start MongoDB service
3. Open MongoDB Compass and connect
4. Create `bird_app` database
5. Start your Bird app server
6. Initialize admin user
7. Start using Hero Slider management!

## 📞 **Need Help?**

If you encounter any issues:
1. Check MongoDB service is running
2. Verify connection string in server/.env
3. Check firewall settings
4. Ensure you're running commands as Administrator
