const express = require("express");
const admin = require("firebase-admin");
const jwt = require("jsonwebtoken");

const router = express.Router();


router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    const user = await admin.auth().createUser({
      email,
      password,
      displayName: name,
    });

   
    const db = admin.database();
    await db.ref(`users/${user.uid}`).set({
      name,
      email,
      createdAt: admin.database.ServerValue.TIMESTAMP,
      lastLogin: admin.database.ServerValue.TIMESTAMP
    });

    res.json({ 
      message: "User created successfully", 
      uid: user.uid,
      email: user.email,
      name: user.displayName
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(400).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { idToken } = req.body; 

    if (!idToken) {
      return res.status(400).json({ error: "ID token is required" });
    }

    
    const decoded = await admin.auth().verifyIdToken(idToken);

    
    const db = admin.database();
    await db.ref(`users/${decoded.uid}/lastLogin`).set(admin.database.ServerValue.TIMESTAMP);


    const jwtSecret = process.env.JWT_SECRET || "supersecret";
    const token = jwt.sign({ uid: decoded.uid }, jwtSecret, {
      expiresIn: "1d",
    });

    res.json({ 
      message: "Login successful", 
      token, 
      user: {
        uid: decoded.uid,
        email: decoded.email,
        name: decoded.name || decoded.display_name
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(401).json({ error: "Invalid token or login failed" });
  }
});


router.post("/verify", async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ error: "ID token is required" });
    }

    const decoded = await admin.auth().verifyIdToken(idToken);
    
    res.json({ 
      valid: true, 
      user: {
        uid: decoded.uid,
        email: decoded.email,
        name: decoded.name || decoded.display_name
      }
    });
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
});


router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
});

module.exports = router;
