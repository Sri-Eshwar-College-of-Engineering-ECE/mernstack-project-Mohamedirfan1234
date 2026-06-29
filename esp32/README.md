# ESP32 IoT Smart Gateway Setup Guide

## 📋 Overview
This guide will help you connect your ESP32 to Firebase and send sensor data to the cloud.

## 🔧 Hardware Requirements
- ESP32 DevKit (any variant)
- USB Cable (for programming)
- **Optional Sensors:**
  - MAX30102 - Heart Rate & SpO2 sensor
  - DHT22 or DS18B20 - Temperature sensor
  - Jumper wires

## 📚 Software Requirements

### 1. Arduino IDE Setup
1. Download and install [Arduino IDE](https://www.arduino.cc/en/software) (v2.0 or later)
2. Install ESP32 board support:
   - Open Arduino IDE
   - Go to `File` → `Preferences`
   - Add this URL to "Additional Board Manager URLs":
     ```
     https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
     ```
   - Go to `Tools` → `Board` → `Boards Manager`
   - Search for "ESP32" and install "esp32 by Espressif Systems"

### 2. Required Libraries
Install these libraries via `Tools` → `Manage Libraries`:

1. **Firebase ESP32 Client** by Mobizt (v4.3.0 or later)
   - Search: "Firebase ESP Client"
   - Install: "Firebase Arduino Client Library for ESP8266 and ESP32"

2. **Optional - For Real Sensors:**
   - MAX30105 Sensor: Search "MAX30105" by SparkFun
   - DHT Sensor: Search "DHT sensor library" by Adafruit
   - OneWire & DallasTemperature (for DS18B20)

## ⚙️ Configuration

### 1. Update WiFi Credentials
Open `esp32_firebase_iot.ino` and update:
```cpp
#define WIFI_SSID "YOUR_WIFI_SSID"        // Your WiFi name
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD" // Your WiFi password
```

### 2. Firebase Configuration (Already Set)
The Firebase credentials are already configured:
```cpp
#define API_KEY "AIzaSyDUUnFLRV0OLvY5k-s1fS24HI86EBeQs0s"
#define DATABASE_URL "https://smartgateway-backend-default-rtdb.firebaseio.com"
```

### 3. Firebase Database Rules
Make sure your Firebase Realtime Database has proper rules:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `smartgateway-backend`
3. Go to `Realtime Database` → `Rules`
4. Set rules to allow write access:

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

**⚠️ Note:** For production, use proper authentication rules!

## 🚀 Upload Code to ESP32

### Method 1: Using Arduino IDE

1. **Connect ESP32:**
   - Connect ESP32 to your computer via USB (COM3)
   - Check Device Manager to confirm port

2. **Configure Arduino IDE:**
   - Go to `Tools` → `Board` → `ESP32 Arduino` → Select your board (e.g., "ESP32 Dev Module")
   - Go to `Tools` → `Port` → Select `COM3`
   - Set Upload Speed: `115200`

3. **Upload Code:**
   - Open `esp32_firebase_iot.ino`
   - Click the Upload button (→) or press `Ctrl+U`
   - Wait for "Done uploading" message

4. **Monitor Serial Output:**
   - Open Serial Monitor: `Tools` → `Serial Monitor`
   - Set baud rate to `115200`
   - You should see connection status and data being sent

### Method 2: Using PlatformIO (Advanced)

See `platformio.ini` for configuration.

## 📊 Expected Serial Output

```
=================================
ESP32 IoT Smart Gateway
=================================

Connecting to WiFi.......
✓ WiFi Connected!
IP Address: 192.168.1.100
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

## 🔌 Sensor Wiring (Optional)

### MAX30102 (Heart Rate & SpO2)
```
ESP32          MAX30102
-----          --------
3.3V    →      VIN
GND     →      GND
GPIO21  →      SDA
GPIO22  →      SCL
```

### DHT22 (Temperature & Humidity)
```
ESP32          DHT22
-----          -----
3.3V    →      VCC
GND     →      GND
GPIO4   →      DATA
```

## 🐛 Troubleshooting

### ESP32 Not Detected
- Install [CP210x USB Driver](https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers)
- Try different USB cable (some are charge-only)
- Press and hold BOOT button while uploading

### WiFi Connection Failed
- Check SSID and password
- Ensure 2.4GHz WiFi (ESP32 doesn't support 5GHz)
- Move closer to router

### Firebase Connection Failed
- Check internet connection
- Verify Firebase credentials
- Check Firebase Database rules

### No Data in Firebase
- Open Serial Monitor to see error messages
- Check Firebase Database URL
- Verify database rules allow write access

## 📱 View Data in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: `smartgateway-backend`
3. Click `Realtime Database`
4. Navigate to `/readings` node
5. You should see real-time data appearing every 5 seconds

## 🔄 Next Steps

1. **Test with simulated data** (current setup)
2. **Connect real sensors** (uncomment sensor code)
3. **View data in web dashboard** (frontend already configured)
4. **Customize data intervals** (change `sendDataInterval`)
5. **Add more sensors** (extend the code)

## 📞 Support

If you encounter issues:
1. Check Serial Monitor output
2. Verify all connections
3. Ensure Firebase rules are correct
4. Check WiFi connectivity

Happy IoT Building! 🚀
