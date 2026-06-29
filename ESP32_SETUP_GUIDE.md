# 🚀 ESP32 to Firebase Cloud Setup Guide

## Overview
This guide will help you connect your ESP32 (on COM3) to send sensor data to Firebase Cloud, which will be displayed in real-time on your web dashboard.

---

## 📦 What You'll Need

### Hardware
- ✅ ESP32 DevKit board
- ✅ USB cable (data cable, not charge-only)
- ✅ Computer with COM3 port available
- 🔌 **Optional:** MAX30102 (Heart Rate/SpO2), DHT22 (Temperature) sensors

### Software
- ✅ Arduino IDE 2.0+ or PlatformIO
- ✅ ESP32 board support
- ✅ Firebase ESP32 Client library
- ✅ Your WiFi credentials

---

## 🔧 Step-by-Step Setup

### Step 1: Install Arduino IDE

1. Download Arduino IDE from: https://www.arduino.cc/en/software
2. Install and open Arduino IDE

### Step 2: Add ESP32 Board Support

1. Open Arduino IDE
2. Go to `File` → `Preferences`
3. In "Additional Board Manager URLs", add:
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Click OK
5. Go to `Tools` → `Board` → `Boards Manager`
6. Search for "ESP32"
7. Install "esp32 by Espressif Systems"

### Step 3: Install Required Libraries

1. Go to `Tools` → `Manage Libraries`
2. Search and install:
   - **Firebase Arduino Client Library for ESP8266 and ESP32** by Mobizt
   - (Optional) **MAX30105 Sensor** by SparkFun
   - (Optional) **DHT sensor library** by Adafruit

### Step 4: Configure Your ESP32 Code

1. Open the file: `d:\Smart_Gateway-iot\esp32\esp32_firebase_iot.ino`

2. Update WiFi credentials (lines 19-20):
   ```cpp
   #define WIFI_SSID "YOUR_WIFI_NAME"      // Replace with your WiFi name
   #define WIFI_PASSWORD "YOUR_WIFI_PASS"  // Replace with your WiFi password
   ```

3. Firebase credentials are already configured ✅

### Step 5: Connect ESP32 to Computer

1. Connect ESP32 to your computer using USB cable
2. Check Device Manager to confirm it's on **COM3**
3. If not on COM3, note the actual COM port number

### Step 6: Configure Arduino IDE

1. Go to `Tools` → `Board` → `ESP32 Arduino` → Select **"ESP32 Dev Module"**
2. Go to `Tools` → `Port` → Select **"COM3"** (or your ESP32's port)
3. Set these settings:
   - Upload Speed: `115200`
   - Flash Frequency: `80MHz`
   - Flash Mode: `QIO`
   - Flash Size: `4MB (32Mb)`
   - Partition Scheme: `Default 4MB with spiffs`

### Step 7: Upload Code to ESP32

1. Click the **Upload** button (→) or press `Ctrl+U`
2. Wait for "Connecting..." message
3. If it fails to connect, press and hold the **BOOT** button on ESP32
4. Wait for upload to complete (you'll see "Done uploading")

### Step 8: Monitor Serial Output

1. Open Serial Monitor: `Tools` → `Serial Monitor`
2. Set baud rate to **115200**
3. You should see:
   ```
   =================================
   ESP32 IoT Smart Gateway
   =================================
   
   Connecting to WiFi.......
   ✓ WiFi Connected!
   IP Address: 192.168.x.x
   ✓ Firebase Authentication Success
   
   ✓ ESP32 Ready to send data!
   =================================
   
   📊 Sensor Readings:
      Heart Rate: 75 BPM
      SpO2: 98 %
      Temperature: 36.8 °C
   📤 Sending data to Firebase... ✓ SUCCESS
      Path: /readings/12345
   ---------------------------------
   ```

---

## 🌐 View Data in Web Dashboard

### Option 1: Check Firebase Console

1. Go to: https://console.firebase.google.com/
2. Select project: **smartgateway-backend**
3. Click **Realtime Database**
4. Navigate to `/readings` node
5. You should see data appearing every 5 seconds! 🎉

### Option 2: View in Your Web App

1. Open your web application
2. Login to your account
3. Click **"ESP32 Monitor"** in the navigation bar
4. You'll see:
   - ✅ ESP32 connection status
   - 📊 Real-time charts
   - 📋 Data table with all readings
   - ⏱️ Last update timestamp

---

## 🔍 Troubleshooting

### ESP32 Not Detected on COM3

**Problem:** Device Manager doesn't show ESP32 on COM3

**Solutions:**
1. Install USB drivers:
   - CP210x: https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers
   - CH340: Search "CH340 driver download"
2. Try a different USB cable (must be data cable)
3. Try a different USB port
4. Restart computer

### Upload Failed / Connecting...

**Problem:** Arduino IDE stuck on "Connecting..."

**Solutions:**
1. Press and hold **BOOT** button on ESP32 during upload
2. Try lower upload speed: `Tools` → `Upload Speed` → `115200`
3. Check correct port is selected
4. Close Serial Monitor before uploading

### WiFi Connection Failed

**Problem:** ESP32 can't connect to WiFi

**Solutions:**
1. Double-check WiFi SSID and password (case-sensitive!)
2. Ensure WiFi is 2.4GHz (ESP32 doesn't support 5GHz)
3. Move ESP32 closer to WiFi router
4. Check if WiFi has special characters in password

### Firebase Connection Failed

**Problem:** Can't connect to Firebase

**Solutions:**
1. Check internet connection
2. Verify Firebase credentials in code
3. Check Firebase Database Rules:
   ```json
   {
     "rules": {
       "readings": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```
4. Wait a few seconds and try again

### No Data in Dashboard

**Problem:** ESP32 connected but no data in web app

**Solutions:**
1. Check Serial Monitor - is data being sent?
2. Refresh the web page
3. Check Firebase Console - is data there?
4. Clear browser cache
5. Check browser console for errors (F12)

---

## 🔧 Advanced Configuration

### Change Data Send Interval

In `esp32_firebase_iot.ino`, line 30:
```cpp
const long sendDataInterval = 5000; // 5 seconds (5000ms)
```

Change to:
- `1000` = 1 second (faster updates)
- `10000` = 10 seconds (slower updates)
- `60000` = 1 minute

### Add Real Sensors

Uncomment the sensor code at the bottom of `esp32_firebase_iot.ino` and wire your sensors according to the pinout in the README.

---

## 📊 Data Format

ESP32 sends data in this format:
```json
{
  "heartRate": 75,
  "spo2": 98,
  "temperature": 36.8,
  "timestamp": "1234567890",
  "deviceId": "ESP32_001"
}
```

---

## ✅ Quick Checklist

Before asking for help, verify:

- [ ] ESP32 connected to COM3 (or correct port)
- [ ] WiFi credentials updated in code
- [ ] Code uploaded successfully
- [ ] Serial Monitor shows "✓ WiFi Connected!"
- [ ] Serial Monitor shows "✓ Firebase Authentication Success"
- [ ] Serial Monitor shows "✓ SUCCESS" when sending data
- [ ] Firebase Console shows data in `/readings`
- [ ] Web app is running and logged in
- [ ] Clicked "ESP32 Monitor" in navigation

---

## 🎉 Success!

If you see data in the web dashboard, congratulations! Your ESP32 is now sending real-time sensor data to the cloud! 🚀

### What's Next?

1. ✅ Connect real sensors (MAX30102, DHT22)
2. ✅ Add more ESP32 devices
3. ✅ Set up alerts and notifications
4. ✅ Create custom dashboards
5. ✅ Export data to CSV

---

## 📞 Need Help?

Check the logs:
1. **ESP32 Serial Monitor** - Hardware/WiFi/Firebase issues
2. **Browser Console (F12)** - Frontend issues
3. **Firebase Console** - Database issues

Happy IoT building! 🌟
