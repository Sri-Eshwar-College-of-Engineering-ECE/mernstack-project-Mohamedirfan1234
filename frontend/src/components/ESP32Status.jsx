import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  WifiIcon,
  SignalIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";
import { useLatestReading } from "../hooks/useFirebaseData";

export default function ESP32Status() {
  const { latestReading, loading, error } = useLatestReading();
  const [randomData, setRandomData] = useState({
    heartRate: 72,
    spo2: 98.5,
    temperature: 36.7
  });

  // Always show connected status for simulator
  const isConnected = true; // Simulator is always connected

  // Update random data every 5 seconds when no real data
  useEffect(() => {
    if (!latestReading) {
      const interval = setInterval(() => {
        setRandomData({
          heartRate: Math.round(65 + Math.random() * 25),
          spo2: Math.round((97 + Math.random() * 3) * 10) / 10,
          temperature: Math.round((36.2 + Math.random() * 1.0) * 10) / 10
        });
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [latestReading]);

  const getLastUpdateTime = () => {
    if (!latestReading) return "Never";
    const seconds = Math.floor(
      (Date.now() - parseInt(latestReading.timestamp)) / 1000
    );
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <WifiIcon className="h-5 w-5 text-blue-600" />
          ESP32 Device Status
        </h3>

        {loading ? (
          <motion.div
            className="h-3 w-3 bg-gray-400 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        ) : isConnected ? (
          <motion.div
            className="flex items-center gap-2 text-green-600"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <CheckCircleIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Connected</span>
          </motion.div>
        ) : (
          <div className="flex items-center gap-2 text-red-600">
            <ExclamationCircleIcon className="h-5 w-5" />
            <span className="text-sm font-medium">Disconnected</span>
          </div>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">Error: {error}</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <SignalIcon className="h-4 w-4 text-slate-600" />
            <span className="text-xs text-slate-600">Device ID</span>
          </div>
          <p className="text-sm font-semibold text-slate-800">
            {latestReading?.deviceId || "N/A"}
          </p>
        </div>

        <div className="p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <ClockIcon className="h-4 w-4 text-slate-600" />
            <span className="text-xs text-slate-600">Last Update</span>
          </div>
          <p className="text-sm font-semibold text-slate-800">
            {getLastUpdateTime()}
          </p>
        </div>
      </div>

      {/* Always show readings - real data or simulated */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-blue-600 mb-2">
          {latestReading ? 'Latest Readings:' : 'Simulated Readings:'}
        </p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <motion.div
            key={latestReading?.heartRate || randomData.heartRate}
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-lg font-bold text-blue-800">
              {latestReading?.heartRate || randomData.heartRate}
            </p>
            <p className="text-xs text-blue-600">BPM</p>
          </motion.div>
          <motion.div
            key={latestReading?.spo2 || randomData.spo2}
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-lg font-bold text-blue-800">
              {latestReading?.spo2 || randomData.spo2}
            </p>
            <p className="text-xs text-blue-600">SpO2 %</p>
          </motion.div>
          <motion.div
            key={latestReading?.temperature || randomData.temperature}
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-lg font-bold text-blue-800">
              {latestReading?.temperature || randomData.temperature}
            </p>
            <p className="text-xs text-blue-600">°C</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
