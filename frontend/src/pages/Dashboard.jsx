import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HeartIcon, 
  SunIcon, 
  EyeIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  CpuChipIcon,
  SignalIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  DocumentArrowDownIcon,
  Cog6ToothIcon,
  BellIcon
} from "@heroicons/react/24/solid";
import { apiRequest } from "../utils/api";

import VitalSignCard from "../components/VitalSignCard";
import SecurityPanel from "../components/SecurityPanel";
import DeviceStatus from "../components/DeviceStatus";
import SecurityDemo from "../components/SecurityDemo";
import ControlsPanel from "../components/ControlsPanel";

export default function Dashboard() {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [securityStatus, setSecurityStatus] = useState(true);
  const [demoMode, setDemoMode] = useState(true);
  const [refreshRate, setRefreshRate] = useState(10);
  const [dataRange, setDataRange] = useState("1h");
  const [encryptionMethod, setEncryptionMethod] = useState('hybrid');
  const [isDataEncrypted, setIsDataEncrypted] = useState(true);

  // Mock data for demo mode
  const [mockData, setMockData] = useState({
    heartRate: { value: 72, trend: "up", status: "normal", history: [70, 71, 72, 71, 73, 72] },
    spo2: { value: 98, trend: "stable", status: "normal", history: [97, 98, 98, 99, 98, 98] },
    temperature: { value: 36.5, trend: "down", status: "normal", history: [36.6, 36.5, 36.4, 36.5, 36.5, 36.5] }
  });

  useEffect(() => {
    fetchReadings();
    const interval = setInterval(() => {
      if (demoMode) {
        updateMockData();
      } else {
        fetchReadings();
      }
      setLastUpdate(new Date());
    }, refreshRate * 1000);

    return () => clearInterval(interval);
  }, [refreshRate, demoMode]);

  const fetchReadings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiRequest("/readings", "GET");
      setReadings(data);
    } catch (err) {
      console.error("Error fetching readings:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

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

  const addTestData = async () => {
    try {
      const testData = {
        heartRate: Math.floor(Math.random() * 40) + 60,
        spo2: Math.floor(Math.random() * 10) + 90,
        temperature: (Math.random() * 2 + 36).toFixed(1)
      };
      
      await apiRequest("/readings", "POST", testData);
      fetchReadings();
    } catch (err) {
      console.error("Error adding test data:", err);
      setError(err.message);
    }
  };

  if (loading && !demoMode) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen bg-gray-50">
        <motion.div
          className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-200 mb-6">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
                🔥 UPDATED IoT Dashboard with Dual Encryption
              </h1>
              <p className="text-slate-600 mt-1">
                🚀 NEW: Real-time Device Monitoring with AES-256 + RSA-2048 Security
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">Security Status:</span>
                <motion.div
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    securityStatus 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}
                  animate={{ scale: securityStatus ? 1 : [1, 1.1, 1] }}
                  transition={{ repeat: securityStatus ? 0 : Infinity, duration: 2 }}
                >
                  {securityStatus ? '🟢' : '🔴'}
                  {securityStatus ? 'Secure' : 'Alert'}
                </motion.div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <ClockIcon className="h-4 w-4" />
                Last update: {lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 space-y-6">
        {/* Demo Mode & Encryption Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div
            className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-xl p-4 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3">
              <CpuChipIcon className="h-5 w-5 text-indigo-600" />
              <span className="text-indigo-800 font-semibold">Demo Mode</span>
              <span className="text-indigo-600 text-sm">Simulating real-time IoT data</span>
            </div>
            <button
              onClick={() => setDemoMode(!demoMode)}
              className={`px-5 py-2 rounded-lg font-semibold transition-colors shadow-sm ${
                demoMode 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                  : 'bg-white text-indigo-600 border-2 border-indigo-600 hover:bg-indigo-50'
              }`}
            >
              {demoMode ? 'Demo Active' : 'Live Mode'}
            </button>
          </motion.div>

          <motion.div
            className="bg-purple-50 border border-purple-200 rounded-xl p-4 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldCheckIcon className="h-5 w-5 text-purple-600" />
                <span className="text-purple-800 font-semibold">Encryption Method</span>
              </div>
              <select
                value={encryptionMethod}
                onChange={(e) => {
                  setEncryptionMethod(e.target.value);
                  setIsDataEncrypted(e.target.value !== 'none');
                }}
                className="px-3 py-1 rounded-lg border border-purple-300 bg-white text-purple-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="none">No Encryption</option>
                <option value="aes">AES-256-CBC</option>
                <option value="rsa">RSA-2048</option>
                <option value="hybrid">Hybrid (AES + RSA)</option>
              </select>
            </div>
          </motion.div>
        </div>

        {/* Real-time Vital Signs Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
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

        {/* Security & Encryption Status */}
        <SecurityPanel 
          securityStatus={securityStatus}
          lastUpdate={lastUpdate}
          demoMode={demoMode}
        />

        {/* Device & System Status */}
        <DeviceStatus demoMode={demoMode} />


        {/* Security Demonstration */}
        <SecurityDemo />

        {/* Controls & Settings */}
        <ControlsPanel
          refreshRate={refreshRate}
          setRefreshRate={setRefreshRate}
          dataRange={dataRange}
          setDataRange={setDataRange}
          onExportCSV={() => console.log('Export CSV')}
          onEmergencyAlert={() => console.log('Emergency Alert')}
          onDeviceReset={() => console.log('Device Reset')}
          onTestEncryption={() => console.log('Test Encryption')}
        />
      </div>
    </div>
  );
}
