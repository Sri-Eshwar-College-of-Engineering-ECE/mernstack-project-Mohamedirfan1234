import { useState, useEffect } from 'react';
import { ref, onValue, query, orderByKey, limitToLast } from 'firebase/database';
import { database } from '../firebase';
import { processEncryptedReading, getEncryptionStatus } from '../utils/encryption';

/**
 * Custom hook to fetch real-time encrypted data from Firebase Realtime Database
 * Listens to /readings path for ESP32 encrypted sensor data
 * Automatically decrypts AES-256 encrypted data and verifies integrity
 */
export const useFirebaseData = (limit = 10) => {
  const [data, setData] = useState([]);
  const [latestReading, setLatestReading] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [encryptionStatus, setEncryptionStatus] = useState(null);

  useEffect(() => {
    try {
      console.log('🔄 Setting up Firebase listener for encrypted data...');
      
      // Get encryption status
      setEncryptionStatus(getEncryptionStatus());
      
      // Reference to the readings path
      const readingsRef = ref(database, 'readings');
      
      // Query to get the last N readings
      const readingsQuery = query(readingsRef, orderByKey(), limitToLast(limit));

      // Listen for real-time updates
      const unsubscribe = onValue(
        readingsQuery,
        (snapshot) => {
          if (snapshot.exists()) {
            console.log('📥 Received data from Firebase');
            const readings = [];
            
            snapshot.forEach((childSnapshot) => {
              const rawReading = childSnapshot.val();
              
              // Check if data is encrypted
              if (rawReading.encrypted && rawReading.encryptedData) {
                console.log('🔓 Processing encrypted reading:', childSnapshot.key);
                
                // Decrypt the reading
                const decryptedReading = processEncryptedReading(rawReading);
                
                if (decryptedReading) {
                  readings.push({
                    id: childSnapshot.key,
                    ...decryptedReading
                  });
                } else {
                  console.error('❌ Failed to decrypt reading:', childSnapshot.key);
                }
              } else {
                // Non-encrypted reading (legacy data)
                console.log('📄 Processing plain reading:', childSnapshot.key);
                readings.push({
                  id: childSnapshot.key,
                  ...rawReading,
                  encrypted: false
                });
              }
            });

            // Sort by timestamp (newest first)
            readings.sort((a, b) => b.timestamp - a.timestamp);

            console.log(`✅ Processed ${readings.length} readings`);
            setData(readings);
            setLatestReading(readings[0]); // Most recent reading
            setLoading(false);
            setError(null);
          } else {
            console.log('📭 No data in Firebase');
            setData([]);
            setLatestReading(null);
            setLoading(false);
          }
        },
        (error) => {
          console.error('❌ Firebase read error:', error);
          setError(error.message);
          setLoading(false);
        }
      );

      // Cleanup subscription on unmount
      return () => {
        console.log('🔌 Disconnecting Firebase listener');
        unsubscribe();
      };
    } catch (err) {
      console.error('❌ Firebase setup error:', err);
      setError(err.message);
      setLoading(false);
    }
  }, [limit]);

  return { data, latestReading, loading, error, encryptionStatus };
};

/**
 * Hook to get only the latest reading
 */
export const useLatestReading = () => {
  const { latestReading, loading, error } = useFirebaseData(1);
  return { latestReading, loading, error };
};
