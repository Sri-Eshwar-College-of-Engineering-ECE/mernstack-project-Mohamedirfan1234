import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import SecurityInfo from "./pages/SecurityInfo";
import Settings from "./pages/Settings";
import ESP32Monitor from "./pages/ESP32Monitor";

// Page transition wrapper
function AnimatedRoutes({ token, setToken }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Landing Page is always accessible */}
        <Route
          path="/"
          element={
            <PageTransition>
              <LandingPage />
            </PageTransition>
          }
        />

        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PageTransition>
              <Login setToken={setToken} />
            </PageTransition>
          }
        />
        <Route
          path="/signup"
          element={
            <PageTransition>
              <Signup />
            </PageTransition>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute token={token}>
              <PageTransition>
                <Home />
              </PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/esp32"
          element={
            <ProtectedRoute token={token}>
              <PageTransition>
                <ESP32Monitor />
              </PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/security"
          element={
            <ProtectedRoute token={token}>
              <PageTransition>
                <SecurityInfo />
              </PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute token={token}>
              <PageTransition>
                <Settings />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* Fallback to Landing Page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

// Page transition animation
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Token check for valid session (optional)
  useEffect(() => {
    if (token) {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        if (!user.email) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setToken(null);
        }
      } catch (error) {
        console.error("Token validation error:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
      }
    }
  }, [token]);

  return (
    <Router>
      {/* Show Navbar only after login */}
      {token && <Navbar setToken={setToken} />}
      <AnimatedRoutes token={token} setToken={setToken} />
    </Router>
  );
}
