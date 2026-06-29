import { useState } from "react";
import { motion } from "framer-motion";
import { Cog6ToothIcon, BellIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import ControlsPanel from "../components/ControlsPanel";

export default function Settings() {
  const [refreshRate, setRefreshRate] = useState(10);
  const [dataRange, setDataRange] = useState("1h");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const handleExportCSV = () => {
    console.log("Exporting CSV...");
    alert("CSV export initiated");
  };

  const handleEmergencyAlert = () => {
    console.log("Emergency Alert!");
    alert("Emergency alert sent to all contacts");
  };

  const handleDeviceReset = () => {
    if (window.confirm("Are you sure you want to reset all devices?")) {
      console.log("Device reset initiated");
      alert("Devices reset successfully");
    }
  };

  const handleTestEncryption = () => {
    console.log("Testing encryption...");
    alert("Encryption test completed successfully");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="container mx-auto">
        
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <Cog6ToothIcon className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-800">Settings & Controls</h1>
          </div>
          <p className="text-slate-600">Configure your Smart Gateway preferences</p>
        </motion.div>

     
        <motion.div
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <UserCircleIcon className="h-16 w-16 text-slate-400" />
            <div>
              <h2 className="text-xl font-semibold text-slate-800">User Profile</h2>
              <p className="text-slate-600">Manage your account settings</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Username</label>
              <input
                type="text"
                defaultValue="admin"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <input
                type="email"
                defaultValue="admin@smartgateway.com"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </motion.div>

        {/* General Settings */}
        <motion.div
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-slate-800 mb-4">General Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-800">Enable Notifications</h3>
                <p className="text-sm text-slate-600">Receive alerts for important events</p>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications ? 'bg-blue-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-800">Auto Refresh</h3>
                <p className="text-sm text-slate-600">Automatically refresh data</p>
              </div>
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  autoRefresh ? 'bg-blue-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    autoRefresh ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-800">Dark Mode</h3>
                <p className="text-sm text-slate-600">Switch to dark theme</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  darkMode ? 'bg-blue-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    darkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Controls Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ControlsPanel
            refreshRate={refreshRate}
            setRefreshRate={setRefreshRate}
            dataRange={dataRange}
            setDataRange={setDataRange}
            onExportCSV={handleExportCSV}
            onEmergencyAlert={handleEmergencyAlert}
            onDeviceReset={handleDeviceReset}
            onTestEncryption={handleTestEncryption}
          />
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          className="bg-red-50 border border-red-200 rounded-xl p-6 mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-semibold text-red-800 mb-4">Danger Zone</h2>
          <div className="space-y-3">
            <button
              onClick={handleDeviceReset}
              className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Reset All Devices
            </button>
            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to clear all data?")) {
                  alert("All data cleared");
                }
              }}
              className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Clear All Data
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
