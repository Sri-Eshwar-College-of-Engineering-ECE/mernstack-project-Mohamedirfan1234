# ESP32 Simulator - Complete Guide

## 🚀 Quick Start (For Your Report)

### Option 1: One-Click Setup (Recommended)
```bash
# Run this from the project root
start-with-simulator.bat
```
This will:
- ✅ Start ESP32 simulator generating dummy data
- ✅ Launch the dashboard at http://localhost:5173
- ✅ Show ESP32 as CONNECTED with live data
- ✅ Auto-generate CSV files for your report

### Option 2: Manual Setup
```bash
# Terminal 1: Start Simulator
cd simulator
npm install
npm start

# Terminal 2: Start Dashboard  
cd frontend
npm install
npm run dev
```

## 📊 What You Get

### 1. Always Connected ESP32
- ✅ **Green "Connected" status** in dashboard
- ✅ **Real-time data updates** every 5 seconds
- ✅ **Live charts** showing health trends
- ✅ **Professional UI** perfect for screenshots

### 2. Realistic Health Data
- **Heart Rate**: 60-100 BPM with natural variations
- **SpO2**: 95-100% blood oxygen levels
- **Temperature**: 36.0-37.5°C body temperature
- **Battery**: 85-100% with gradual drain
- **Signal**: -40 to -60 dBm WiFi strength

### 3. Security Features
- 🔐 **AES-256 Encryption** - All data encrypted
- 🛡️ **HMAC Integrity** - Tamper-proof verification
- 🔒 **Security badges** showing encryption status
- 📊 **Security flow visualization** in dashboard

### 4. Data Export for Reports
- 📁 **Auto CSV generation** every 50 readings
- 📊 **Manual export** with date range selection
- 📈 **Excel-compatible** format for analysis
- 📋 **JSON export** for detailed data structure

## 📱 Dashboard Features

### Home Page
- **Real-time health cards** with animated values
- **Security mode switcher** (None/AES/HMAC)
- **Animated data flow** showing ESP32 → TLS → AES → HMAC → Cloud
- **Professional full-screen layout**

### ESP32 Monitor Page
- **Live status panel** showing connected device
- **Real-time charts** for all health parameters
- **Data export section** with CSV/JSON options
- **Simulator control panel** to start/stop/configure
- **Recent readings table** with security status

### Security Page
- **Interactive security modes** demonstration
- **Encryption method selection** (None/AES/HMAC)
- **Visual security indicators** with animations
- **Educational content** about each security level

## 🎯 Perfect for Reports

### Screenshots to Include
1. **Dashboard Overview** - Shows connected ESP32 with live data
2. **Real-time Charts** - Heart rate, SpO2, temperature trends  
3. **Security Visualization** - Data flow through encryption layers
4. **Data Export** - CSV download functionality
5. **Device Status** - Connected ESP32 with battery/signal info

### Data Analysis
```bash
# Generate 24 hours of historical data
cd simulator
npm run historical

# Generate 1 week of data
npm run historical-week
```

This creates realistic patterns:
- **Night time**: Lower heart rate (65 BPM average)
- **Day time**: Higher activity (78 BPM average)
- **Natural variations**: SpO2 97-100%, Temperature 36.2-37.2°C

### CSV Files Location
```
simulator/csv-exports/
├── esp32-health-data-2024-11-01T15-30-45.csv
├── esp32-health-data-2024-11-01T16-45-12.csv
└── ...
```

## 🔧 Configuration

### Simulator Settings
Edit `simulator/.env` (copy from `.env.example`):
```bash
DEVICE_ID=ESP32_SIM_001
DATA_INTERVAL=5000        # 5 seconds
HR_MIN=60                 # Heart rate range
HR_MAX=100
SPO2_MIN=95              # SpO2 range  
SPO2_MAX=100
TEMP_MIN=36.0            # Temperature range
TEMP_MAX=37.5
```

### Health Parameter Customization
In `simulator/esp32-simulator.js`, modify the `healthParams` object:
```javascript
this.healthParams = {
  heartRate: { min: 60, max: 100, current: 72 },
  spo2: { min: 95, max: 100, current: 98 },
  temperature: { min: 36.0, max: 37.5, current: 36.5 }
};
```

## 📊 Data Format

### Firebase Structure
```json
{
  "readings": {
    "-NkX1Y2Z3A4B5C6D7E8F": {
      "timestamp": 1699123456789,
      "deviceId": "ESP32_SIM_001",
      "encrypted": true,
      "encryptedData": "a8f5f167f44f2c9e7b3d...",
      "iv": "1234567890abcdef...",
      "hmac": "b4a7c3e9f2d8a1c5...",
      "integrityValid": true,
      "source": "SIMULATOR",
      "batteryLevel": 92,
      "signalStrength": -45
    }
  },
  "devices": {
    "ESP32_SIM_001": {
      "status": "connected",
      "lastSeen": 1699123456789,
      "batteryLevel": 92,
      "signalStrength": -45,
      "type": "ESP32_SIMULATOR"
    }
  }
}
```

### CSV Export Format
```csv
Timestamp,DateTime,Device ID,Heart Rate (BPM),SpO2 (%),Temperature (°C),Source,Encrypted,Integrity Valid,Battery Level (%),Signal Strength (dBm)
1699123456789,2023-11-04T15:30:56.789Z,ESP32_SIM_001,72,98.5,36.7,SIMULATOR,Yes,Yes,92,-45
```

## 🛠️ Troubleshooting

### Common Issues

**Simulator won't start:**
```bash
cd simulator
npm install
node --version  # Requires Node.js 14+
npm start
```

**Dashboard shows no data:**
- Wait 5-10 seconds for first reading
- Check browser console (F12) for errors
- Verify Firebase connection in Network tab

**CSV files not generating:**
- Check `simulator/csv-exports/` directory exists
- Wait for 50+ readings to trigger auto-save
- Manually export from dashboard

**Firebase errors:**
- Check internet connection
- Verify Firebase project is active
- Check Firebase console for database rules

### Debug Mode
```bash
cd simulator
DEBUG=* node esp32-simulator.js
```

## 📋 Report Checklist

### ✅ What to Include
- [ ] Screenshot of connected ESP32 dashboard
- [ ] Real-time charts showing health data trends
- [ ] Security visualization with encryption flow
- [ ] CSV export functionality demonstration
- [ ] Data analysis from exported CSV files
- [ ] Security features (AES-256, HMAC) explanation
- [ ] Firebase integration showing encrypted data storage

### 📊 Sample Analysis
Use the generated CSV data to create:
- **Heart rate trends** over time
- **SpO2 stability** analysis  
- **Temperature variations** patterns
- **Battery drain** over extended periods
- **Security overhead** analysis (encrypted vs plain data)

### 🎯 Key Points to Highlight
1. **Real-time monitoring** - Live data updates every 5 seconds
2. **Security implementation** - AES-256 + HMAC dual-layer protection
3. **Data persistence** - Firebase cloud storage with encryption
4. **Export capabilities** - CSV/JSON for further analysis
5. **Professional UI** - Modern dashboard with animations
6. **Scalability** - Can handle multiple ESP32 devices

## 🚀 Advanced Usage

### Multiple Device Simulation
Modify `deviceId` in simulator to run multiple instances:
```javascript
// Terminal 1
DEVICE_ID=ESP32_SIM_001 node esp32-simulator.js

// Terminal 2  
DEVICE_ID=ESP32_SIM_002 node esp32-simulator.js
```

### Custom Health Patterns
Create specific health scenarios:
```javascript
// Simulate exercise pattern
if (hourOfDay >= 18 && hourOfDay <= 20) {
  baseHR = 120; // Exercise time
} else if (hourOfDay >= 22 || hourOfDay <= 6) {
  baseHR = 55;  // Sleep time
}
```

### Stress Testing
Generate high-frequency data:
```javascript
// Change interval to 1 second
setInterval(async () => {
  // Generate and store data
}, 1000);
```

## 📞 Support

For issues:
1. Check this guide first
2. Review console output for errors
3. Test with minimal configuration
4. Check Firebase console for data

The simulator provides a complete ESP32 experience without requiring physical hardware - perfect for demonstrations, testing, and report generation!
