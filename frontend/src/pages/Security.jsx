import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheckIcon } from "@heroicons/react/24/solid";
import SecurityPanel from "../components/SecurityPanel";
import SecurityDemo from "../components/SecurityDemo";
import SecurityStatus from "../components/SecurityStatus";
import EncryptionDemo from "../components/EncryptionDemo";

export default function Security() {
  const [securityStatus, setSecurityStatus] = useState(true);
  const [lastUpdate] = useState(new Date());
  const [demoMode] = useState(true);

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
            <ShieldCheckIcon className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-800">🔐 NEW: Dual Security & Encryption System</h1>
          </div>
          <p className="text-slate-600">🚀 UPDATED: Advanced security with AES-256 + RSA-2048 encryption methods</p>
          <div className="mt-2 p-2 bg-yellow-100 border border-yellow-400 rounded-lg">
            <p className="text-yellow-800 font-semibold">✨ NEW FEATURES ADDED: Interactive encryption demonstration below!</p>
          </div>
        </motion.div>

        {/* Security Status Banner */}
        <motion.div
          className={`mb-6 p-6 rounded-xl shadow-sm border ${
            securityStatus 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className={`text-2xl font-bold ${
                securityStatus ? 'text-green-800' : 'text-red-800'
              }`}>
                {securityStatus ? '🔒 System Secure' : '⚠️ Security Alert'}
              </h2>
              <p className={`mt-1 ${
                securityStatus ? 'text-green-600' : 'text-red-600'
              }`}>
                {securityStatus 
                  ? 'All security protocols are active and functioning normally' 
                  : 'Security breach detected. Immediate action required'}
              </p>
            </div>
            <button
              onClick={() => setSecurityStatus(!securityStatus)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                securityStatus
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              {securityStatus ? 'Simulate Alert' : 'Clear Alert'}
            </button>
          </div>
        </motion.div>

        {/* Security Status Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <SecurityStatus />
        </motion.div>

        {/* Encryption Methods Demo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <EncryptionDemo />
        </motion.div>

        {/* Security Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <SecurityPanel 
            securityStatus={securityStatus}
            lastUpdate={lastUpdate}
            demoMode={demoMode}
          />
        </motion.div>

        {/* Security Demonstration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <SecurityDemo />
        </motion.div>
      </div>
    </div>
  );
}
