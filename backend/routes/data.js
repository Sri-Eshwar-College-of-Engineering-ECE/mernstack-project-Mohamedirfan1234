const express = require("express");
const admin = require("firebase-admin");
const router = express.Router();


async function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
}


router.get("/readings", verifyToken, async (req, res) => {
  try {
    const db = admin.database();
    const snapshot = await db.ref("iotData").orderByChild("user").equalTo(req.user.uid).limitToLast(50).once("value");
    const data = snapshot.val();
    
    if (!data) {
      return res.json([]);
    }

 
    const readings = Object.keys(data).map(key => ({
      id: key,
      ...data[key],
      timestamp: data[key].timestamp ? new Date(data[key].timestamp) : new Date()
    }));

    res.json(readings);
  } catch (error) {
    console.error("Error fetching readings:", error);
    res.status(500).json({ error: "Failed to fetch readings" });
  }
});


router.post("/readings", verifyToken, async (req, res) => {
  try {
    const { heartRate, spo2, temperature } = req.body;
    
    if (!heartRate || !spo2 || !temperature) {
      return res.status(400).json({ error: "Missing required sensor data" });
    }

    const db = admin.database();
    const newReading = {
      heartRate: parseInt(heartRate),
      spo2: parseInt(spo2),
      temperature: parseFloat(temperature),
      user: req.user.uid,
      timestamp: admin.database.ServerValue.TIMESTAMP
    };

    const ref = await db.ref("iotData").push(newReading);
    
    res.json({ 
      message: "Reading saved successfully", 
      id: ref.key,
      reading: { id: ref.key, ...newReading }
    });
  } catch (error) {
    console.error("Error saving reading:", error);
    res.status(500).json({ error: "Failed to save reading" });
  }
});


router.get("/profile", verifyToken, (req, res) => {
  res.json({ 
    message: "User profile data", 
    user: {
      uid: req.user.uid,
      email: req.user.email,
      name: req.user.name || req.user.display_name
    }
  });
});

module.exports = router;
