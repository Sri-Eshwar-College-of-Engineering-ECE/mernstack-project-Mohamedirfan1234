# 📚 Arduino Libraries Setup Guide for ESP32 Encryption Project

## 🎯 Overview
This guide helps you install all required Arduino libraries for the encrypted IoT health monitoring system.

---

## 📋 Required Libraries

### 1. Firebase ESP32 Client ⭐ (Most Important)
**Author:** Mobizt  
**Version:** 4.3.0 or later  
**Purpose:** Firebase Realtime Database communication

**Installation:**
```
1. Arduino IDE → Sketch → Include Library → Manage Libraries
2. Search: "Firebase ESP32 Client"
3. Select: Firebase ESP32 Client by Mobizt
4. Click Install
5. Wait for installation to complete
```

**Verify Installation:**
```cpp
#include <Firebase_ESP_Client.h>
// If no errors, library installed correctly
```

---

### 2. MAX30100 Library 💓
**Author:** oxullo  
**Version:** 1.2.0 or later  
**Purpose:** Heart rate and SpO2 sensor communication

**Installation:**
```
1. Library Manager → Search: "MAX30100lib"
2. Select: MAX30100lib by oxullo
3. Click Install
```

**Alternative Installation (if not found):**
```bash
# Download from GitHub
git clone https://github.com/oxullo/Arduino-MAX30100.git
# Move to Arduino/libraries folder
```

**Verify Installation:**
```cpp
#include <MAX30100_PulseOximeter.h>
PulseOximeter pox;
```

---

### 3. DHT Sensor Library 🌡️
**Author:** Adafruit  
**Version:** 1.4.0 or later  
**Purpose:** Temperature and humidity sensor

**Installation:**
```
1. Library Manager → Search: "DHT sensor library"
2. Select: DHT sensor library by Adafruit
3. Click Install
4. When prompted, install ALL dependencies:
   - Adafruit Unified Sensor
```

**Verify Installation:**
```cpp
#include <DHT.h>
DHT dht(4, DHT11);
```

---

### 4. Built-in ESP32 Libraries ✅
These are included with ESP32 board package:

#### WiFi Library
```cpp
#include <WiFi.h>
// Handles WiFi connectivity
```

#### Wire Library (I2C)
```cpp
#include <Wire.h>
// I2C communication for MAX30100
```

#### mbedtls Library (Encryption)
```cpp
#include "mbedtls/aes.h"
#include "mbedtls/md.h"
#include "mbedtls/base64.h"
// AES-256 encryption and SHA-256 hashing
```

---

## 🔍 Verification Script

Copy this code to verify all libraries are installed:

```cpp
// Library Verification Sketch
#include <WiFi.h>
#include <Wire.h>
#include <Firebase_ESP_Client.h>
#include <MAX30100_PulseOximeter.h>
#include <DHT.h>
#include "mbedtls/aes.h"
#include "mbedtls/md.h"
#include "mbedtls/base64.h"

void setup() {
  Serial.begin(115200);
  delay(1000);
  
  Serial.println("\n=== Library Verification ===");
  
  Serial.println("✅ WiFi library loaded");
  Serial.println("✅ Wire library loaded");
  Serial.println("✅ Firebase ESP32 Client loaded");
  Serial.println("✅ MAX30100 library loaded");
  Serial.println("✅ DHT library loaded");
  Serial.println("✅ mbedtls library loaded");
  
  Serial.println("\n🎉 All libraries installed correctly!");
}

void loop() {
  delay(1000);
}
```

**Upload this sketch:**
- If it compiles → ✅ All libraries installed
- If it fails → ❌ Missing library (check error message)

---

## 🚨 Common Issues

### Issue 1: Firebase Library Not Found
**Error:** `Firebase_ESP_Client.h: No such file or directory`

**Solution:**
```
1. Check spelling: Firebase_ESP_Client (not FirebaseESP32)
2. Restart Arduino IDE
3. Tools → Manage Libraries → Search again
4. Try manual installation from GitHub:
   https://github.com/mobizt/Firebase-ESP32
```

---

### Issue 2: MAX30100 Compilation Errors
**Error:** `'MAX30100_PulseOximeter' does not name a type`

**Solution:**
```
1. Ensure using MAX30100lib (not MAX30100 by Sparkfun)
2. Check GitHub version: https://github.com/oxullo/Arduino-MAX30100
3. Install manually if Library Manager fails
4. Restart Arduino IDE
```

---

### Issue 3: DHT Sensor Errors
**Error:** `'DHT' was not declared in this scope`

**Solution:**
```
1. Install "DHT sensor library" by Adafruit (not DHTesp)
2. Install dependency: "Adafruit Unified Sensor"
3. Restart Arduino IDE
```

---

### Issue 4: mbedtls Not Found
**Error:** `mbedtls/aes.h: No such file or directory`

**Solution:**
```
1. Update ESP32 board package:
   Tools → Board Manager → esp32 → Update
2. Ensure using ESP32 board (not ESP8266)
3. Select: Tools → Board → ESP32 Dev Module
4. mbedtls is built-in, doesn't need separate install
```

---

## 📦 Library Versions Reference

| Library | Minimum Version | Tested Version | Status |
|---------|----------------|----------------|--------|
| Firebase ESP32 Client | 4.3.0 | 4.3.14 | ✅ Working |
| MAX30100lib | 1.2.0 | 1.2.1 | ✅ Working |
| DHT sensor library | 1.4.0 | 1.4.4 | ✅ Working |
| Adafruit Unified Sensor | 1.1.0 | 1.1.9 | ✅ Working |
| ESP32 Board Package | 2.0.0 | 2.0.14 | ✅ Working |

---

## 🔧 Manual Installation (If Library Manager Fails)

### Method 1: Download ZIP
```
1. Download library ZIP from GitHub
2. Arduino IDE → Sketch → Include Library → Add .ZIP Library
3. Select downloaded ZIP file
4. Restart Arduino IDE
```

### Method 2: Manual Copy
```
1. Download library from GitHub
2. Extract to: Documents/Arduino/libraries/
3. Rename folder (remove "-master" suffix)
4. Restart Arduino IDE
```

### Library GitHub Links:
- **Firebase ESP32**: https://github.com/mobizt/Firebase-ESP32
- **MAX30100**: https://github.com/oxullo/Arduino-MAX30100
- **DHT Sensor**: https://github.com/adafruit/DHT-sensor-library

---

## ✅ Installation Checklist

- [ ] ESP32 board package installed
- [ ] Firebase ESP32 Client library installed
- [ ] MAX30100lib library installed
- [ ] DHT sensor library installed
- [ ] Adafruit Unified Sensor installed (dependency)
- [ ] Verification sketch compiles successfully
- [ ] Serial Monitor shows all ✅ checks

---

## 📊 Library Sizes (Approximate)

| Library | Size | Compilation Time |
|---------|------|------------------|
| Firebase ESP32 Client | ~8 MB | +30 seconds |
| MAX30100lib | ~50 KB | +2 seconds |
| DHT sensor library | ~20 KB | +1 second |
| mbedtls (built-in) | ~2 MB | +10 seconds |

**Total Sketch Size:** ~1.2 MB  
**Total Compilation Time:** ~45-60 seconds

---

## 🎓 Understanding Library Dependencies

```
esp32_encrypted_iot.ino
├── WiFi.h (WiFi connectivity)
├── Wire.h (I2C for MAX30100)
├── Firebase_ESP_Client.h (Firebase communication)
│   ├── addons/TokenHelper.h
│   └── addons/RTDBHelper.h
├── MAX30100_PulseOximeter.h (Heart rate & SpO2)
├── DHT.h (Temperature sensor)
│   └── Adafruit_Sensor.h (dependency)
└── mbedtls/* (Encryption & hashing)
    ├── aes.h (AES-256 encryption)
    ├── md.h (SHA-256 hashing)
    └── base64.h (Base64 encoding)
```

---

## 🆘 Still Having Issues?

1. **Check Arduino IDE version** → Should be 1.8.19 or later
2. **Check ESP32 board package** → Should be 2.0.0 or later
3. **Clear Arduino cache:**
   - Close Arduino IDE
   - Delete: `C:\Users\YourName\AppData\Local\Arduino15\tmp`
   - Restart Arduino IDE
4. **Reinstall ESP32 board package:**
   - Tools → Board Manager
   - Uninstall esp32
   - Restart IDE
   - Install esp32 again

---

## 📞 Support Resources

- **Firebase ESP32 Issues:** https://github.com/mobizt/Firebase-ESP32/issues
- **MAX30100 Issues:** https://github.com/oxullo/Arduino-MAX30100/issues
- **DHT Issues:** https://github.com/adafruit/DHT-sensor-library/issues
- **ESP32 Arduino Core:** https://github.com/espressif/arduino-esp32/issues

---

**Libraries Installed Successfully? You're ready to upload the encryption code! 🚀**
