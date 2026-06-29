# 🔒 IoT Health Monitoring System - Complete Integration Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [System Architecture](#system-architecture)
3. [Prerequisites](#prerequisites)
4. [Hardware Setup](#hardware-setup)
5. [Arduino IDE Setup](#arduino-ide-setup)
6. [ESP32 Code Upload](#esp32-code-upload)
7. [Frontend Setup](#frontend-setup)
8. [Testing Protocol](#testing-protocol)
9. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

This system implements **end-to-end AES-256 encryption** for IoT health monitoring data transmission from ESP32 to Firebase, with real-time decryption and display on a React dashboard.

### Key Features
- ✅ **AES-256-CBC Encryption** with hardware acceleration
- ✅ **SHA-256 Data Integrity** verification
- ✅ **Real-time Firebase** synchronization
- ✅ **Automatic WiFi reconnection**
- ✅ **Health monitoring** (Heart Rate, SpO2, Temperature)
- ✅ **Security status indicators**

---

## 🏗️ System Architecture

```
┌─────────────┐      ┌──────────────┐      ┌────────────┐      ┌──────────────┐
│   Sensors   │─────>│    ESP32     │─────>│  Firebase  │─────>│   Dashboard  │
│  MAX30100   │      │  AES-256     │      │  Realtime  │      │   React JS   │
│   DHT11     │      │  Encrypt     │      │  Database  │      │   Decrypt    │
└─────────────┘      └──────────────┘      └────────────┘      └──────────────┘
                            │                                           │
                            └────────── Same AES Key ─────────────────┘
```

### Data Flow
1. **ESP32** reads sensor data (Heart Rate, SpO2, Temperature)
2. **ESP32** encrypts data using AES-256-CBC
3. **ESP32** generates SHA-256 hash for integrity
4. **ESP32** sends encrypted data to Firebase
5. **Firebase** stores encrypted data
6. **Dashboard** receives encrypted data in real-time
7. **Dashboard** decrypts data using matching key
8. **Dashboard** verifies integrity using SHA-256
9. **Dashboard** displays decrypted health metrics

---

## 📦 Prerequisites

### Hardware
- ✅ ESP32 DevKit (30-pin or 38-pin)
- ✅ MAX30100 Pulse Oximeter Sensor
- ✅ DHT11 Temperature & Humidity Sensor
- ✅ Breadboard and jumper wires
- ✅ USB cable for ESP32

### Software
- ✅ Arduino IDE 1.8.19 or later
- ✅ Node.js 16.x or later
- ✅ Git
- ✅ Firebase account

### Arduino Libraries Required
```
1. Firebase ESP32 Client (by Mobizt) v4.3.x
2. MAX30100lib (by oxullo) v1.2.x
3. DHT sensor library (by Adafruit) v1.4.x
4. mbedtls (built-in ESP32)
5. WiFi (built-in ESP32)
6. Wire (built-in ESP32)
```

---

## 🔌 Hardware Setup

### MAX30100 Connections
```
MAX30100    →    ESP32
─────────────────────────
VCC         →    3.3V
GND         →    GND
SDA         →    GPIO 21
SCL         →    GPIO 22
```

### DHT11 Connections
```
DHT11       →    ESP32
─────────────────────────
VCC         →    3.3V
GND         →    GND
DATA        →    GPIO 4
```

### Wiring Diagram
```
                    ESP32
                 ┌────────┐
                 │        │
    3.3V ────────┤ 3.3V   │
    GND  ────────┤ GND    │
                 │        │
MAX30100 SDA ────┤ GPIO21 │
MAX30100 SCL ────┤ GPIO22 │
                 │        │
DHT11 DATA ──────┤ GPIO4  │
                 │        │
                 └────────┘
```

---

## 💻 Arduino IDE Setup

### Step 1: Install Arduino IDE
1. Download from: https://www.arduino.cc/en/software
2. Install for your operating system

### Step 2: Add ESP32 Board Support
1. Open Arduino IDE
2. Go to **File → Preferences**
3. Add this URL to "Additional Board Manager URLs":
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Click **OK**
5. Go to **Tools → Board → Boards Manager**
6. Search for "ESP32"
7. Install **"esp32 by Espressif Systems"** (version 2.0.x recommended)

### Step 3: Install Required Libraries
1. Go to **Sketch → Include Library → Manage Libraries**
2. Install the following libraries:

#### Firebase ESP32 Client
```
Search: "Firebase ESP32 Client"
Author: Mobizt
Version: 4.3.x or later
Click Install
```

#### MAX30100 Library
```
Search: "MAX30100lib"
Author: oxullo
Version: 1.2.x or later
Click Install
```

#### DHT Sensor Library
```
Search: "DHT sensor library"
Author: Adafruit
Version: 1.4.x or later
Click Install (including dependencies)
```

### Step 4: Verify Board Configuration
1. Go to **Tools → Board**
2. Select **"ESP32 Dev Module"**
3. Set the following:
   - Upload Speed: **115200**
   - CPU Frequency: **240MHz (WiFi/BT)**
   - Flash Frequency: **80MHz**
   - Flash Mode: **QIO**
   - Flash Size: **4MB (32Mb)**
   - Partition Scheme: **Default 4MB with spiffs**
   - Core Debug Level: **None**
   - PSRAM: **Disabled**

---

## 📤 ESP32 Code Upload

### Step 1: Configure WiFi and Firebase
1. Open `esp32/esp32_encrypted_iot.ino`
2. Update WiFi credentials:
   ```cpp
   #define WIFI_SSID "Your_WiFi_SSID"
   #define WIFI_PASSWORD "Your_WiFi_Password"
   ```
3. Update Firebase credentials:
   ```cpp
   #define API_KEY "Your_Firebase_API_Key"
   #define DATABASE_URL "https://your-project.firebaseio.com"
   #define USER_EMAIL "esp32@smartgateway.com"
   #define USER_PASSWORD "your_secure_password"
   ```

### Step 2: Update AES Encryption Key (IMPORTANT!)
1. Generate a secure 32-byte key (you can use online tools)
2. Update the AES_KEY in the ESP32 code:
   ```cpp
   const unsigned char AES_KEY[32] = {
     0x2b, 0x7e, 0x15, 0x16, 0x28, 0xae, 0xd2, 0xa6,
     0xab, 0xf7, 0x15, 0x88, 0x09, 0xcf, 0x4f, 0x3c,
     0x2b, 0x7e, 0x15, 0x16, 0x28, 0xae, 0xd2, 0xa6,
     0xab, 0xf7, 0x15, 0x88, 0x09, 0xcf, 0x4f, 0x3c
   };
   ```
3. **IMPORTANT:** Update the same key in `frontend/src/utils/encryption.js`:
   ```javascript
   const AES_KEY_HEX = '2b7e151628aed2a6abf7158809cf4f3c2b7e151628aed2a6abf7158809cf4f3c';
   ```

### Step 3: Upload Code
1. Connect ESP32 to computer via USB
2. Select the correct COM port: **Tools → Port → COM3** (or your port)
3. Click **Upload** button (→)
4. Wait for compilation and upload to complete
5. Open **Serial Monitor** (Tools → Serial Monitor)
6. Set baud rate to **115200**
7. Press **EN** button on ESP32 to restart

### Step 4: Verify Output
You should see output like this:
```
╔═══════════════════════════════════════════════════╗
║    ESP32 IoT Health Monitor with AES-256         ║
║    Version 1.0 - Secure Data Transmission        ║
╚═══════════════════════════════════════════════════╝

📡 WiFi Configuration:
   SSID: Your_WiFi_SSID
   Attempting connection..... [5/40] ..... [10/40] 
✅ WiFi Connected!
   IP Address: 192.168.1.100
   Signal: -45 dBm

🌡️  Initializing DHT11... ✅ Done
❤️  Initializing MAX30100... ✅ Done
✅ All sensors initialized!

🔐 Authenticating with Firebase... ✅ Success

╔═══════════════════════════════════════════════════╗
║     ✅ SYSTEM READY - MONITORING STARTED         ║
╚═══════════════════════════════════════════════════╝

📊 === SENSOR READINGS ===
❤️  Heart Rate: 72.0 BPM
💨 SpO2: 98.0 %
🌡️  Temperature: 36.5 °C

🔒 === AES-256 ENCRYPTION ===
📄 Plain Text: {"heartRate":72.0,"spo2":98.0,"temperature":36.5,"timestamp":"12345","deviceId":"ESP32_HEALTH_001"}
📏 Plain Text Length: 98
📦 Padded Length: 112
✅ Encryption successful!
🔐 Encrypted (Base64): a8f5f1671447496de6c998dee827116c...

🔐 === SHA-256 HASH GENERATION ===
✅ SHA-256 Hash: 3d4f2a1b8c9e7f6a...

📤 === FIREBASE TRANSMISSION ===
📍 Path: /readings/12345
⏳ Sending... ✅ SUCCESS!
📦 Data #1 transmitted securely
```

---

## 🌐 Frontend Setup

### Step 1: Install Dependencies
```bash
cd frontend
npm install crypto-js
```

### Step 2: Update Firebase Configuration
1. Open `frontend/src/firebase.js`
2. Verify your Firebase credentials match the ESP32 configuration

### Step 3: Update Encryption Key
1. Open `frontend/src/utils/encryption.js`
2. Update the AES key to match ESP32:
   ```javascript
   const AES_KEY_HEX = '2b7e151628aed2a6abf7158809cf4f3c2b7e151628aed2a6abf7158809cf4f3c';
   ```

### Step 4: Start Development Server
```bash
npm run dev
```

### Step 5: Access Dashboard
1. Open browser: http://localhost:5173
2. Sign up / Login
3. Navigate to ESP32 Monitor page
4. You should see real-time encrypted data being decrypted and displayed

---

## 🧪 Testing Protocol

### Phase 1: Hardware Verification
- [ ] All sensors properly connected
- [ ] ESP32 powers on (LED lights up)
- [ ] Serial monitor shows boot messages
- [ ] WiFi connects successfully
- [ ] Firebase authentication succeeds

### Phase 2: Encryption Verification
- [ ] Serial monitor shows "AES-256 ENCRYPTION" section
- [ ] Encrypted data is Base64 encoded
- [ ] SHA-256 hash is generated
- [ ] Firebase transmission succeeds

### Phase 3: Frontend Verification
- [ ] Dashboard connects to Firebase
- [ ] Encrypted data received from Firebase
- [ ] Decryption successful (check console logs)
- [ ] Health metrics displayed correctly
- [ ] Security badges show "Verified" status
- [ ] Charts update in real-time

### Phase 4: Data Integrity Test
1. Modify encrypted data in Firebase manually
2. Dashboard should show integrity verification failure
3. Security warning should appear

### Phase 5: End-to-End Test
1. Touch MAX30100 sensor with finger
2. Observe real values in Serial monitor
3. Values should encrypt and transmit
4. Dashboard should decrypt and display
5. Charts should update with real data

---

## 🔧 Troubleshooting

### ESP32 Issues

#### Problem: WiFi won't connect
**Solutions:**
- Verify SSID and password are correct
- Ensure using 2.4GHz WiFi (not 5GHz)
- Move ESP32 closer to router
- Check if WiFi network is hidden (not supported)
- Try restarting router

#### Problem: Firebase authentication fails
**Solutions:**
- Verify API_KEY is correct
- Check DATABASE_URL format
- Ensure Firebase authentication is enabled
- Create test user in Firebase console
- Check if email/password login is enabled

#### Problem: Sensors not detected
**Solutions:**
- Check all wiring connections
- Verify 3.3V power (not 5V for MAX30100)
- Test with I2C scanner sketch
- Ensure pull-up resistors if needed
- Try different I2C pins

#### Problem: Encryption errors
**Solutions:**
- Verify mbedtls library is included
- Check AES key is exactly 32 bytes
- Ensure IV is exactly 16 bytes
- Update ESP32 board package
- Check available heap memory

### Frontend Issues

#### Problem: Data not decrypting
**Solutions:**
- Verify AES key matches ESP32
- Check crypto-js is installed
- Open browser console for errors
- Verify Base64 format is correct
- Test with known encrypted string

#### Problem: Firebase connection fails
**Solutions:**
- Check Firebase config matches ESP32
- Verify database rules allow read
- Check internet connection
- Clear browser cache
- Check Firebase quota limits

#### Problem: Security status shows failed
**Solutions:**
- Verify SHA-256 hash calculation
- Check data wasn't modified
- Ensure timestamp is included
- Verify JSON format is exact
- Check for encoding issues

---

## 📊 Expected Data Format

### Encrypted Data in Firebase
```json
{
  "readings": {
    "1234567890": {
      "encryptedData": "a8f5f1671447496de6c998dee827116c...",
      "dataHash": "3d4f2a1b8c9e7f6a5b4c3d2e1f0a9b8c7d6e5f4a...",
      "timestamp": "1234567890",
      "deviceId": "ESP32_HEALTH_001",
      "counter": 1,
      "encrypted": true
    }
  }
}
```

### Decrypted Data in Dashboard
```json
{
  "heartRate": 72.0,
  "spo2": 98.0,
  "temperature": 36.5,
  "timestamp": "1234567890",
  "deviceId": "ESP32_HEALTH_001",
  "encrypted": true,
  "decrypted": true,
  "integrityValid": true
}
```

---

## 🎓 Additional Resources

### Documentation
- ESP32 Arduino Core: https://docs.espressif.com/projects/arduino-esp32/
- Firebase Documentation: https://firebase.google.com/docs
- mbedtls Documentation: https://mbed-tls.readthedocs.io/

### Libraries
- Firebase ESP32: https://github.com/mobizt/Firebase-ESP32
- MAX30100: https://github.com/oxullo/Arduino-MAX30100
- DHT Sensor: https://github.com/adafruit/DHT-sensor-library

### Security
- AES Encryption: https://en.wikipedia.org/wiki/Advanced_Encryption_Standard
- SHA-256 Hashing: https://en.wikipedia.org/wiki/SHA-2

---

## ✅ Success Criteria

Your system is working correctly when:

1. ✅ ESP32 connects to WiFi automatically
2. ✅ Sensors provide real-time readings
3. ✅ Data is encrypted on ESP32
4. ✅ Encrypted data reaches Firebase
5. ✅ Dashboard receives data in real-time
6. ✅ Dashboard decrypts data successfully
7. ✅ Integrity verification passes
8. ✅ Security badges show "Verified"
9. ✅ Charts update smoothly
10. ✅ No errors in console logs

---

## 🎯 Next Steps

1. **Deploy to production Firebase**
2. **Add user authentication for ESP32**
3. **Implement data persistence**
4. **Add health alerts and notifications**
5. **Create mobile app version**
6. **Implement OTA (Over-The-Air) updates**
7. **Add multiple device support**
8. **Create analytics dashboard**

---

## 📞 Support

For issues or questions:
- Check troubleshooting section above
- Review Serial monitor output
- Check browser console logs
- Verify all configurations match
- Test with simpler code first

**Happy Secure IoT Monitoring! 🔒💚**
