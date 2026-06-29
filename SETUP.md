# 🚀 Quick Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- Firebase project with Realtime Database enabled

## Quick Start

### 1. Install Dependencies
```bash
# Install all dependencies (backend + frontend)
npm run install:all
```

### 2. Firebase Configuration

#### Backend Setup
1. Go to Firebase Console → Project Settings → Service Accounts
2. Generate a new private key
3. Download the JSON file and rename it to `serviceAccountKey.json`
4. Place it in the `backend/` directory

#### Frontend Setup
1. Update `frontend/src/firebase.js` with your Firebase config
2. Create `frontend/.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Servers

#### Option 1: Use the startup script
```bash
# Windows
start-dev.bat

# Linux/Mac
./start-dev.sh
```

#### Option 2: Manual start
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

#### Option 3: Use root package.json
```bash
npm run dev
```

### 4. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health

## 🔧 Environment Files

### Backend (.env)
**IMPORTANT:** Create `backend/.env` file with these contents:
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
NODE_ENV=development
```

### Frontend (.env)
**IMPORTANT:** Create `frontend/.env` file with these contents:
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=your-project-id
```

**Note:** Copy from `backend/env.example` and `frontend/env.example` files and rename to `.env`

## 🧪 Testing

### Test Backend Only
```bash
cd backend
node test-server.js
```
Visit: http://localhost:5000/api/health

### Test Frontend
1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open: http://localhost:5173

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   - Change PORT in backend/.env
   - Or kill process using port 5000

2. **Firebase connection error**
   - Check serviceAccountKey.json is in backend/
   - Verify Firebase config in frontend/src/firebase.js

3. **CORS errors**
   - Ensure backend is running on port 5000
   - Check VITE_API_URL in frontend/.env

4. **Module not found**
   - Run `npm install` in both backend/ and frontend/
   - Delete node_modules and package-lock.json, then reinstall

## 📱 Usage

1. **Sign Up**: Create account at http://localhost:5173/signup
2. **Login**: Sign in at http://localhost:5173/login  
3. **Dashboard**: View IoT data at http://localhost:5173/
4. **Add Test Data**: Click "Add Test Data" button to generate sample readings

## 🔒 Security Notes

- Change JWT_SECRET in production
- Use environment variables for sensitive data
- Enable Firebase security rules
- Use HTTPS in production

## 📊 Features

- ✅ User authentication (Firebase Auth)
- ✅ Real-time data storage (Firebase Realtime DB)
- ✅ Interactive dashboard with charts
- ✅ Health monitoring and alerts
- ✅ Responsive design
- ✅ Modern UI with animations

---

**Need help?** Check the full README.md for detailed documentation.