# 🧪 IoT Health Monitoring System - Testing Protocol

## 📋 Overview
This document provides a comprehensive testing protocol for verifying the end-to-end functionality of the encrypted IoT health monitoring system.

---

## 🎯 Test Objectives

1. Verify hardware sensor functionality
2. Confirm AES-256 encryption implementation
3. Validate data transmission to Firebase
4. Test real-time dashboard decryption
5. Verify data integrity checks
6. Confirm security indicators
7. Test error handling and recovery

---

## 🔧 Pre-Test Setup

### Required Tools
- [ ] ESP32 with uploaded code
- [ ] MAX30100 and DHT11 sensors connected
- [ ] Computer with Serial Monitor (115200 baud)
- [ ] Web browser with Developer Console
- [ ] Firebase Console access
- [ ] Internet connection

### Test Environment
- WiFi network: 2.4GHz, stable connection
- Firebase: Database rules configured
- Frontend: Development server running
- ESP32: Connected to COM port

---

## 📝 Test Cases

### TEST 1: Hardware Initialization
**Objective:** Verify all hardware components initialize correctly

**Steps:**
1. Connect ESP32 to USB
2. Open Serial Monitor (115200 baud)
3. Press EN button to restart ESP32
4. Observe boot sequence

**Expected Results:**
```
✅ WiFi Connected!
✅ DHT11 initialized
✅ MAX30100 initialized
✅ Firebase authentication success
✅ SYSTEM READY
```

**Pass Criteria:**
- [ ] All initialization messages show ✅
- [ ] No error messages appear
- [ ] System enters monitoring loop

**Troubleshooting:**
- If WiFi fails: Check SSID/password
- If sensors fail: Check wiring connections
- If Firebase fails: Verify credentials

---

### TEST 2: Sensor Data Reading
**Objective:** Verify sensors provide valid data

**Steps:**
1. Observe Serial Monitor for sensor readings
2. Place finger on MAX30100
3. Wait for stable readings (30 seconds)
4. Note values

**Expected Results:**
```
📊 === SENSOR READINGS ===
❤️  Heart Rate: 60-100 BPM (normal range)
💨 SpO2: 95-100% (normal range)
🌡️  Temperature: 35.5-38.0°C (normal range)
```

**Pass Criteria:**
- [ ] Heart rate in range 60-100 BPM
- [ ] SpO2 in range 95-100%
- [ ] Temperature in range 35.5-38.0°C
- [ ] Values update every 10 seconds
- [ ] No NaN or invalid values

**Troubleshooting:**
- If heart rate is 0: Ensure finger properly placed on MAX30100
- If temperature is invalid: Check DHT11 connections
- If values don't update: Check sensor power supply

---

### TEST 3: AES-256 Encryption
**Objective:** Verify data encryption is working correctly

**Steps:**
1. Wait for data transmission cycle
2. Observe encryption section in Serial Monitor
3. Verify encrypted output format
4. Confirm encryption process completes

**Expected Results:**
```
🔒 === AES-256 ENCRYPTION ===
📄 Plain Text: {"heartRate":72.0,"spo2":98.0,...}
📏 Plain Text Length: 98
📦 Padded Length: 112
✅ Encryption successful!
🔐 Encrypted (Base64): [long base64 string]
📊 Encrypted Length: 152 bytes
```

**Pass Criteria:**
- [ ] Plain text JSON is valid
- [ ] Padding applied correctly (multiple of 16)
- [ ] Encryption succeeds without errors
- [ ] Output is Base64 encoded
- [ ] Encrypted length > plain text length

**Test Data:**
Record a few encrypted strings for manual verification:
1. Plain: `{"heartRate":72.0,"spo2":98.0,"temperature":36.5,"timestamp":"12345","deviceId":"ESP32_HEALTH_001"}`
2. Encrypted: `[copy from Serial Monitor]`
3. Verify using online AES tool with same key

---

### TEST 4: SHA-256 Hash Generation
**Objective:** Verify data integrity hash generation

**Steps:**
1. Observe hash generation in Serial Monitor
2. Note the hash value
3. Verify hash format

**Expected Results:**
```
🔐 === SHA-256 HASH GENERATION ===
✅ SHA-256 Hash: [64 character hex string]
```

**Pass Criteria:**
- [ ] Hash is exactly 64 characters long
- [ ] Hash contains only hex characters (0-9, a-f)
- [ ] Hash is different for different data
- [ ] Hash generation succeeds without errors

**Verification:**
- Copy plain text JSON
- Use online SHA-256 calculator
- Compare hash values (should match)

---

### TEST 5: Firebase Transmission
**Objective:** Verify encrypted data reaches Firebase

**Steps:**
1. Wait for transmission cycle
2. Observe transmission status in Serial Monitor
3. Open Firebase Console
4. Navigate to Realtime Database
5. Check /readings path

**Expected Results:**
```
📤 === FIREBASE TRANSMISSION ===
📍 Path: /readings/[timestamp]
⏳ Sending... ✅ SUCCESS!
📦 Data #1 transmitted securely
```

**Pass Criteria:**
- [ ] Transmission succeeds with ✅
- [ ] New entry appears in Firebase
- [ ] Entry contains: encryptedData, dataHash, timestamp, deviceId
- [ ] encryptedData is Base64 string
- [ ] dataHash is 64-char hex string
- [ ] encrypted field is true

**Firebase Data Structure Check:**
```json
{
  "readings": {
    "1234567890": {
      "encryptedData": "a8f5f167...",
      "dataHash": "3d4f2a1b...",
      "timestamp": "1234567890",
      "deviceId": "ESP32_HEALTH_001",
      "counter": 1,
      "encrypted": true
    }
  }
}
```

---

### TEST 6: Dashboard Real-time Reception
**Objective:** Verify dashboard receives encrypted data

**Steps:**
1. Open dashboard in browser
2. Navigate to ESP32 Monitor page
3. Open browser Developer Console (F12)
4. Observe console logs
5. Wait for new data

**Expected Results (Console):**
```
🔄 Setting up Firebase listener for encrypted data...
📥 Received data from Firebase
🔓 Processing encrypted reading: 1234567890
🔓 Decrypting data...
✅ Decrypted: {"heartRate":72.0,"spo2":98.0,...}
✅ Processed 1 readings
```

**Pass Criteria:**
- [ ] Firebase connection established
- [ ] Data received in real-time
- [ ] Encrypted data detected
- [ ] No connection errors

---

### TEST 7: Dashboard Decryption
**Objective:** Verify dashboard successfully decrypts data

**Steps:**
1. Observe decryption logs in browser console
2. Check for decryption errors
3. Verify decrypted values match sensor readings

**Expected Results (Console):**
```
🔓 Decrypting data...
📦 Encrypted (Base64): a8f5f167...
✅ Decrypted: {"heartRate":72.0,"spo2":98.0,"temperature":36.5,...}
📊 Parsed data: {heartRate: 72, spo2: 98, temperature: 36.5}
```

**Pass Criteria:**
- [ ] Decryption succeeds without errors
- [ ] Decrypted JSON is valid
- [ ] Values match Serial Monitor readings
- [ ] No "Failed to decrypt" messages

**Comparison Test:**
1. Note values from Serial Monitor: HR=72, SpO2=98, Temp=36.5
2. Note values from Dashboard: HR=72, SpO2=98, Temp=36.5
3. Values should match exactly ✅

---

### TEST 8: Data Integrity Verification
**Objective:** Verify SHA-256 integrity checks work

**Steps:**
1. Observe integrity check logs in console
2. Verify integrity validation passes
3. Manually corrupt data in Firebase
4. Observe integrity check failure

**Expected Results (Console):**
```
🔐 Hash verification: ✅ VALID
Expected: 3d4f2a1b8c9e7f6a...
Calculated: 3d4f2a1b8c9e7f6a...
```

**Pass Criteria:**
- [ ] Integrity check passes for valid data
- [ ] Hash verification shows ✅ VALID
- [ ] Calculated hash matches expected hash

**Corruption Test:**
1. Copy a Firebase entry
2. Manually change heartRate value in Firebase
3. Dashboard should detect: ⚠️ Data integrity check failed
4. Security warning should appear

---

### TEST 9: Dashboard Display
**Objective:** Verify decrypted data displays correctly

**Steps:**
1. Observe dashboard cards
2. Check values displayed
3. Verify security badges
4. Check real-time updates

**Expected Results:**
- Dashboard shows 3 vital sign cards:
  - Heart Rate: 72 BPM (red card)
  - Blood Oxygen: 98% (green card)
  - Temperature: 36.5°C (blue card)
- Security badge shows: 🟢 AES-256 Encrypted
- Status badge shows: 🔵 Live
- Table shows recent readings with security column
- "Verified" badge appears in security column

**Pass Criteria:**
- [ ] All three vital signs display correctly
- [ ] Values match Serial Monitor
- [ ] Security badges show "Encrypted" and "Live"
- [ ] Charts update with new data
- [ ] Table shows "Verified" status
- [ ] No error messages on screen

---

### TEST 10: Real-time Chart Updates
**Objective:** Verify charts update with decrypted data

**Steps:**
1. Observe heart rate chart
2. Wait for multiple data points
3. Verify chart animates
4. Check SpO2 and temperature charts

**Pass Criteria:**
- [ ] Charts display line graphs
- [ ] Data points appear sequentially
- [ ] Charts smooth and responsive
- [ ] Colors match vital signs (red, green, blue)
- [ ] X-axis shows time labels
- [ ] Y-axis shows value labels

---

### TEST 11: Error Handling
**Objective:** Test system resilience to errors

#### Test 11.1: WiFi Disconnection
**Steps:**
1. Disable WiFi router
2. Observe ESP32 behavior
3. Re-enable WiFi
4. Verify reconnection

**Expected:**
- ESP32 detects disconnection
- Automatic reconnection attempts
- System resumes normal operation

#### Test 11.2: Firebase Unavailable
**Steps:**
1. Change Firebase URL to invalid
2. Upload code
3. Observe error handling

**Expected:**
- Clear error messages
- No system crash
- Retry logic activates

#### Test 11.3: Invalid Sensor Data
**Steps:**
1. Disconnect MAX30100
2. Observe behavior
3. Reconnect sensor

**Expected:**
- System detects invalid readings
- Falls back to simulated data
- No crash or freeze

---

### TEST 12: End-to-End Performance
**Objective:** Measure system performance metrics

**Metrics to Record:**

| Metric | Target | Actual | Pass/Fail |
|--------|--------|--------|-----------|
| Encryption time | < 100ms | ___ ms | ___ |
| Firebase write time | < 500ms | ___ ms | ___ |
| Dashboard latency | < 2s | ___ s | ___ |
| Decryption time | < 50ms | ___ ms | ___ |
| Chart update rate | 10s | ___ s | ___ |
| Memory usage (ESP32) | < 80% | ___% | ___ |
| CPU usage (browser) | < 30% | ___% | ___ |

**How to Measure:**
- Encryption/decryption: Check Serial Monitor timestamps
- Firebase write: Firebase Console timestamp vs ESP32 timestamp
- Dashboard latency: Console log timestamps
- Memory: ESP32 prints free heap
- CPU: Browser Task Manager

---

## ✅ Test Summary Checklist

### Hardware Tests
- [ ] TEST 1: Hardware Initialization - PASSED
- [ ] TEST 2: Sensor Data Reading - PASSED

### Encryption Tests
- [ ] TEST 3: AES-256 Encryption - PASSED
- [ ] TEST 4: SHA-256 Hash Generation - PASSED

### Transmission Tests
- [ ] TEST 5: Firebase Transmission - PASSED

### Dashboard Tests
- [ ] TEST 6: Dashboard Real-time Reception - PASSED
- [ ] TEST 7: Dashboard Decryption - PASSED
- [ ] TEST 8: Data Integrity Verification - PASSED
- [ ] TEST 9: Dashboard Display - PASSED
- [ ] TEST 10: Real-time Chart Updates - PASSED

### Resilience Tests
- [ ] TEST 11.1: WiFi Disconnection Handling - PASSED
- [ ] TEST 11.2: Firebase Unavailable Handling - PASSED
- [ ] TEST 11.3: Invalid Sensor Data Handling - PASSED

### Performance Tests
- [ ] TEST 12: End-to-End Performance - PASSED

---

## 📊 Test Report Template

```
============================================
IoT Health Monitoring System - Test Report
============================================

Date: _________________
Tester: _______________
Environment: __________

RESULTS:
✅ Passed: ___ / 12
❌ Failed: ___ / 12
⚠️  Warnings: ___ 

CRITICAL ISSUES:
1. __________________________________
2. __________________________________

MINOR ISSUES:
1. __________________________________
2. __________________________________

PERFORMANCE NOTES:
__________________________________
__________________________________

RECOMMENDATIONS:
__________________________________
__________________________________

OVERALL STATUS: [ PASS / FAIL ]

Signature: ____________________
```

---

## 🎯 Acceptance Criteria

System is ready for demo/production when:

1. ✅ All 12 tests PASS
2. ✅ No critical issues
3. ✅ Performance within targets
4. ✅ Zero data loss over 1 hour
5. ✅ Security indicators all green
6. ✅ No console errors
7. ✅ Documentation complete
8. ✅ Code commented and clean

---

## 📞 Support

If any test fails:
1. Review troubleshooting in test description
2. Check ENCRYPTION_INTEGRATION_GUIDE.md
3. Verify all configurations match
4. Check Serial Monitor for errors
5. Check browser console for errors
6. Test components individually

**Happy Testing! 🧪✅**
