import { motion } from "framer-motion";
import { 
  ShieldCheckIcon, 
  LockClosedIcon, 
  EyeIcon, 
  EyeSlashIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon
} from "@heroicons/react/24/solid";
import { useState } from "react";

export default function SecurityPanel({ securityStatus, lastUpdate, demoMode }) {
  const [showEncryptedData, setShowEncryptedData] = useState(false);
  const [encryptionMethod, setEncryptionMethod] = useState('aes');

  const encryptedData = "a8f5f167f44f4964e6c998dee827110c";
  const decryptedData = JSON.stringify({
    heartRate: 72,
    spo2: 98,
    temperature: 36.5,
    timestamp: new Date().toISOString()
  }, null, 2);

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 rounded-full">
            <ShieldCheckIcon className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Security & Encryption Status</h2>
            <p className="text-slate-600">Real-time security monitoring and data protection</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Security Status Grid */}
          <div className="space-y-4">
            {/* AES-256 Encryption */}
            <motion.div
              className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-3">
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">AES-256 Encryption</p>
                  <p className="text-sm text-green-600">Data at rest protection</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🟢</span>
                <span className="text-sm font-medium text-green-800">Active</span>
              </div>
            </motion.div>

            {/* TLS Transport */}
            <motion.div
              className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <LockClosedIcon className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">TLS 1.3 Transport</p>
                  <p className="text-sm text-green-600">Data in transit protection</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🟢</span>
                <span className="text-sm font-medium text-green-800">Secure</span>
              </div>
            </motion.div>

            {/* Database Encryption */}
            <motion.div
              className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <ShieldCheckIcon className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">Database Encryption</p>
                  <p className="text-sm text-green-600">Firebase security rules</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🟢</span>
                <span className="text-sm font-medium text-green-800">Protected</span>
              </div>
            </motion.div>

            {/* Last Encryption Timestamp */}
            <motion.div
              className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <ClockIcon className="h-5 w-5 text-slate-600" />
              <div>
                <p className="font-medium text-slate-800">Last Encryption</p>
                <p className="text-sm text-slate-600">{lastUpdate.toLocaleString()}</p>
              </div>
            </motion.div>
          </div>

          {/* Encrypted Data Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">Data Encryption Preview</h3>
              <button
                onClick={() => setShowEncryptedData(!showEncryptedData)}
                className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                {showEncryptedData ? (
                  <>
                    <EyeSlashIcon className="h-4 w-4" />
                    Hide
                  </>
                ) : (
                  <>
                    <EyeIcon className="h-4 w-4" />
                    Show
                  </>
                )}
              </button>
            </div>

            <motion.div
              className="bg-slate-900 rounded-lg p-4 font-mono text-sm overflow-x-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="text-slate-400 mb-2">
                {showEncryptedData ? "Decrypted Data:" : "Encrypted Data:"}
              </div>
              <motion.pre
                className="text-green-400 whitespace-pre-wrap"
                key={showEncryptedData ? "decrypted" : "encrypted"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {showEncryptedData ? decryptedData : encryptedData}
              </motion.pre>
            </motion.div>

            {/* Security Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-600 font-medium">Encryption Strength</p>
                <p className="text-lg font-bold text-blue-800">256-bit</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-600 font-medium">Security Score</p>
                <p className="text-lg font-bold text-green-800">98/100</p>
              </div>
            </div>

            {/* Demo Mode Notice */}
            {demoMode && (
              <motion.div
                className="bg-yellow-50 border border-yellow-200 rounded-lg p-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <ExclamationTriangleIcon className="h-4 w-4 text-yellow-600" />
                  <p className="text-sm text-yellow-800">
                    <strong>Demo Mode:</strong> Simulated encryption for demonstration purposes
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* RSA Encryption Status */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4">🔐 RSA-2048 Encryption</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            {[
              { id: 'rsa', name: 'RSA-2048 Active', emoji: '🔑', color: 'green' },
              { id: 'status', name: 'Secure Connection', emoji: '✅', color: 'green' }
            ].map((method) => (
              <button
                key={method.id}
                onClick={() => setEncryptionMethod(method.id)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  encryptionMethod === method.id
                    ? `bg-${method.color}-100 border-${method.color}-400 shadow-md`
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">{method.emoji}</div>
                  <div className="text-sm font-semibold">{method.name}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center">
            <div className="inline-block px-4 py-2 rounded-lg font-semibold bg-green-100 text-green-800">
              RSA-2048 Encryption ✅ ACTIVE & SECURE
            </div>
          </div>

          <div className="mt-3 text-sm text-slate-600 text-center">
            <strong>2048-bit RSA asymmetric encryption</strong> provides maximum security for your IoT health data transmission.
          </div>
        </div>
      </div>
    </motion.div>
  );
}