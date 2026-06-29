import { 
  ref, 
  push, 
  set, 
  get, 
  query, 
  orderByChild, 
  equalTo, 
  limitToLast,
  onValue,
  off
} from "firebase/database";
import { database } from "../firebase";
import { processEncryptedReading, verifyDataIntegrity } from "../utils/encryption";

class FirebaseService {
  // User management
  async createUserProfile(uid, userData) {
    try {
      const userRef = ref(database, `users/${uid}`);
      await set(userRef, {
        ...userData,
        createdAt: Date.now(),
        lastLogin: Date.now()
      });
      return { success: true };
    } catch (error) {
      console.error("Error creating user profile:", error);
      throw error;
    }
  }

  async updateUserProfile(uid, updates) {
    try {
      const userRef = ref(database, `users/${uid}`);
      await set(userRef, {
        ...updates,
        lastUpdated: Date.now()
      });
      return { success: true };
    } catch (error) {
      console.error("Error updating user profile:", error);
      throw error;
    }
  }

  async getUserProfile(uid) {
    try {
      const userRef = ref(database, `users/${uid}`);
      const snapshot = await get(userRef);
      return snapshot.exists() ? snapshot.val() : null;
    } catch (error) {
      console.error("Error getting user profile:", error);
      throw error;
    }
  }

  // IoT Data management
  async saveSensorReading(uid, readingData) {
    try {
      const readingsRef = ref(database, "iotData");
      const newReadingRef = push(readingsRef);
      
      const reading = {
        ...readingData,
        user: uid,
        timestamp: Date.now(),
        id: newReadingRef.key
      };

      await set(newReadingRef, reading);
      return { success: true, id: newReadingRef.key, reading };
    } catch (error) {
      console.error("Error saving sensor reading:", error);
      throw error;
    }
  }

  async getUserReadings(uid, limit = 50) {
    try {
      const readingsRef = ref(database, "iotData");
      const userReadingsQuery = query(
        readingsRef,
        orderByChild("user"),
        equalTo(uid),
        limitToLast(limit)
      );

      const snapshot = await get(userReadingsQuery);
      
      if (!snapshot.exists()) {
        return [];
      }

      const readings = [];
      snapshot.forEach((childSnapshot) => {
        readings.push({
          id: childSnapshot.key,
          ...childSnapshot.val()
        });
      });

      return readings.reverse(); // Most recent first
    } catch (error) {
      console.error("Error getting user readings:", error);
      throw error;
    }
  }

  // Real-time data subscription
  subscribeToUserReadings(uid, callback, limit = 20) {
    const readingsRef = ref(database, "iotData");
    const userReadingsQuery = query(
      readingsRef,
      orderByChild("user"),
      equalTo(uid),
      limitToLast(limit)
    );

    const unsubscribe = onValue(userReadingsQuery, (snapshot) => {
      if (!snapshot.exists()) {
        callback([]);
        return;
      }

      const readings = [];
      snapshot.forEach((childSnapshot) => {
        readings.push({
          id: childSnapshot.key,
          ...childSnapshot.val()
        });
      });

      callback(readings.reverse()); // Most recent first
    });

    return unsubscribe;
  }

  // Analytics and statistics
  async getUserStats(uid) {
    try {
      const readings = await this.getUserReadings(uid, 100);
      
      if (readings.length === 0) {
        return {
          totalReadings: 0,
          averageHeartRate: 0,
          averageSpO2: 0,
          averageTemperature: 0,
          lastReading: null
        };
      }

      const heartRates = readings.map(r => r.heartRate).filter(Boolean);
      const spo2Values = readings.map(r => r.spo2).filter(Boolean);
      const temperatures = readings.map(r => r.temperature).filter(Boolean);

      return {
        totalReadings: readings.length,
        averageHeartRate: heartRates.length > 0 ? 
          Math.round(heartRates.reduce((a, b) => a + b, 0) / heartRates.length) : 0,
        averageSpO2: spo2Values.length > 0 ? 
          Math.round(spo2Values.reduce((a, b) => a + b, 0) / spo2Values.length) : 0,
        averageTemperature: temperatures.length > 0 ? 
          Math.round((temperatures.reduce((a, b) => a + b, 0) / temperatures.length) * 10) / 10 : 0,
        lastReading: readings[0] || null
      };
    } catch (error) {
      console.error("Error getting user stats:", error);
      throw error;
    }
  }

  // Health alerts
  checkHealthAlerts(reading) {
    const alerts = [];

    if (reading.heartRate < 60 || reading.heartRate > 100) {
      alerts.push({
        type: "heartRate",
        message: `Heart rate ${reading.heartRate} BPM is outside normal range (60-100 BPM)`,
        severity: reading.heartRate < 50 || reading.heartRate > 110 ? "high" : "medium"
      });
    }

    if (reading.spo2 < 95) {
      alerts.push({
        type: "spo2",
        message: `SpO2 ${reading.spo2}% is below normal range (95-100%)`,
        severity: reading.spo2 < 90 ? "high" : "medium"
      });
    }

    if (reading.temperature < 36 || reading.temperature > 37.5) {
      alerts.push({
        type: "temperature",
        message: `Temperature ${reading.temperature}°C is outside normal range (36-37.5°C)`,
        severity: reading.temperature < 35 || reading.temperature > 38 ? "high" : "medium"
      });
    }

    return alerts;
  }

  // ============================================
  // ESP32 ENCRYPTED DATA FUNCTIONS
  // ============================================

  /**
   * Subscribe to real-time encrypted readings from ESP32
   * @param {function} callback - Callback function to receive decrypted readings
   * @param {number} limit - Number of recent readings to fetch
   * @returns {function} - Unsubscribe function
   */
  subscribeToEncryptedReadings(callback, limit = 50) {
    console.log('🔄 Subscribing to encrypted readings from ESP32...');
    
    const readingsRef = ref(database, '/readings');
    const readingsQuery = query(readingsRef, limitToLast(limit));

    const unsubscribe = onValue(readingsQuery, (snapshot) => {
      if (!snapshot.exists()) {
        console.log('📭 No readings found');
        callback([]);
        return;
      }

      const readings = [];
      snapshot.forEach((childSnapshot) => {
        const rawReading = childSnapshot.val();
        
        // Process encrypted reading
        if (rawReading.encrypted && rawReading.encryptedData) {
          const decryptedReading = processEncryptedReading(rawReading);
          
          if (decryptedReading) {
            readings.push({
              id: childSnapshot.key,
              ...decryptedReading
            });
          }
        } else {
          // Non-encrypted reading
          readings.push({
            id: childSnapshot.key,
            ...rawReading
          });
        }
      });

      console.log(`📊 Processed ${readings.length} readings`);
      callback(readings.reverse()); // Most recent first
    }, (error) => {
      console.error('❌ Firebase subscription error:', error);
      callback([]);
    });

    return unsubscribe;
  }

  /**
   * Get latest encrypted reading from ESP32
   * @returns {Object|null} - Latest decrypted reading
   */
  async getLatestReading() {
    try {
      const readingsRef = ref(database, '/readings');
      const latestQuery = query(readingsRef, limitToLast(1));
      
      const snapshot = await get(latestQuery);
      
      if (!snapshot.exists()) {
        return null;
      }

      let latestReading = null;
      snapshot.forEach((childSnapshot) => {
        const rawReading = childSnapshot.val();
        
        if (rawReading.encrypted && rawReading.encryptedData) {
          latestReading = processEncryptedReading(rawReading);
        } else {
          latestReading = rawReading;
        }
        
        if (latestReading) {
          latestReading.id = childSnapshot.key;
        }
      });

      return latestReading;
    } catch (error) {
      console.error('❌ Error getting latest reading:', error);
      return null;
    }
  }

  /**
   * Get all encrypted readings with decryption
   * @param {number} limit - Number of readings to fetch
   * @returns {Array} - Array of decrypted readings
   */
  async getAllReadings(limit = 100) {
    try {
      const readingsRef = ref(database, '/readings');
      const readingsQuery = query(readingsRef, limitToLast(limit));
      
      const snapshot = await get(readingsQuery);
      
      if (!snapshot.exists()) {
        return [];
      }

      const readings = [];
      snapshot.forEach((childSnapshot) => {
        const rawReading = childSnapshot.val();
        
        if (rawReading.encrypted && rawReading.encryptedData) {
          const decryptedReading = processEncryptedReading(rawReading);
          if (decryptedReading) {
            readings.push({
              id: childSnapshot.key,
              ...decryptedReading
            });
          }
        } else {
          readings.push({
            id: childSnapshot.key,
            ...rawReading
          });
        }
      });

      return readings.reverse(); // Most recent first
    } catch (error) {
      console.error('❌ Error getting all readings:', error);
      return [];
    }
  }

  /**
   * Get statistics from encrypted readings
   * @param {number} limit - Number of readings to analyze
   * @returns {Object} - Statistics object
   */
  async getEncryptedStats(limit = 100) {
    try {
      const readings = await this.getAllReadings(limit);
      
      if (readings.length === 0) {
        return {
          totalReadings: 0,
          encryptedReadings: 0,
          averageHeartRate: 0,
          averageSpO2: 0,
          averageTemperature: 0,
          lastReading: null,
          integrityChecks: { passed: 0, failed: 0 }
        };
      }

      const heartRates = readings.map(r => r.heartRate).filter(Boolean);
      const spo2Values = readings.map(r => r.spo2).filter(Boolean);
      const temperatures = readings.map(r => r.temperature).filter(Boolean);
      
      const encryptedCount = readings.filter(r => r.encrypted).length;
      const integrityPassed = readings.filter(r => r.integrityValid === true).length;
      const integrityFailed = readings.filter(r => r.integrityValid === false).length;

      return {
        totalReadings: readings.length,
        encryptedReadings: encryptedCount,
        averageHeartRate: heartRates.length > 0 ? 
          Math.round(heartRates.reduce((a, b) => a + b, 0) / heartRates.length) : 0,
        averageSpO2: spo2Values.length > 0 ? 
          Math.round(spo2Values.reduce((a, b) => a + b, 0) / spo2Values.length) : 0,
        averageTemperature: temperatures.length > 0 ? 
          Math.round((temperatures.reduce((a, b) => a + b, 0) / temperatures.length) * 10) / 10 : 0,
        lastReading: readings[0] || null,
        integrityChecks: {
          passed: integrityPassed,
          failed: integrityFailed
        }
      };
    } catch (error) {
      console.error('❌ Error getting encrypted stats:', error);
      throw error;
    }
  }
}

export default new FirebaseService();