# 🏥 Smart Gateway IoT Healthcare Dashboard

A comprehensive IoT healthcare monitoring system built with React, Node.js, Firebase, and ESP32. This application provides real-time monitoring of vital signs including heart rate, SpO2, and temperature with **end-to-end AES-256 encryption**, secure authentication, and data visualization.

## 🚀 Features

### 🔒 Security & Encryption
- **AES-256-CBC Encryption**: Military-grade encryption on ESP32 device
- **SHA-256 Integrity Verification**: Data tampering detection
- **End-to-End Encryption**: Data encrypted from sensor to dashboard
- **Secure Authentication**: Firebase Authentication with email/password
- **Hardware Acceleration**: ESP32 mbedtls for fast encryption

### 📊 Real-time Monitoring
- **Live Sensor Data**: Heart Rate, SpO2, and Temperature monitoring
- **Interactive Dashboard**: Beautiful charts with real-time updates
- **Health Alerts**: Automatic detection of abnormal vital signs
- **Security Indicators**: Visual verification of encryption status
- **ESP32 Integration**: Direct hardware sensor integration

### 🎨 User Experience
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS and Framer Motion
- **Cloudflare-inspired Design**: Professional, clean interface
- **Real-time Charts**: Smooth animations and data visualization
- **Security Badges**: Encryption and integrity verification indicators

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library for data visualization
- **Firebase SDK** - Authentication and real-time database
- **React Router** - Client-side routing
- **CryptoJS** - AES-256 decryption and SHA-256 verification

### Hardware (ESP32)
- **ESP32 DevKit** - Microcontroller with WiFi
- **MAX30100** - Pulse oximeter sensor (Heart Rate & SpO2)
- **DHT11** - Temperature & humidity sensor
- **Arduino IDE** - Development environment
- **mbedtls** - Hardware-accelerated encryption library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Firebase Admin SDK** - Server-side Firebase integration
- **CORS** - Cross-origin resource sharing
- **JWT** - JSON Web Tokens for authentication

### Database
- **Firebase Realtime Database** - Real-time data synchronization
- **Firebase Authentication** - User management

### Security
- **AES-256-CBC** - Symmetric encryption algorithm
- **SHA-256** - Cryptographic hash function
- **Base64 Encoding** - Data encoding for transmission

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- Firebase project with Realtime Database enabled

## 🔧 Setup Instructions

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Smart_Gateway-iot
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing one
3. Enable Authentication (Email/Password)
4. Enable Realtime Database
5. Get your Firebase configuration

### 3. Backend Setup

```bash
cd backend
npm install
```

#### Environment Configuration
Create a `.env` file in the backend directory:
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_here
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
NODE_ENV=development
```

#### Service Account Key
1. Go to Firebase Console → Project Settings → Service Accounts
2. Generate a new private key
3. Download the JSON file
4. Rename it to `serviceAccountKey.json` and place it in the backend directory

### 4. Frontend Setup

```bash
cd frontend
npm install
```

#### Environment Configuration
Create a `.env` file in the frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=your-project-id
```

#### Firebase Configuration
Update `frontend/src/firebase.js` with your Firebase configuration:
```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com",
  projectId: "your-project-id",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

#### Install Encryption Library
```bash
npm install crypto-js
```

### 5. ESP32 Hardware Setup (Optional - For Real Sensor Data)

**🚀 Quick Start:** See `QUICK_START_ENCRYPTION.md` for 10-minute setup

**📚 Detailed Guide:** See `ENCRYPTION_INTEGRATION_GUIDE.md` for complete setup

**Hardware Required:**
- ESP32 DevKit
- MAX30100 Pulse Oximeter Sensor
- DHT11 Temperature Sensor
- Breadboard and jumper wires

**Software Required:**
- Arduino IDE with ESP32 board support
- Required Arduino libraries (see `esp32/LIBRARIES_SETUP.md`)

**Quick Steps:**
1. Install Arduino IDE and ESP32 board package
2. Install required libraries (Firebase, MAX30100, DHT)
3. Connect sensors to ESP32 (see wiring diagram in guide)
4. Update WiFi and Firebase credentials in `esp32/esp32_encrypted_iot.ino`
5. **IMPORTANT:** Ensure AES encryption key matches between ESP32 and frontend
6. Upload code to ESP32
7. Monitor Serial output (115200 baud) to verify encryption

**Key Files:**
- `esp32/esp32_encrypted_iot.ino` - Main ESP32 code with AES-256 encryption
- `frontend/src/utils/encryption.js` - Frontend decryption utilities
- `ENCRYPTION_INTEGRATION_GUIDE.md` - Complete integration guide
- `TESTING_PROTOCOL.md` - Comprehensive testing procedures

## 🚀 Running the Application

### Development Mode

1. **Start the Backend Server**
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
```bash
cd frontend
npm run dev
```
The frontend will run on `http://localhost:5173`

### Production Mode

1. **Build the Frontend**
```bash
cd frontend
npm run build
```

2. **Start the Backend**
```bash
cd backend
npm start
```

## 📱 Usage

1. **Sign Up**: Create a new account with email and password
2. **Login**: Sign in with your credentials
3. **Dashboard**: View your IoT sensor data
4. **Add Test Data**: Click "Add Test Data" to generate sample readings
5. **Monitor**: Watch real-time charts and health alerts

## 🔒 Security Features

### End-to-End Encryption
- **AES-256-CBC** encryption on ESP32 device
- Data encrypted **before** transmission
- **SHA-256** hash for integrity verification
- Hardware-accelerated encryption (mbedtls)
- Tamper detection and security warnings

### Authentication & Authorization
- Firebase Authentication for secure user management
- JWT tokens for API authentication
- CORS protection
- Input validation and sanitization
- Secure Firebase database rules

### Data Protection
- Encrypted data stored in Firebase
- Only authorized dashboard can decrypt
- Base64 encoding for safe transmission
- Integrity verification on every reading
- Security status indicators in UI

## 📊 Data Structure

### User Profile
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "createdAt": 1234567890,
  "lastLogin": 1234567890
}
```

### Encrypted Sensor Reading (Firebase)
```json
{
  "encryptedData": "U2FsdGVkX1+vupppZc8Q7w...",
  "dataHash": "3d4f2a1b8c9e7f6a5b4c3d2e1f0a...",
  "timestamp": "1234567890",
  "deviceId": "ESP32_HEALTH_001",
  "counter": 1,
  "encrypted": true
}
```

### Decrypted Sensor Reading (Dashboard)
```json
{
  "heartRate": 75,
  "spo2": 98,
  "temperature": 36.5,
  "timestamp": "1234567890",
  "deviceId": "ESP32_HEALTH_001",
  "encrypted": true,
  "decrypted": true,
  "integrityValid": true
}
```

## 🎨 UI Components

- **Landing Page**: Cloudflare-inspired IoT security theme with data flow visualization
- **Login/Signup**: Centered, professional authentication forms
- **Dashboard**: Real-time data visualization with encryption status
- **ESP32 Monitor**: Live sensor data with security indicators
- **Data Cards**: Individual sensor readings with health status and encryption badges
- **Charts**: Interactive line charts with real-time updates
- **Security Panel**: Encryption status and integrity verification
- **Navigation**: Responsive navigation bar with protected routes

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify` - Verify token

### Data
- `GET /api/readings` - Get user readings
- `POST /api/readings` - Save new reading
- `GET /api/profile` - Get user profile

## 🐛 Troubleshooting

### Common Issues

1. **Firebase Connection Error**
   - Check your Firebase configuration
   - Ensure Realtime Database is enabled
   - Verify service account key

2. **CORS Error**
   - Make sure backend is running on port 5000
   - Check CORS configuration in server.js

3. **Authentication Error**
   - Verify Firebase Auth is enabled
   - Check email/password provider is configured

4. **ESP32 Won't Connect to WiFi**
   - Ensure using 2.4GHz WiFi (not 5GHz)
   - Check SSID and password spelling
   - Move ESP32 closer to router
   - Check Serial Monitor for error messages

5. **Data Not Encrypting**
   - Verify mbedtls library is included
   - Check AES key is exactly 32 bytes
   - Update ESP32 board package to latest
   - Monitor Serial output for encryption logs

6. **Dashboard Can't Decrypt Data**
   - Ensure AES keys match on ESP32 and frontend
   - Install crypto-js library: `npm install crypto-js`
   - Check browser console for decryption errors
   - Verify Firebase database has encrypted entries

7. **Integrity Verification Fails**
   - Data may have been tampered with
   - Check SHA-256 hash generation on ESP32
   - Verify JSON format is consistent
   - Review Firebase security rules

### Debug Mode
Enable debug logging by setting `NODE_ENV=development` in your backend `.env` file.

### ESP32 Debugging
Open Serial Monitor (115200 baud) to see detailed logs:
- WiFi connection status
- Sensor readings
- Encryption process
- Firebase transmission status
- Error messages and warnings

## 📈 Performance Optimization

- Lazy loading of components
- Optimized Firebase queries with real-time subscriptions
- Efficient chart rendering with Recharts
- Hardware-accelerated encryption on ESP32
- Responsive image loading
- Code splitting
- AES-256 encryption with mbedtls optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, email your-email@example.com or create an issue in the repository.

## 🔮 Future Enhancements

### Completed ✅
- [x] End-to-end AES-256 encryption
- [x] ESP32 hardware integration
- [x] Real-time encrypted data transmission
- [x] SHA-256 integrity verification
- [x] Security status indicators
- [x] Cloudflare-inspired UI design

### Planned 🚀
- [ ] Mobile app (React Native)
- [ ] Push notifications for health alerts
- [ ] Data export functionality (CSV, PDF)
- [ ] Advanced analytics and AI predictions
- [ ] Multi-user and multi-device support
- [ ] Device management dashboard
- [ ] Historical data analysis and trends
- [ ] Integration with additional wearable devices
- [ ] OTA (Over-The-Air) firmware updates
- [ ] Custom alert thresholds
- [ ] Doctor/caregiver sharing features
- [ ] Offline mode with data synchronization

---

## 📚 Documentation

- **Quick Start**: `QUICK_START_ENCRYPTION.md` - Get running in 10 minutes
- **Complete Guide**: `ENCRYPTION_INTEGRATION_GUIDE.md` - Detailed setup instructions
- **Testing**: `TESTING_PROTOCOL.md` - Comprehensive testing procedures
- **Libraries**: `esp32/LIBRARIES_SETUP.md` - Arduino library installation guide
- **ESP32 Setup**: `ESP32_SETUP_GUIDE.md` - Hardware and software setup

---

Made with ❤️ for Secure IoT Healthcare Monitoring 🔒💚