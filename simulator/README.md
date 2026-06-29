# ESP32 Health Monitor Simulator

This simulator generates realistic ESP32 health monitoring data for demonstration and testing purposes. It creates dummy data that mimics real ESP32 sensor readings and stores them in Firebase with AES-256 encryption.

## Features

- ✅ **Always Connected Status** - Shows ESP32 as connected in dashboard
- 🔐 **AES-256 Encryption** - Data encrypted with same method as real ESP32
- 🛡️ **HMAC Integrity** - Data integrity verification
- 📊 **Realistic Health Data** - Heart rate, SpO2, temperature with natural variations
- 🔥 **Firebase Integration** - Stores data in same Firebase database as frontend
- 📁 **CSV Export** - Automatic CSV file generation for reports
- 📈 **Historical Data** - Can generate hours/days of historical data
- 🎯 **Battery & Signal** - Simulates battery level and signal strength

## Quick Start

### Windows
```bash
cd simulator
start-simulator.bat
```

### Linux/Mac
```bash
cd simulator
chmod +x start-simulator.sh
./start-simulator.sh
```

### Manual Start
```bash
cd simulator
npm install
node esp32-simulator.js
```

## Usage Options

### Real-time Simulation (Default)
Generates data every 5 seconds and stores in Firebase:
```bash
npm start
```

### Generate Historical Data
Create 24 hours of historical data:
```bash
npm run historical
```

Create 1 week of historical data:
```bash
npm run historical-week
```

Custom historical data (48 hours):
```bash
node esp32-simulator.js --historical 48
```

### Stop Simulator
```bash
npm run stop
```

## Data Generated

### Health Parameters
- **Heart Rate**: 60-100 BPM with natural variations
- **SpO2**: 95-100% with realistic fluctuations  
- **Temperature**: 36.0-37.5°C body temperature range
- **Battery Level**: 85-100% (gradually decreases)
- **Signal Strength**: -40 to -60 dBm WiFi signal

### Data Format
Each reading includes:
```json
{
  "timestamp": 1699123456789,
  "deviceId": "ESP32_SIM_001",
  "heartRate": 72,
  "spo2": 98.5,
  "temperature": 36.7,
  "source": "SIMULATOR",
  "batteryLevel": 92,
  "signalStrength": -45,
  "encrypted": true,
  "encryptedData": "a8f5f167f44f...",
  "hmac": "b4a7c3e9f2d8...",
  "integrityValid": true
}
```

## CSV Export

### Automatic Export
- CSV files auto-generated every 50 readings
- Saved to `csv-exports/` directory
- Filename format: `esp32-health-data-YYYY-MM-DDTHH-mm-ss.csv`

### Manual Export
Use the **Data Export** feature in the dashboard:
1. Go to ESP32 Monitor page
2. Scroll to "Data Export" section
3. Choose format (CSV/JSON) and time range
4. Click "Export" to download

### CSV Format
```csv
Timestamp,DateTime,Device ID,Heart Rate (BPM),SpO2 (%),Temperature (°C),Source,Encrypted,Integrity Valid,Battery Level (%),Signal Strength (dBm)
1699123456789,2023-11-04T15:30:56.789Z,ESP32_SIM_001,72,98.5,36.7,SIMULATOR,Yes,Yes,92,-45
```

## Dashboard Integration

### Connection Status
- Device shows as **CONNECTED** in dashboard
- Green status indicator with pulsing animation
- Real-time data updates every 5 seconds

### Security Features
- 🔒 **AES-256 Encrypted** badge
- 🛡️ **HMAC Verified** status
- 🔐 **Live** data indicator

### Data Visualization
- Real-time charts for all health parameters
- Recent readings table with security status
- Export functionality for data analysis

## Configuration

### Environment Variables
Copy `.env.example` to `.env` and customize:
```bash
DEVICE_ID=ESP32_SIM_001
DATA_INTERVAL=5000
HR_MIN=60
HR_MAX=100
SPO2_MIN=95
SPO2_MAX=100
TEMP_MIN=36.0
TEMP_MAX=37.5
```

### Encryption Keys
Uses same encryption keys as frontend for compatibility:
- **AES Key**: `SmartGatewayIoT2024SecureKey32!`
- **HMAC Secret**: `HMACSecretKey2024ForIntegrity!`

## Firebase Integration

### Database Structure
Data stored in Firebase Realtime Database:
```
/readings/
  ├── -NkX1Y2Z3A4B5C6D7E8F/
  │   ├── timestamp: 1699123456789
  │   ├── deviceId: "ESP32_SIM_001"
  │   ├── encrypted: true
  │   ├── encryptedData: "..."
  │   └── hmac: "..."
  └── /devices/ESP32_SIM_001/
      ├── status: "connected"
      ├── lastSeen: 1699123456789
      └── batteryLevel: 92
```

### Real-time Updates
- Frontend automatically receives new data
- Charts update in real-time
- Status indicators reflect current state

## Troubleshooting

### Common Issues

**Simulator won't start:**
```bash
# Install dependencies
npm install

# Check Node.js version (requires 14+)
node --version

# Run with debug output
DEBUG=* node esp32-simulator.js
```

**Firebase connection errors:**
- Check internet connection
- Verify Firebase configuration in `esp32-simulator.js`
- Ensure Firebase project is active

**No data in dashboard:**
- Wait 5-10 seconds for first reading
- Check browser console for errors
- Verify Firebase rules allow writes

**CSV files not generating:**
- Check `csv-exports/` directory permissions
- Ensure disk space available
- Wait for 50+ readings to trigger auto-save

### Debug Mode
Run with verbose logging:
```bash
DEBUG=* node esp32-simulator.js
```

## For Reports

This simulator is perfect for:
- 📊 **Demonstration**: Show working IoT health monitoring system
- 📈 **Data Analysis**: Generate CSV files for statistical analysis
- 🔐 **Security Testing**: Demonstrate encryption and integrity features
- 📱 **UI Testing**: Test dashboard with realistic data flow
- 📋 **Documentation**: Screenshots with live data

### Sample Data for Reports
Generate 24 hours of data:
```bash
npm run historical
```

This creates realistic patterns:
- Lower heart rate during night hours (65 BPM avg)
- Higher activity during day (78 BPM avg)  
- Natural SpO2 variations (97-100%)
- Body temperature fluctuations (36.2-37.2°C)

Export as CSV for Excel charts and analysis in your report.

## Support

For issues or questions:
1. Check this README
2. Review console output for errors
3. Verify Firebase configuration
4. Test with minimal data first

The simulator provides a complete ESP32 experience without requiring physical hardware!
