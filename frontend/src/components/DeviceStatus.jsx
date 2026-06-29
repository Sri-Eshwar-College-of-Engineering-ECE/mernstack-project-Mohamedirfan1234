import { motion } from "framer-motion";
import { 
  CpuChipIcon, 
  SignalIcon, 
  BoltIcon, 
  WifiIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon
} from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";

export default function DeviceStatus({ demoMode }) {
  const [deviceStatus, setDeviceStatus] = useState({
    esp32: {
      connected: true,
      lastTransmission: new Date(),
      battery: 87,
      deviceId: "ESP32-001",
      signalStrength: 85
    },
    sensors: {
      pulse: { status: "active", quality: 95 },
      temperature: { status: "active", quality: 98 },
      signal: { status: "excellent", quality: 92 }
    }
  });

  useEffect(() => {
    if (demoMode) {
      const interval = setInterval(() => {
        setDeviceStatus(prev => ({
          ...prev,
          esp32: {
            ...prev.esp32,
            lastTransmission: new Date(),
            battery: Math.max(20, prev.esp32.battery - Math.random() * 2),
            signalStrength: Math.floor(Math.random() * 20) + 80
          },
          sensors: {
            ...prev.sensors,
            pulse: { ...prev.sensors.pulse, quality: Math.floor(Math.random() * 10) + 90 },
            temperature: { ...prev.sensors.temperature, quality: Math.floor(Math.random() * 5) + 95 },
            signal: { ...prev.sensors.signal, quality: Math.floor(Math.random() * 15) + 85 }
          }
        }));
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [demoMode]);

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
      case "excellent":
      case "connected": return "text-green-600";
      case "warning": return "text-yellow-600";
      case "error":
      case "disconnected": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case "active":
      case "excellent":
      case "connected": return "bg-green-50 border-green-200";
      case "warning": return "bg-yellow-50 border-yellow-200";
      case "error":
      case "disconnected": return "bg-red-50 border-red-200";
      default: return "bg-gray-50 border-gray-200";
    }
  };

  const getBatteryColor = (battery) => {
    if (battery > 50) return "text-green-600";
    if (battery > 20) return "text-yellow-600";
    return "text-red-600";
  };

  const getSignalStrength = (strength) => {
    if (strength > 80) return "Excellent";
    if (strength > 60) return "Good";
    if (strength > 40) return "Fair";
    return "Poor";
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-100 rounded-full">
            <CpuChipIcon className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Device & System Status</h2>
            <p className="text-slate-600">ESP32 and sensor monitoring</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">ESP32 Device</h3>
            
           
            <motion.div
              className={`p-4 rounded-lg border ${getStatusBg(deviceStatus.esp32.connected ? "connected" : "disconnected")}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <WifiIcon className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="font-medium text-slate-800">Connection Status</p>
                    <p className="text-sm text-slate-600">Device ID: {deviceStatus.esp32.deviceId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {deviceStatus.esp32.connected ? (
                    <CheckCircleIcon className="h-5 w-5 text-green-600" />
                  ) : (
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-600" />
                  )}
                  <span className={`text-sm font-medium ${getStatusColor(deviceStatus.esp32.connected ? "connected" : "disconnected")}`}>
                    {deviceStatus.esp32.connected ? "Connected" : "Disconnected"}
                  </span>
                </div>
              </div>
            </motion.div>

           
            <motion.div
              className="p-4 bg-slate-50 border border-slate-200 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <BoltIcon className="h-5 w-5 text-slate-600" />
                  <span className="font-medium text-slate-800">Battery Level</span>
                </div>
                <span className={`text-lg font-bold ${getBatteryColor(deviceStatus.esp32.battery)}`}>
                  {deviceStatus.esp32.battery.toFixed(0)}%
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <motion.div
                  className={`h-2 rounded-full ${
                    deviceStatus.esp32.battery > 50 ? "bg-green-500" :
                    deviceStatus.esp32.battery > 20 ? "bg-yellow-500" : "bg-red-500"
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${deviceStatus.esp32.battery}%` }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </div>
            </motion.div>

            <motion.div
              className="p-4 bg-slate-50 border border-slate-200 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <SignalIcon className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="font-medium text-slate-800">Signal Strength</p>
                    <p className="text-sm text-slate-600">{getSignalStrength(deviceStatus.esp32.signalStrength)}</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-slate-800">
                  {deviceStatus.esp32.signalStrength}%
                </span>
              </div>
            </motion.div>

           
            <motion.div
              className="p-4 bg-slate-50 border border-slate-200 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center gap-3">
                <ClockIcon className="h-5 w-5 text-slate-600" />
                <div>
                  <p className="font-medium text-slate-800">Last Transmission</p>
                  <p className="text-sm text-slate-600">
                    {deviceStatus.esp32.lastTransmission.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

       
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Sensor Status</h3>
            
            
            <motion.div
              className={`p-4 rounded-lg border ${getStatusBg(deviceStatus.sensors.pulse.status)}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">Pulse Sensor</p>
                  <p className="text-sm text-slate-600">Heart rate monitoring</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${getStatusColor(deviceStatus.sensors.pulse.status)}`}>
                    {deviceStatus.sensors.pulse.status.toUpperCase()}
                  </p>
                  <p className="text-xs text-slate-500">Quality: {deviceStatus.sensors.pulse.quality}%</p>
                </div>
              </div>
            </motion.div>

            
            <motion.div
              className={`p-4 rounded-lg border ${getStatusBg(deviceStatus.sensors.temperature.status)}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">Temperature Sensor</p>
                  <p className="text-sm text-slate-600">Body temperature monitoring</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${getStatusColor(deviceStatus.sensors.temperature.status)}`}>
                    {deviceStatus.sensors.temperature.status.toUpperCase()}
                  </p>
                  <p className="text-xs text-slate-500">Quality: {deviceStatus.sensors.temperature.quality}%</p>
                </div>
              </div>
            </motion.div>

          
            <motion.div
              className={`p-4 rounded-lg border ${getStatusBg(deviceStatus.sensors.signal.status)}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">Signal Quality</p>
                  <p className="text-sm text-slate-600">Overall transmission quality</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${getStatusColor(deviceStatus.sensors.signal.status)}`}>
                    {deviceStatus.sensors.signal.status.toUpperCase()}
                  </p>
                  <p className="text-xs text-slate-500">Quality: {deviceStatus.sensors.signal.quality}%</p>
                </div>
              </div>
            </motion.div>

            
            <motion.div
              className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-blue-800">System Uptime</p>
                  <p className="text-sm text-blue-600">Continuous monitoring</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-800">99.9%</p>
                  <p className="text-xs text-blue-600">Last 24h</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}