import { motion } from "framer-motion";
import { 
  Cog6ToothIcon, 
  DocumentArrowDownIcon, 
  ExclamationTriangleIcon,
  ArrowPathIcon,
  LockClosedIcon
} from "@heroicons/react/24/solid";

export default function ControlsPanel({
  refreshRate,
  setRefreshRate,
  dataRange,
  setDataRange,
  onExportCSV,
  onEmergencyAlert,
  onDeviceReset,
  onTestEncryption
}) {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-slate-100 rounded-full">
            <Cog6ToothIcon className="h-6 w-6 text-slate-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Controls & Settings</h2>
            <p className="text-slate-600">System configuration and emergency controls</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800">System Settings</h3>
            
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Data Refresh Rate
              </label>
              <select
                value={refreshRate}
                onChange={(e) => setRefreshRate(Number(e.target.value))}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={5}>5 seconds</option>
                <option value={10}>10 seconds</option>
                <option value={30}>30 seconds</option>
                <option value={60}>1 minute</option>
              </select>
            </div>

           
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Data Range
              </label>
              <select
                value={dataRange}
                onChange={(e) => setDataRange(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="1h">Last 1 hour</option>
                <option value="6h">Last 6 hours</option>
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
              </select>
            </div>
          </div>

          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800">System Controls</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                onClick={onExportCSV}
                className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <DocumentArrowDownIcon className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Export CSV</span>
              </motion.button>

              <motion.button
                onClick={onTestEncryption}
                className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <LockClosedIcon className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-green-800">Test Encryption</span>
              </motion.button>

              <motion.button
                onClick={onDeviceReset}
                className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowPathIcon className="h-5 w-5 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-800">Device Reset</span>
              </motion.button>

              <motion.button
                onClick={onEmergencyAlert}
                className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ExclamationTriangleIcon className="h-5 w-5 text-red-600" />
                <span className="text-sm font-medium text-red-800">Emergency Alert</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}