// Simple Firebase connection test
console.log('🔧 Testing Firebase connection...');

try {
  // Test if we can import Firebase
  const { initializeApp } = require('firebase/app');
  const { getDatabase, ref, set } = require('firebase/database');
  
  console.log('✅ Firebase modules imported successfully');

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
  
  console.log('✅ Firebase initialized successfully');

  // Test writing data
  const testRef = ref(database, 'test/connection');
  set(testRef, {
    timestamp: Date.now(),
    message: 'Firebase connection test successful',
    deviceId: 'ESP32_SIM_001'
  }).then(() => {
    console.log('✅ Test data written to Firebase successfully!');
    console.log('🔥 Check your Firebase console - you should see data under /test/connection');
    process.exit(0);
  }).catch((error) => {
    console.error('❌ Firebase write error:', error);
    process.exit(1);
  });

} catch (error) {
  console.error('❌ Error:', error.message);
  console.log('💡 Try running: npm install firebase');
  process.exit(1);
}
