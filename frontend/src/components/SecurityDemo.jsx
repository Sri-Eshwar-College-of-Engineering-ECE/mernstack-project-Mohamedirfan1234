import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheckIcon, 
  LockClosedIcon, 
  EyeIcon, 
  EyeSlashIcon,
  ArrowRightIcon,
  CpuChipIcon,
  CloudIcon,
  ServerIcon,
  KeyIcon,
  LockOpenIcon,
  CheckCircleIcon,
  ClockIcon
} from "@heroicons/react/24/solid";
import { useState } from "react";

export default function SecurityDemo() {
  const [showEncrypted, setShowEncrypted] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('aes');
  const [isTransmitting, setIsTransmitting] = useState(false);

  const dataFlow = [
    { step: 1, title: "Sensor Data", icon: CpuChipIcon, color: "blue" },
    { step: 2, title: "ESP32 Device", icon: ServerIcon, color: "purple" },
    { step: 3, title: "AES Encryption", icon: LockClosedIcon, color: "green" },
    { step: 4, title: "Cloud Storage", icon: CloudIcon, color: "indigo" },
    { step: 5, title: "Decryption", icon: ShieldCheckIcon, color: "emerald" },
    { step: 6, title: "Dashboard", icon: EyeIcon, color: "blue" }
  ];

  const rawData = {
    heartRate: 72,
    spo2: 98,
    temperature: 36.5,
    timestamp: new Date().toISOString()
  };

  const encryptedData = "a8f5f167f44f4964e6c998dee827110c";

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-100 rounded-full">
            <ShieldCheckIcon className="h-6 w-6 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">🔥 UPDATED: Dual Encryption Security Demo</h2>
            <p className="text-slate-600">🚀 NEW: AES-256 + RSA-2048 encryption methods with interactive simulation</p>
          </div>
        </div>

        {/* Data Flow Diagram */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Data Flow Process</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {dataFlow.map((item, index) => (
              <div key={item.step} className="flex items-center">
                <motion.div
                  className={`p-4 rounded-lg border-2 bg-${item.color}-50 border-${item.color}-200`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <item.icon className={`h-6 w-6 text-${item.color}-600`} />
                    <span className="text-sm font-medium text-slate-800">{item.title}</span>
                    <span className="text-xs text-slate-500">Step {item.step}</span>
                  </div>
                </motion.div>
                {index < dataFlow.length - 1 && (
                  <ArrowRightIcon className="h-5 w-5 text-slate-400 mx-2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Encryption Demo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Before Encryption</h3>
            <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm">
              <pre className="text-green-400 whitespace-pre-wrap">
                {JSON.stringify(rawData, null, 2)}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-4">After Encryption</h3>
            <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm">
              <pre className="text-red-400">
                {encryptedData}
              </pre>
            </div>
          </div>
        </div>

        {/* NEW: Encryption Methods Selector */}
        <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4">🔐 NEW: Dual Encryption System</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[
              { id: 'none', name: 'No Encryption', icon: LockOpenIcon, color: 'red', desc: 'Plain text transmission' },
              { id: 'aes', name: 'AES-256-CBC', icon: ShieldCheckIcon, color: 'blue', desc: 'Fast symmetric encryption' },
              { id: 'rsa', name: 'RSA-2048', icon: KeyIcon, color: 'green', desc: 'Secure asymmetric encryption' },
              { id: 'hybrid', name: 'Hybrid (AES+RSA)', icon: CpuChipIcon, color: 'purple', desc: 'Maximum security' }
            ].map((method) => {
              const Icon = method.icon;
              const isSelected = selectedMethod === method.id;
              
              return (
                <motion.div
                  key={method.id}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected 
                      ? `bg-${method.color}-100 border-${method.color}-400 shadow-lg` 
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedMethod(method.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-center">
                    <Icon className={`h-8 w-8 mx-auto mb-2 ${
                      isSelected ? `text-${method.color}-600` : 'text-gray-500'
                    }`} />
                    <h4 className={`font-semibold text-sm mb-1 ${
                      isSelected ? `text-${method.color}-800` : 'text-gray-700'
                    }`}>
                      {method.name}
                    </h4>
                    <p className={`text-xs ${
                      isSelected ? `text-${method.color}-600` : 'text-gray-500'
                    }`}>
                      {method.desc}
                    </p>
                  </div>
                  
                  {isSelected && (
                    <motion.div
                      className="mt-2 flex justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <CheckCircleIcon className={`h-5 w-5 text-${method.color}-600`} />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Transmission Simulation Button */}
          <div className="text-center">
            <motion.button
              onClick={() => {
                setIsTransmitting(true);
                setTimeout(() => setIsTransmitting(false), 3000);
              }}
              disabled={isTransmitting}
              className={`px-8 py-3 rounded-lg font-semibold text-white transition-all ${
                isTransmitting 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg'
              }`}
              whileHover={!isTransmitting ? { scale: 1.05 } : {}}
              whileTap={!isTransmitting ? { scale: 0.95 } : {}}
            >
              {isTransmitting ? (
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  Transmitting with {selectedMethod.toUpperCase()}...
                </div>
              ) : (
                `🚀 Simulate ${selectedMethod.toUpperCase()} Transmission`
              )}
            </motion.button>
          </div>

          {/* Transmission Animation */}
          <AnimatePresence>
            {isTransmitting && (
              <motion.div
                className="mt-6 p-4 bg-white rounded-lg border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                      <CpuChipIcon className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">ESP32</p>
                  </div>

                  <motion.div
                    className="flex-1 h-2 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mx-4"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />

                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                      <ShieldCheckIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <p className="text-sm text-gray-600">Gateway</p>
                  </div>
                </div>
                
                <div className="mt-4 text-center">
                  <motion.p
                    className="text-sm font-medium text-green-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                  >
                    ✅ Data transmitted securely using {selectedMethod.toUpperCase()} encryption!
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Security Features */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-2">AES-256 Encryption</h4>
            <p className="text-sm text-green-600">Military-grade encryption for data protection</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2">RSA-2048 Encryption</h4>
            <p className="text-sm text-blue-600">Asymmetric encryption for maximum security</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h4 className="font-semibold text-purple-800 mb-2">Hybrid Approach</h4>
            <p className="text-sm text-purple-600">Combined AES + RSA for optimal security</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}