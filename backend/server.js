const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

if (!admin.apps.length) {
  try {
    if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
      throw new Error("Firebase service account not found");
    }

    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: process.env.FIREBASE_DATABASE_URL,
    });

    console.log("Firebase initialized with service account");
  } catch (error) {
    console.error(
      "Firebase init error → Using default credentials:",
      error.message
    );

    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      databaseURL: process.env.FIREBASE_DATABASE_URL,
    });
  }
}


const authRoutes = require("./routes/auth");
const dataRoutes = require("./routes/data");

app.use("/api/auth", authRoutes);
app.use("/api", dataRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    message: "Smart Gateway IoT Backend is running!",
    timestamp: new Date().toISOString(),
  });
});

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

app.get("/api/profile", verifyToken, (req, res) => {
  res.json({ message: "Secure profile data", user: req.user });
});

app.post("/api/data", verifyToken, async (req, res) => {
  const { sensor, value } = req.body;

  try {
    const db = admin.database();
    await db.ref("iotData").push({
      sensor,
      value,
      user: req.user.uid,
      timestamp: admin.database.ServerValue.TIMESTAMP,
    });
    res.json({ message: "Data stored successfully" });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: "Failed to store data" });
  }
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(` Smart Gateway IoT Backend running on port ${PORT}`);
  console.log(` Health check: http://localhost:${PORT}/api/health`);
});
