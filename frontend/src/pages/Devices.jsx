import { motion } from "framer-motion";
import { CpuChipIcon } from "@heroicons/react/24/solid";
import DeviceStatus from "../components/DeviceStatus";

export default function Devices() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <CpuChipIcon className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-800">Device Management</h1>
          </div>
          <p className="text-slate-600">Monitor and manage all connected IoT devices</p>
        </motion.div>

        {/* Device Status Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <DeviceStatus demoMode={true} />
        </motion.div>

        {/* Additional Device Controls */}
        <motion.div
          className="mt-6 bg-white rounded-xl shadow-sm border border-slate-200 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Add New Device
            </button>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Scan Network
            </button>
            <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
              Device Settings
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
