# ⚡ Quick Start Guide - Encrypted IoT System

## 🚀 Get Running in 10 Minutes

### Prerequisites
- Arduino IDE installed
- Node.js installed
- ESP32 DevKit
- MAX30100 and DHT11 sensors

---

## 📝 Step-by-Step Setup

### 1️⃣ Arduino IDE Setup (2 minutes)
```bash
1. Open Arduino IDE
2. Tools → Board Manager → Install "esp32"
3. Sketch → Include Library → Manage Libraries
   - Install: Firebase ESP32 Client
   - Install: MAX30100lib
   - Install: DHT sensor library
```

### 2️⃣ Hardware Connections (3 minutes)
```
MAX30100:
  VCC → 3.3V
  GND → GND
  SDA → GPIO 21
  SCL → GPIO 22

DHT11:
  VCC → 3.3V
  GND → GND
  DATA → GPIO 4
```

### 3️⃣ Configure ESP32 Code (2 minutes)
Open `esp32/esp32_encrypted_iot.ino`

**Change these lines:**
```cpp
// Line 20-21: Your WiFi
#define WIFI_SSID "Your_WiFi_Name"
#define WIFI_PASSWORD "Your_WiFi_Password"

// Line 24-27: Your Firebase (from Firebase Console)
#define API_KEY "Your_Firebase_API_Key"
#define DATABASE_URL "https://your-project.firebaseio.com"
#define USER_EMAIL "esp32@smartgateway.com"
#define USER_PASSWORD "your_password"
```

**IMPORTANT - Encryption Key (MUST MATCH on both ESP32 and Frontend):**
```cpp
// Line 30-37: Keep this key or generate your own 32-byte key
const unsigned char AES_KEY[32] = {
  0x2b, 0x7e, 0x15, 0x16, 0x28, 0xae, 0xd2, 0xa6,
  0xab, 0xf7, 0x15, 0x88, 0x09, 0xcf, 0x4f, 0x3c,
  0x2b, 0x7e, 0x15, 0x16, 0x28, 0xae, 0xd2, 0xa6,
  0xab, 0xf7, 0x15, 0x88, 0x09, 0xcf, 0x4f, 0x3c
};
```

### 4️⃣ Upload to ESP32 (1 minute)
```bash
1. Connect ESP32 via USB
2. Tools → Port → Select your COM port
3. Tools → Board → ESP32 Dev Module
4. Click Upload (→)
5. Wait for "Done uploading"
6. Open Serial Monitor (115200 baud)
```

### 5️⃣ Frontend Setup (2 minutes)
```bash
cd frontend

# Install crypto library
npm install crypto-js

# Update encryption key in frontend/src/utils/encryption.js (Line 13)
# MUST MATCH ESP32 KEY - Convert hex: 2b7e15...
const AES_KEY_HEX = '2b7e151628aed2a6abf7158809cf4f3c2b7e151628aed2a6abf7158809cf4f3c';

# Start development server
npm run dev
```

---

## ✅ Verification Checklist

### ESP32 (Serial Monitor should show):
```
✅ WiFi Connected!
✅ DHT11 initialized
✅ MAX30100 initialized  
✅ Firebase authentication success
✅ SYSTEM READY

🔒 AES-256 ENCRYPTION
✅ Encryption successful!
📤 Firebase transmission ✅ SUCCESS!
```

### Dashboard (Browser):
```
1. Open: http://localhost:5173
2. Login/Signup
3. Navigate to ESP32 Monitor
4. See: 🟢 AES-256 Encrypted badge
5. See: Real-time data in charts
6. See: "Verified" security badges in table
```

---

## 🔍 Quick Troubleshooting

### ESP32 won't connect to WiFi?
- Ensure 2.4GHz WiFi (not 5GHz)
- Check SSID/password spelling
- Move ESP32 closer to router

### Firebase authentication fails?
- Verify API_KEY from Firebase Console
- Check DATABASE_URL format
- Enable Email/Password auth in Firebase

### Dashboard shows no data?
- Check Firebase database rules allow read
- Verify encryption key matches on both sides
- Check browser console for errors

### Data won't decrypt?
- Encryption keys MUST be identical
- ESP32: `AES_KEY[32]` array
- Frontend: `AES_KEY_HEX` string (same bytes as hex)

---

## 🎯 What You Should See

### Serial Monitor Output:
```
📊 SENSOR READINGS:
❤️  Heart Rate: 75 BPM
💨 SpO2: 98%
🌡️  Temperature: 36.8°C

🔒 AES-256 ENCRYPTION
🔐 Encrypted: U2FsdGVkX1+vupppZ...

📤 FIREBASE TRANSMISSION
✅ SUCCESS! Data #5 transmitted
```

### Dashboard Output:
- **Heart Rate Card**: 75 BPM (animated)
- **SpO2 Card**: 98% (animated)  
- **Temperature Card**: 36.8°C (animated)
- **Security Badge**: 🟢 AES-256 Encrypted
- **Table Security Column**: ✅ Verified

---

## 📊 Data Flow Verification

1. **ESP32** → Reads sensors → ✅
2. **ESP32** → Encrypts with AES-256 → ✅
3. **ESP32** → Generates SHA-256 hash → ✅
4. **ESP32** → Sends to Firebase → ✅
5. **Firebase** → Stores encrypted data → ✅
6. **Dashboard** → Receives encrypted data → ✅
7. **Dashboard** → Decrypts data → ✅
8. **Dashboard** → Verifies hash → ✅
9. **Dashboard** → Displays health metrics → ✅

---

## 🔐 Security Verification

Open Browser Console (F12) and look for:
```
🔓 Processing encrypted reading
✅ Decrypted successfully
🔐 Hash verification: ✅ VALID
📊 Processed 1 readings
```

If you see these messages → **Encryption is working!** 🎉

---

## 📚 Next Steps

✅ System working? Great! Now:

1. **Test with real finger on MAX30100**
2. **Monitor for 5 minutes** - data should flow continuously
3. **Check Firebase Console** - see encrypted entries
4. **Review browser console** - verify decryption logs
5. **Try the integrity test** - modify data in Firebase manually

---

## 🆘 Need Help?

1. Check `ENCRYPTION_INTEGRATION_GUIDE.md` for detailed setup
2. Check `TESTING_PROTOCOL.md` for comprehensive tests
3. Review Serial Monitor for ESP32 errors
4. Check browser console for frontend errors
5. Verify encryption keys match exactly

---

## 🎓 Understanding the System

**What's Happening:**
- ESP32 encrypts health data using **AES-256-CBC**
- Each reading gets a **SHA-256 integrity hash**
- Data transmitted to **Firebase in encrypted form**
- Dashboard **automatically decrypts** in real-time
- **Security verification** ensures data wasn't tampered

**Why It's Secure:**
- 🔒 256-bit encryption (military grade)
- 🔐 Data encrypted on device (not in transit only)
- ✅ Integrity verification (detect tampering)
- 🛡️ Firebase stores encrypted (no plain text)
- 🔑 Only your dashboard can decrypt (with key)

---

## 🎉 Success!

If you see real-time encrypted data flowing from ESP32 to your dashboard with verified security badges, **congratulations!** 

You've successfully implemented:
- ✅ End-to-end AES-256 encryption
- ✅ SHA-256 data integrity verification  
- ✅ Real-time IoT data transmission
- ✅ Secure Firebase integration
- ✅ Professional dashboard with security indicators

**Your IoT health monitoring system is now production-ready!** 🚀

---

## 📞 Quick Reference

### Key Files
- **ESP32 Code**: `esp32/esp32_encrypted_iot.ino`
- **Frontend Encryption**: `frontend/src/utils/encryption.js`
- **Firebase Service**: `frontend/src/services/firebaseService.js`
- **Data Hook**: `frontend/src/hooks/useFirebaseData.js`
- **Monitor Page**: `frontend/src/pages/ESP32Monitor.jsx`

### Key Configurations
- **WiFi**: Lines 20-21 in ESP32 code
- **Firebase**: Lines 24-27 in ESP32 code  
- **AES Key (ESP32)**: Lines 30-37 in ESP32 code
- **AES Key (Frontend)**: Line 13 in encryption.js

### Serial Monitor Commands
- Baud Rate: **115200**
- Line Ending: **Both NL & CR**

### Firebase Paths
- Readings: `/readings/{timestamp}`
- Data Format: `{encryptedData, dataHash, timestamp, deviceId, counter, encrypted}`

---

**Happy Secure IoT Monitoring! 🔒💚**
