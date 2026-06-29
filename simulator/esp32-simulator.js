/**
 * ESP32 Health Monitor Simulator
 * Generates realistic dummy health data and stores it in Firebase
 * Simulates continuous ESP32 device operation with AES encryption
 */

import { initializeApp } from 'firebase/app';
import { getDatabase, ref, push, set } from 'firebase/database';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

// Firebase configuration (same as frontend)
const firebaseConfig = {
  apiKey: "AIzaSyDUUnFLRV0OLvY5k-s1fS24HI86EBeQs0s",
  authDomain: "smartgateway-backend.firebaseapp.com",
  databaseURL: "https://smartgateway-backend-default-rtdb.firebaseio.com",
  projectId: "smartgateway-backend",
  storageBucket: "smartgateway-backend.firebasestorage.app",
  messagingSenderId: "664031920871",
  appId: "1:664031920871:web:49b65075097e4e19fd5842",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// AES Encryption Configuration
const ENCRYPTION_KEY = 'SmartGatewayIoT2024SecureKey32!'; // 32 bytes for AES-256
const HMAC_SECRET = 'HMACSecretKey2024ForIntegrity!'; // HMAC secret

class ESP32Simulator {
  constructor() {
    this.deviceId = 'ESP32_SIM_001';
    this.isRunning = false;
    this.interval = null;
    this.dataHistory = [];
    
    // Realistic health parameter ranges
    this.healthParams = {
      heartRate: { min: 60, max: 100, current: 72 },
      spo2: { min: 95, max: 100, current: 98 },
      temperature: { min: 36.0, max: 37.5, current: 36.5 }
    };
    
    console.log('🔧 ESP32 Simulator initialized');
    console.log(`📱 Device ID: ${this.deviceId}`);
  }

  // Generate realistic health data with natural variations
  generateHealthData() {
    const now = Date.now();
    
    // Add natural variations to health parameters
    this.healthParams.heartRate.current += (Math.random() - 0.5) * 4;
    this.healthParams.spo2.current += (Math.random() - 0.5) * 1;
    this.healthParams.temperature.current += (Math.random() - 0.5) * 0.2;
    
    // Keep values within realistic ranges
    this.healthParams.heartRate.current = Math.max(
      this.healthParams.heartRate.min,
      Math.min(this.healthParams.heartRate.max, this.healthParams.heartRate.current)
    );
    
    this.healthParams.spo2.current = Math.max(
      this.healthParams.spo2.min,
      Math.min(this.healthParams.spo2.max, this.healthParams.spo2.current)
    );
    
    this.healthParams.temperature.current = Math.max(
      this.healthParams.temperature.min,
      Math.min(this.healthParams.temperature.max, this.healthParams.temperature.current)
    );

    return {
      timestamp: now,
      deviceId: this.deviceId,
      heartRate: Math.round(this.healthParams.heartRate.current),
      spo2: Math.round(this.healthParams.spo2.current * 10) / 10,
      temperature: Math.round(this.healthParams.temperature.current * 10) / 10,
      source: 'SIMULATOR',
      batteryLevel: Math.round(85 + Math.random() * 15), // 85-100%
      signalStrength: Math.round(-40 - Math.random() * 20), // -40 to -60 dBm
      uptime: Math.floor((now - this.startTime) / 1000) // seconds since start
    };
  }

  // AES-256-CBC Encryption
  encryptData(data) {
    try {
      const iv = crypto.randomBytes(16);
      const cipher = crypto.createCipher('aes-256-cbc', ENCRYPTION_KEY);
      
      let encrypted = cipher.update(JSON.stringify(data), 'utf8', 'hex');
      encrypted += cipher.final('hex');
      
      return {
        encryptedData: encrypted,
        iv: iv.toString('hex')
      };
    } catch (error) {
      console.error('❌ Encryption error:', error);
      return null;
    }
  }

  // Generate HMAC for integrity verification
  generateHMAC(data) {
    try {
      const hmac = crypto.createHmac('sha256', HMAC_SECRET);
      hmac.update(JSON.stringify(data));
      return hmac.digest('hex');
    } catch (error) {
      console.error('❌ HMAC generation error:', error);
      return null;
    }
  }

  // Create encrypted reading for Firebase
  createEncryptedReading(healthData) {
    const encrypted = this.encryptData(healthData);
    if (!encrypted) return null;

    const reading = {
      timestamp: healthData.timestamp,
      deviceId: this.deviceId,
      encrypted: true,
      encryptedData: encrypted.encryptedData,
      iv: encrypted.iv,
      source: 'SIMULATOR',
      batteryLevel: healthData.batteryLevel,
      signalStrength: healthData.signalStrength,
      uptime: healthData.uptime
    };

    // Add HMAC for integrity
    reading.hmac = this.generateHMAC(reading);
    reading.integrityValid = true;

    return reading;
  }

  // Store data in Firebase
  async storeInFirebase(reading) {
    try {
      const readingsRef = ref(database, 'readings');
      await push(readingsRef, reading);
      console.log('✅ Data stored in Firebase');
      return true;
    } catch (error) {
      console.error('❌ Firebase storage error:', error);
      return false;
    }
  }

  // Update device status in Firebase
  async updateDeviceStatus() {
    try {
      const statusRef = ref(database, `devices/${this.deviceId}`);
      const status = {
        deviceId: this.deviceId,
        status: 'connected',
        lastSeen: Date.now(),
        type: 'ESP32_SIMULATOR',
        version: '1.0.0',
        batteryLevel: Math.round(85 + Math.random() * 15),
        signalStrength: Math.round(-40 - Math.random() * 20),
        uptime: Math.floor((Date.now() - this.startTime) / 1000),
        location: 'Simulation Lab',
        encrypted: true
      };
      
      await set(statusRef, status);
      console.log('📡 Device status updated');
    } catch (error) {
      console.error('❌ Device status update error:', error);
    }
  }

  // Save data to CSV file
  saveToCSV() {
    try {
      const csvDir = path.join(process.cwd(), 'csv-exports');
      if (!fs.existsSync(csvDir)) {
        fs.mkdirSync(csvDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `esp32-health-data-${timestamp}.csv`;
      const filepath = path.join(csvDir, filename);

      // CSV headers
      const headers = [
        'Timestamp',
        'DateTime',
        'Device ID',
        'Heart Rate (BPM)',
        'SpO2 (%)',
        'Temperature (°C)',
        'Battery Level (%)',
        'Signal Strength (dBm)',
        'Uptime (s)',
        'Source',
        'Encrypted'
      ].join(',');

      // CSV data
      const csvData = this.dataHistory.map(data => [
        data.timestamp,
        new Date(data.timestamp).toISOString(),
        data.deviceId,
        data.heartRate,
        data.spo2,
        data.temperature,
        data.batteryLevel,
        data.signalStrength,
        data.uptime,
        data.source,
        'Yes'
      ].join(',')).join('\n');

      const csvContent = headers + '\n' + csvData;
      fs.writeFileSync(filepath, csvContent);

      console.log(`📊 CSV file saved: ${filename}`);
      console.log(`📁 Location: ${filepath}`);
      console.log(`📈 Records: ${this.dataHistory.length}`);
      
      return { filename, filepath, records: this.dataHistory.length };
    } catch (error) {
      console.error('❌ CSV save error:', error);
      return null;
    }
  }

  // Generate batch historical data
  generateHistoricalData(hours = 24) {
    console.log(`📚 Generating ${hours} hours of historical data...`);
    
    const now = Date.now();
    const interval = 5 * 60 * 1000; // 5 minutes
    const totalReadings = (hours * 60 * 60 * 1000) / interval;
    
    const historicalData = [];
    
    for (let i = 0; i < totalReadings; i++) {
      const timestamp = now - (totalReadings - i) * interval;
      
      // Create realistic data with daily patterns
      const hourOfDay = new Date(timestamp).getHours();
      
      // Simulate daily patterns (lower HR at night, etc.)
      let baseHR = 72;
      if (hourOfDay >= 22 || hourOfDay <= 6) {
        baseHR = 65; // Lower at night
      } else if (hourOfDay >= 10 && hourOfDay <= 16) {
        baseHR = 78; // Higher during day
      }
      
      const data = {
        timestamp,
        deviceId: this.deviceId,
        heartRate: Math.round(baseHR + (Math.random() - 0.5) * 8),
        spo2: Math.round((97 + Math.random() * 3) * 10) / 10,
        temperature: Math.round((36.2 + Math.random() * 1.0) * 10) / 10,
        source: 'SIMULATOR',
        batteryLevel: Math.max(20, 100 - (i / totalReadings) * 80), // Gradual battery drain
        signalStrength: Math.round(-45 - Math.random() * 15),
        uptime: i * (interval / 1000)
      };
      
      historicalData.push(data);
    }
    
    console.log(`✅ Generated ${historicalData.length} historical readings`);
    return historicalData;
  }

  // Store historical data in Firebase
  async storeHistoricalData(historicalData) {
    console.log('📤 Uploading historical data to Firebase...');
    
    try {
      const batchSize = 50; // Upload in batches to avoid overwhelming Firebase
      
      for (let i = 0; i < historicalData.length; i += batchSize) {
        const batch = historicalData.slice(i, i + batchSize);
        
        for (const data of batch) {
          const encryptedReading = this.createEncryptedReading(data);
          if (encryptedReading) {
            await this.storeInFirebase(encryptedReading);
          }
        }
        
        console.log(`📊 Uploaded batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(historicalData.length/batchSize)}`);
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      console.log('✅ Historical data upload complete');
    } catch (error) {
      console.error('❌ Historical data upload error:', error);
    }
  }

  // Start the simulator
  async start() {
    if (this.isRunning) {
      console.log('⚠️ Simulator is already running');
      return;
    }

    this.isRunning = true;
    this.startTime = Date.now();
    
    console.log('🚀 Starting ESP32 Health Monitor Simulator...');
    console.log('📡 Device Status: CONNECTED');
    console.log('🔐 Encryption: AES-256-CBC + HMAC');
    console.log('⏱️ Data Interval: 5 seconds');
    
    // Update device status immediately
    await this.updateDeviceStatus();
    
    // Start data generation loop
    this.interval = setInterval(async () => {
      try {
        // Generate health data
        const healthData = this.generateHealthData();
        this.dataHistory.push(healthData);
        
        // Create encrypted reading
        const encryptedReading = this.createEncryptedReading(healthData);
        
        if (encryptedReading) {
          // Store in Firebase
          await this.storeInFirebase(encryptedReading);
          
          // Update device status every 10 readings
          if (this.dataHistory.length % 10 === 0) {
            await this.updateDeviceStatus();
          }
          
          console.log(`📊 Reading ${this.dataHistory.length}: HR=${healthData.heartRate}, SpO2=${healthData.spo2}%, Temp=${healthData.temperature}°C`);
        }
        
        // Auto-save CSV every 50 readings
        if (this.dataHistory.length % 50 === 0) {
          this.saveToCSV();
        }
        
      } catch (error) {
        console.error('❌ Simulation error:', error);
      }
    }, 5000); // 5 seconds interval

    // Update device status every 30 seconds
    setInterval(() => {
      if (this.isRunning) {
        this.updateDeviceStatus();
      }
    }, 30000);
  }

  // Stop the simulator
  stop() {
    if (!this.isRunning) {
      console.log('⚠️ Simulator is not running');
      return;
    }

    this.isRunning = false;
    
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }

    console.log('🛑 ESP32 Simulator stopped');
    console.log(`📊 Total readings generated: ${this.dataHistory.length}`);
    
    // Save final CSV
    const csvResult = this.saveToCSV();
    if (csvResult) {
      console.log('💾 Final data export completed');
    }
  }

  // Get simulator statistics
  getStats() {
    const uptime = this.isRunning ? Date.now() - this.startTime : 0;
    
    return {
      deviceId: this.deviceId,
      isRunning: this.isRunning,
      uptime: Math.floor(uptime / 1000),
      totalReadings: this.dataHistory.length,
      avgHeartRate: this.dataHistory.length > 0 ? 
        Math.round(this.dataHistory.reduce((sum, d) => sum + d.heartRate, 0) / this.dataHistory.length) : 0,
      avgSpO2: this.dataHistory.length > 0 ? 
        Math.round(this.dataHistory.reduce((sum, d) => sum + d.spo2, 0) / this.dataHistory.length * 10) / 10 : 0,
      avgTemperature: this.dataHistory.length > 0 ? 
        Math.round(this.dataHistory.reduce((sum, d) => sum + d.temperature, 0) / this.dataHistory.length * 10) / 10 : 0
    };
  }
}

// CLI Interface
async function main() {
  const simulator = new ESP32Simulator();
  
  console.log('🏥 ESP32 Health Monitor Simulator');
  console.log('================================');
  
  // Handle command line arguments
  const args = process.argv.slice(2);
  
  if (args.includes('--historical')) {
    console.log('📚 Generating historical data...');
    const hours = parseInt(args[args.indexOf('--historical') + 1]) || 24;
    const historicalData = simulator.generateHistoricalData(hours);
    await simulator.storeHistoricalData(historicalData);
    
    // Save historical data to CSV
    simulator.dataHistory = historicalData;
    simulator.saveToCSV();
    
    console.log('✅ Historical data generation complete');
    process.exit(0);
  }
  
  // Start real-time simulation
  await simulator.start();
  
  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n🛑 Received shutdown signal...');
    simulator.stop();
    process.exit(0);
  });
  
  // Display stats every 30 seconds
  setInterval(() => {
    const stats = simulator.getStats();
    console.log('\n📊 Simulator Statistics:');
    console.log(`   Device: ${stats.deviceId}`);
    console.log(`   Status: ${stats.isRunning ? 'RUNNING' : 'STOPPED'}`);
    console.log(`   Uptime: ${stats.uptime}s`);
    console.log(`   Readings: ${stats.totalReadings}`);
    console.log(`   Avg HR: ${stats.avgHeartRate} BPM`);
    console.log(`   Avg SpO2: ${stats.avgSpO2}%`);
    console.log(`   Avg Temp: ${stats.avgTemperature}°C`);
    console.log('');
  }, 30000);
}

// Export for use as module
export default ESP32Simulator;

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}
