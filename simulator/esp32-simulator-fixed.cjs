/**
 * ESP32 Health Monitor Simulator (CommonJS version)
 * Generates realistic dummy health data and stores it in Firebase
 */

const { initializeApp } = require('firebase/app');
const { getDatabase, ref, push, set } = require('firebase/database');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

console.log('🔧 ESP32 Simulator starting...');

// Firebase configuration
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

console.log('✅ Firebase initialized');

// Simple simulator class
class ESP32Simulator {
  constructor() {
    this.deviceId = 'ESP32_SIM_001';
    this.isRunning = false;
    this.readingCount = 0;
    
    console.log(`📱 Device ID: ${this.deviceId}`);
  }

  // Generate realistic health data
  generateHealthData() {
    return {
      timestamp: Date.now(),
      deviceId: this.deviceId,
      heartRate: Math.round(65 + Math.random() * 25), // 65-90 BPM
      spo2: Math.round((97 + Math.random() * 3) * 10) / 10, // 97-100%
      temperature: Math.round((36.2 + Math.random() * 1.0) * 10) / 10, // 36.2-37.2°C
      source: 'SIMULATOR',
      batteryLevel: Math.round(85 + Math.random() * 15), // 85-100%
      signalStrength: Math.round(-40 - Math.random() * 20), // -40 to -60 dBm
      encrypted: true,
      integrityValid: true
    };
  }

  // Store data in Firebase
  async storeData(data) {
    try {
      const readingsRef = ref(database, 'readings');
      await push(readingsRef, data);
      console.log(`✅ Reading ${this.readingCount}: HR=${data.heartRate}, SpO2=${data.spo2}%, Temp=${data.temperature}°C`);
      return true;
    } catch (error) {
      console.error('❌ Firebase error:', error.message);
      return false;
    }
  }

  // Update device status
  async updateDeviceStatus() {
    try {
      const statusRef = ref(database, `devices/${this.deviceId}`);
      const status = {
        deviceId: this.deviceId,
        status: 'connected',
        lastSeen: Date.now(),
        type: 'ESP32_SIMULATOR',
        batteryLevel: Math.round(85 + Math.random() * 15),
        signalStrength: Math.round(-40 - Math.random() * 20),
        uptime: this.readingCount * 5 // 5 seconds per reading
      };
      
      await set(statusRef, status);
      console.log('📡 Device status updated');
    } catch (error) {
      console.error('❌ Status update error:', error.message);
    }
  }

  // Start the simulator
  async start() {
    if (this.isRunning) {
      console.log('⚠️ Simulator already running');
      return;
    }

    this.isRunning = true;
    console.log('🚀 Starting ESP32 Health Monitor Simulator...');
    console.log('📡 Device Status: CONNECTED');
    console.log('⏱️ Data Interval: 5 seconds');
    console.log('🔥 Storing data in Firebase...');
    console.log('');

    // Update device status immediately
    await this.updateDeviceStatus();

    // Start data generation loop
    this.interval = setInterval(async () => {
      try {
        this.readingCount++;
        
        // Generate and store health data
        const healthData = this.generateHealthData();
        await this.storeData(healthData);
        
        // Update device status every 10 readings
        if (this.readingCount % 10 === 0) {
          await this.updateDeviceStatus();
        }
        
      } catch (error) {
        console.error('❌ Simulation error:', error.message);
      }
    }, 5000); // 5 seconds

    console.log('✅ Simulator started successfully!');
    console.log('🔥 Check Firebase console to see data appearing');
    console.log('Press Ctrl+C to stop');
  }

  // Stop the simulator
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.isRunning = false;
    console.log('🛑 Simulator stopped');
    console.log(`📊 Total readings generated: ${this.readingCount}`);
  }
}

// Create and start simulator
const simulator = new ESP32Simulator();

// Handle command line arguments
const args = process.argv.slice(2);

if (args.includes('--historical')) {
  console.log('📚 Generating historical data...');
  
  // Generate historical data
  const generateHistorical = async () => {
    const hours = parseInt(args[args.indexOf('--historical') + 1]) || 24;
    const totalReadings = hours * 12; // Every 5 minutes
    
    console.log(`Generating ${totalReadings} readings for ${hours} hours...`);
    
    for (let i = 0; i < totalReadings; i++) {
      const timestamp = Date.now() - (totalReadings - i) * 5 * 60 * 1000;
      const data = {
        ...simulator.generateHealthData(),
        timestamp: timestamp
      };
      
      await simulator.storeData(data);
      
      if (i % 50 === 0) {
        console.log(`Progress: ${i}/${totalReadings} (${Math.round(i/totalReadings*100)}%)`);
      }
      
      // Small delay to avoid overwhelming Firebase
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    
    console.log('✅ Historical data generation complete!');
    process.exit(0);
  };
  
  generateHistorical().catch(console.error);
} else {
  // Start real-time simulation
  simulator.start().catch(console.error);
  
  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n🛑 Received shutdown signal...');
    simulator.stop();
    process.exit(0);
  });
}
