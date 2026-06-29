import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  HeartIcon, 
  SunIcon, 
  EyeIcon,
  ClockIcon,
  ArrowPathIcon
} from "@heroicons/react/24/solid";
import VitalSignCard from "../components/VitalSignCard";

export default function VitalSigns() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [refreshRate, setRefreshRate] = useState(10);

  const [mockData, setMockData] = useState({
    heartRate: { value: 72, trend: "up", status: "normal", history: [70, 71, 72, 71, 73, 72] },
    spo2: { value: 98, trend: "stable", status: "normal", history: [97, 98, 98, 99, 98, 98] },
    temperature: { value: 36.5, trend: "down", status: "normal", history: [36.6, 36.5, 36.4, 36.5, 36.5, 36.5] }
  });

  useEffect(() => {
    const interval = setInterval(() => {
      updateMockData();
      setLastUpdate(new Date());
    }, refreshRate * 1000);

    return () => clearInterval(interval);
  }, [refreshRate]);

  const updateMockData = () => {
    setMockData(prev => ({
      heartRate: {
        ...prev.heartRate,
        value: Math.floor(Math.random() * 20) + 65,
        history: [...prev.heartRate.history.slice(1), Math.floor(Math.random() * 20) + 65]
      },
      spo2: {
        ...prev.spo2,
        value: Math.floor(Math.random() * 5) + 95,
        history: [...prev.spo2.history.slice(1), Math.floor(Math.random() * 5) + 95]
      },
      temperature: {
        ...prev.temperature,
        value: Math.round((Math.random() * 2 + 35.5) * 10) / 10,
        history: [...prev.temperature.history.slice(1), Math.round((Math.random() * 2 + 35.5) * 10) / 10]
      }
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="container mx-auto">
       
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Vital Signs Monitoring</h1>
          <p className="text-slate-600">Real-time health monitoring and tracking</p>
          
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <ClockIcon className="h-4 w-4" />
              Last update: {lastUpdate.toLocaleTimeString()}
            </div>
            <button
              onClick={() => updateMockData()}
              className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Refresh
            </button>
          </div>
        </motion.div>

       
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <VitalSignCard
            title="Heart Rate"
            value={mockData.heartRate.value}
            unit="BPM"
            trend={mockData.heartRate.trend}
            status={mockData.heartRate.status}
            history={mockData.heartRate.history}
            icon={HeartIcon}
            color="red"
            lastReading={lastUpdate}
          />
          <VitalSignCard
            title="Blood Oxygen"
            value={mockData.spo2.value}
            unit="%"
            trend={mockData.spo2.trend}
            status={mockData.spo2.status}
            history={mockData.spo2.history}
            icon={EyeIcon}
            color="green"
            lastReading={lastUpdate}
          />
          <VitalSignCard
            title="Body Temperature"
            value={mockData.temperature.value}
            unit="°C"
            trend={mockData.temperature.trend}
            status={mockData.temperature.status}
            history={mockData.temperature.history}
            icon={SunIcon}
            color="blue"
            lastReading={lastUpdate}
          />
        </motion.div>

     
        <motion.div
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Monitoring Settings</h2>
          <div className="flex items-center gap-4">
            <label className="text-slate-700">Refresh Rate:</label>
            <select
              value={refreshRate}
              onChange={(e) => setRefreshRate(Number(e.target.value))}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={5}>5 seconds</option>
              <option value={10}>10 seconds</option>
              <option value={30}>30 seconds</option>
              <option value={60}>1 minute</option>
            </select>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
