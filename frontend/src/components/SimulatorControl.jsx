import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  PlayIcon,
  StopIcon,
  CpuChipIcon,
  ChartBarIcon,
  DocumentArrowDownIcon,
  ClockIcon,
  BoltIcon,
  WifiIcon
} from '@heroicons/react/24/solid';

export default function SimulatorControl() {
  const [simulatorStatus, setSimulatorStatus] = useState({
    isRunning: false,
    uptime: 0,
    totalReadings: 0,
    avgHeartRate: 0,
    avgSpO2: 0,
    avgTemperature: 0,
    batteryLevel: 95,
    signalStrength: -45
  });

  const [isStarting, setIsStarting] = useState(false);
  const [isStopping, setIsStopping] = useState(false);

  // Simulate real simulator status (in real implementation, this would connect to the actual simulator)
  useEffect(() => {
    const interval = setInterval(() => {
      if (simulatorStatus.isRunning) {
        setSimulatorStatus(prev => ({
          ...prev,
          uptime: prev.uptime + 1,
          totalReadings: prev.totalReadings + (Math.random() > 0.8 ? 1 : 0), // Simulate occasional new readings
          batteryLevel: Math.max(20, prev.batteryLevel - 0.01), // Gradual battery drain
          signalStrength: -45 + (Math.random() - 0.5) * 10 // Signal fluctuation
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [simulatorStatus.isRunning]);

  const handleStartSimulator = async () => {
    setIsStarting(true);
    
    // Simulate starting the simulator
    setTimeout(() => {
      setSimulatorStatus(prev => ({
        ...prev,
        isRunning: true,
        uptime: 0,
        totalReadings: 0,
        avgHeartRate: 72,
        avgSpO2: 98.2,
        avgTemperature: 36.5
      }));
      setIsStarting(false);
    }, 2000);
  };

  const handleStopSimulator = async () => {
    setIsStopping(true);
    
    // Simulate stopping the simulator
    setTimeout(() => {
      setSimulatorStatus(prev => ({
        ...prev,
        isRunning: false
      }));
      setIsStopping(false);
    }, 1000);
  };

  const generateHistoricalData = async (hours) => {
    alert(`Generating ${hours} hours of historical data... This will take a few minutes.`);
    // In real implementation, this would trigger the historical data generation
  };

  const formatUptime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m ${secs}s`;
  };

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-100 rounded-full">
          <CpuChipIcon className="h-6 w-6 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">ESP32 Simulator Control</h2>
          <p className="text-slate-600">Manage your virtual ESP32 device for testing and demos</p>
        </div>
      </div>

      {/* Simulator Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${simulatorStatus.isRunning ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              <span className="font-medium text-slate-900">Status</span>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              simulatorStatus.isRunning ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
            }`}>
              {simulatorStatus.isRunning ? 'Running' : 'Stopped'}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div className="flex items-center gap-3">
              <ClockIcon className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-900">Uptime</span>
            </div>
            <span className="text-slate-600 font-mono">
              {formatUptime(simulatorStatus.uptime)}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div className="flex items-center gap-3">
              <ChartBarIcon className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-900">Total Readings</span>
            </div>
            <span className="text-slate-600 font-mono">
              {simulatorStatus.totalReadings.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center gap-3">
              <BoltIcon className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-slate-900">Battery</span>
            </div>
            <span className="text-blue-600 font-semibold">
              {simulatorStatus.batteryLevel.toFixed(1)}%
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
            <div className="flex items-center gap-3">
              <WifiIcon className="w-5 h-5 text-green-600" />
              <span className="font-medium text-slate-900">Signal</span>
            </div>
            <span className="text-green-600 font-semibold">
              {simulatorStatus.signalStrength.toFixed(0)} dBm
            </span>
          </div>

          <div className="p-4 bg-purple-50 rounded-xl">
            <div className="text-center">
              <div className="text-sm text-purple-600 mb-1">Device ID</div>
              <div className="font-mono text-purple-800 font-semibold">ESP32_SIM_001</div>
            </div>
          </div>
        </div>
      </div>

      {/* Health Data Averages */}
      {simulatorStatus.isRunning && (
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Average Health Readings</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-red-600">{simulatorStatus.avgHeartRate}</div>
              <div className="text-sm text-slate-600">Heart Rate (BPM)</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{simulatorStatus.avgSpO2}%</div>
              <div className="text-sm text-slate-600">Blood Oxygen</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{simulatorStatus.avgTemperature}°C</div>
              <div className="text-sm text-slate-600">Temperature</div>
            </div>
          </div>
        </div>
      )}

      {/* Control Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {!simulatorStatus.isRunning ? (
          <motion.button
            onClick={handleStartSimulator}
            disabled={isStarting}
            className={`flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-white transition-all ${
              isStarting 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-xl'
            }`}
            whileHover={!isStarting ? { scale: 1.02 } : {}}
            whileTap={!isStarting ? { scale: 0.98 } : {}}
          >
            {isStarting ? (
              <>
                <motion.div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Starting Simulator...
              </>
            ) : (
              <>
                <PlayIcon className="h-5 w-5" />
                Start ESP32 Simulator
              </>
            )}
          </motion.button>
        ) : (
          <motion.button
            onClick={handleStopSimulator}
            disabled={isStopping}
            className={`flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-white transition-all ${
              isStopping 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 shadow-lg hover:shadow-xl'
            }`}
            whileHover={!isStopping ? { scale: 1.02 } : {}}
            whileTap={!isStopping ? { scale: 0.98 } : {}}
          >
            {isStopping ? (
              <>
                <motion.div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Stopping...
              </>
            ) : (
              <>
                <StopIcon className="h-5 w-5" />
                Stop Simulator
              </>
            )}
          </motion.button>
        )}

        <motion.button
          onClick={() => generateHistoricalData(24)}
          className="flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <DocumentArrowDownIcon className="h-5 w-5" />
          Generate Historical Data
        </motion.button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          onClick={() => generateHistoricalData(1)}
          className="py-2 px-4 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
        >
          1 Hour Data
        </button>
        <button
          onClick={() => generateHistoricalData(24)}
          className="py-2 px-4 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
        >
          24 Hours Data
        </button>
        <button
          onClick={() => generateHistoricalData(168)}
          className="py-2 px-4 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
        >
          1 Week Data
        </button>
        <button
          onClick={() => alert('CSV files are automatically generated and saved to csv-exports/ directory')}
          className="py-2 px-4 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
        >
          View CSV Files
        </button>
      </div>

      {/* Status Information */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <h4 className="font-semibold text-blue-800 mb-2">ℹ️ Simulator Status</h4>
        <p className="text-sm text-blue-700">
          {simulatorStatus.isRunning 
            ? "Simulator is running and generating data. Check the Data Export section above to download CSV files."
            : "Start the simulator to begin generating health data. Data will be stored in Firebase and available for export."
          }
        </p>
      </div>
    </motion.div>
  );
}
