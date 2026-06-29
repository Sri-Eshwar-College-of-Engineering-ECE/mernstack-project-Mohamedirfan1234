import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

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

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Firebase Realtime Database and get a reference to the service
export const database = getDatabase(app);

export default app;