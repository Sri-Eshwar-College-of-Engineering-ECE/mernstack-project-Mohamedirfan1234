import { motion } from "framer-motion";
import { HeartIcon, SunIcon, EyeIcon } from "@heroicons/react/24/solid";

export default function DataCard({ reading }) {
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "Unknown time";
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getHealthStatus = (heartRate, spo2, temperature) => {
    if (heartRate < 60 || heartRate > 100 || spo2 < 95 || temperature < 36 || temperature > 37.5) {
      return { status: "⚠️ Alert", color: "text-red-600" };
    }
    return { status: "✅ Normal", color: "text-green-600" };
  };

  const healthStatus = getHealthStatus(reading.heartRate, reading.spo2, reading.temperature);

  return (
    <motion.div
      className="bg-white shadow-lg rounded-xl p-6 border-l-4 border-blue-500"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02, shadow: "0 10px 25px rgba(0,0,0,0.1)" }}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Sensor Reading</h3>
        <span className={`text-sm font-medium ${healthStatus.color}`}>
          {healthStatus.status}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-100 rounded-full">
            <HeartIcon className="h-5 w-5 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Heart Rate</p>
            <p className="text-lg font-bold text-gray-800">{reading.heartRate} BPM</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-full">
            <EyeIcon className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">SpO2</p>
            <p className="text-lg font-bold text-gray-800">{reading.spo2}%</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-full">
            <SunIcon className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Temperature</p>
            <p className="text-lg font-bold text-gray-800">{reading.temperature}°C</p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          📅 {formatTimestamp(reading.timestamp)}
        </p>
      </div>
    </motion.div>
  );
}
