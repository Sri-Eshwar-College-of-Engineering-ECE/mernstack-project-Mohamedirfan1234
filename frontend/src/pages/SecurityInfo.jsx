import { motion } from "framer-motion";
import { useState } from "react";
import {
  ShieldCheckIcon,
  LockClosedIcon,
  LockOpenIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";

export default function SecurityInfo() {
  const [selectedMode, setSelectedMode] = useState(3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50">
      <div className="w-full px-6 py-8">
        {/* Full-screen Header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl mb-6 shadow-xl">
            <ShieldCheckIcon className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl xl:text-5xl font-bold text-slate-900 mb-4">
            Security Configuration
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Choose your security level for IoT health data transmission and see real-time impact
          </p>
        </motion.div>

        {/* Full-width Security Configuration Panel */}
        <div className="w-full max-w-7xl mx-auto">
          <motion.div
            className="bg-white rounded-2xl shadow-xl border-2 border-red-200 p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <ShieldCheckIcon className="h-8 w-8 text-red-500" />
              <h2 className="text-2xl font-bold text-slate-900">Security Configuration</h2>
            </div>

            {/* Security Modes */}
            <div className="space-y-4 mb-8">
              {/* Mode 1: No Security */}
              <motion.div
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedMode === 1
                    ? 'border-red-400 bg-red-50'
                    : 'border-red-200 bg-red-25 hover:border-red-300'
                }`}
                onClick={() => setSelectedMode(1)}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-4">
                  <LockOpenIcon className="h-8 w-8 text-red-500" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900">Mode 1: No Security</h3>
                    <p className="text-slate-600 mt-2">Baseline - Plaintext transmission</p>
                  </div>
                </div>
              </motion.div>

              {/* Mode 2: AES-256 */}
              <motion.div
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedMode === 2
                    ? 'border-yellow-400 bg-yellow-50'
                    : 'border-yellow-200 bg-yellow-25 hover:border-yellow-300'
                }`}
                onClick={() => setSelectedMode(2)}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-4">
                  <LockClosedIcon className="h-8 w-8 text-yellow-600" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900">Mode 2: AES-256</h3>
                    <p className="text-slate-600 mt-2">Data encryption only</p>
                  </div>
                </div>
              </motion.div>

              {/* Mode 3: HMAC Only */}
              <motion.div
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedMode === 3
                    ? 'border-green-400 bg-green-50'
                    : 'border-green-200 bg-green-25 hover:border-green-300'
                }`}
                onClick={() => setSelectedMode(3)}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-4">
                  <ShieldCheckIcon className="h-8 w-8 text-green-600" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900">Mode 3: HMAC</h3>
                    <p className="text-slate-600 mt-2">Data integrity verification</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Security Analysis */}
            <div className="border-t pt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <ExclamationTriangleIcon className="h-6 w-6 text-red-500" />
                    <h3 className="text-lg font-bold text-slate-900">Confidentiality:</h3>
                  </div>
                  <p className="text-slate-600">
                    {selectedMode === 1 && "No Encryption - Data transmitted in plaintext"}
                    {selectedMode === 2 && "AES-256 Encryption - Data protected from eavesdropping"}
                    {selectedMode === 3 && "No Encryption - HMAC only provides integrity, not confidentiality"}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <ExclamationTriangleIcon className="h-6 w-6 text-red-500" />
                    <h3 className="text-lg font-bold text-slate-900">Integrity:</h3>
                  </div>
                  <p className="text-slate-600">
                    {selectedMode === 1 && "No Integrity Check - Vulnerable to tampering"}
                    {selectedMode === 2 && "No Integrity Check - Vulnerable to tampering"}
                    {selectedMode === 3 && "HMAC Protection - Detects data tampering"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
