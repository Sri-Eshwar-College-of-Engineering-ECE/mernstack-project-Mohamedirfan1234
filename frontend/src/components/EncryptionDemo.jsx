import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheckIcon, 
  LockClosedIcon, 
  LockOpenIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CpuChipIcon
} from "@heroicons/react/24/solid";
import { 
  getEncryptionStatus, 
  simulateSecureTransmission 
} from "../utils/encryption";

export default function EncryptionDemo() {
  const [selectedMethod, setSelectedMethod] = useState('none');
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmissionResult, setTransmissionResult] = useState(null);
  const [sampleData] = useState({
    heartRate: 72,
    spo2: 98,
    temperature: 36.5,
    timestamp: new Date().toISOString(),
    deviceId: "ESP32_001"
  });

  const encryptionMethods = [
    {
      id: 'none',
      name: 'No Encryption',
      icon: LockOpenIcon,
      color: 'red',
      description: 'Data transmitted in plain text',
      security: 'None',
      speed: 'Instant'
    },
    {
      id: 'aes',
      name: 'AES-256-CBC',
      icon: ShieldCheckIcon,
      color: 'blue',
      description: 'Symmetric encryption - Fast & Secure',
      security: 'High',
      speed: 'Very Fast'
    },
    {
      id: 'rsa',
      name: 'RSA-2048',
      icon: LockClosedIcon,
      color: 'green',
      description: 'Asymmetric encryption - Maximum Security',
      security: 'Very High',
      speed: 'Moderate'
    },
    {
      id: 'hybrid',
      name: 'Hybrid (AES + RSA)',
      icon: CpuChipIcon,
      color: 'purple',
      description: 'Best of both worlds',
      security: 'Maximum',
      speed: 'Optimized'
    }
  ];

  const handleTransmission = async () => {
    setIsTransmitting(true);
    setTransmissionResult(null);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const result = simulateSecureTransmission(sampleData, selectedMethod);
    setTransmissionResult(result);
    setIsTransmitting(false);
  };

  const getColorClasses = (color) => {
    const colors = {
      red: 'bg-red-50 border-red-200 text-red-800',
      blue: 'bg-blue-50 border-blue-200 text-blue-800',
      green: 'bg-green-50 border-green-200 text-green-800',
      purple: 'bg-purple-50 border-purple-200 text-purple-800'
    };
    return colors[color] || colors.blue;
  };

  const getButtonColors = (color) => {
    const colors = {
      red: 'bg-red-600 hover:bg-red-700',
      blue: 'bg-blue-600 hover:bg-blue-700',
      green: 'bg-green-600 hover:bg-green-700',
      purple: 'bg-purple-600 hover:bg-purple-700'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          🔐 Encryption Methods Demonstration
        </h3>
        <p className="text-slate-600">
          Compare different encryption methods and see how they protect your IoT data
        </p>
      </div>

      {/* Method Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {encryptionMethods.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;
          
          return (
            <motion.div
              key={method.id}
              className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                isSelected 
                  ? `${getColorClasses(method.color)} border-opacity-100 shadow-md` 
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
              onClick={() => setSelectedMethod(method.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`h-6 w-6 ${
                  isSelected ? '' : 'text-slate-600'
                }`} />
                <h4 className={`font-semibold ${
                  isSelected ? '' : 'text-slate-800'
                }`}>
                  {method.name}
                </h4>
              </div>
              
              <p className={`text-sm mb-3 ${
                isSelected ? '' : 'text-slate-600'
              }`}>
                {method.description}
              </p>
              
              <div className="flex justify-between text-xs">
                <span className={`px-2 py-1 rounded ${
                  method.security === 'None' ? 'bg-red-100 text-red-700' :
                  method.security === 'High' ? 'bg-blue-100 text-blue-700' :
                  method.security === 'Very High' ? 'bg-green-100 text-green-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {method.security}
                </span>
                <span className="text-slate-500">{method.speed}</span>
              </div>

              {isSelected && (
                <motion.div
                  className="absolute inset-0 border-2 border-blue-400 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Sample Data Display */}
      <div className="bg-slate-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-slate-800 mb-2">Sample IoT Data:</h4>
        <div className="bg-white rounded p-3 font-mono text-sm">
          <pre>{JSON.stringify(sampleData, null, 2)}</pre>
        </div>
      </div>

      {/* Transmission Button */}
      <div className="text-center mb-6">
        <motion.button
          onClick={handleTransmission}
          disabled={isTransmitting}
          className={`px-8 py-3 rounded-lg text-white font-semibold transition-all ${
            getButtonColors(encryptionMethods.find(m => m.id === selectedMethod)?.color)
          } disabled:opacity-50 disabled:cursor-not-allowed`}
          whileHover={{ scale: isTransmitting ? 1 : 1.05 }}
          whileTap={{ scale: isTransmitting ? 1 : 0.95 }}
        >
          {isTransmitting ? (
            <div className="flex items-center gap-2">
              <motion.div
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              Transmitting...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <ArrowRightIcon className="h-5 w-5" />
              Simulate Transmission
            </div>
          )}
        </motion.button>
      </div>

      {/* Transmission Animation */}
      <AnimatePresence>
        {isTransmitting && (
          <motion.div
            className="flex items-center justify-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <CpuChipIcon className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-sm text-slate-600">ESP32</p>
              </div>

              <motion.div
                className="flex-1 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mx-4"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <ShieldCheckIcon className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-sm text-slate-600">Gateway</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Display */}
      <AnimatePresence>
        {transmissionResult && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Status Banner */}
            <div className={`p-4 rounded-lg border ${
              transmissionResult.success 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center gap-2">
                {transmissionResult.success ? (
                  <CheckCircleIcon className="h-6 w-6 text-green-600" />
                ) : (
                  <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
                )}
                <h4 className={`font-semibold ${
                  transmissionResult.success ? 'text-green-800' : 'text-red-800'
                }`}>
                  {transmissionResult.success ? 'Transmission Successful' : 'Transmission Failed'}
                </h4>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <ClockIcon className="h-5 w-5 text-blue-600" />
                  <h5 className="font-semibold text-blue-800">Encryption Time</h5>
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  {transmissionResult.encryptionTime.toFixed(2)}ms
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <ClockIcon className="h-5 w-5 text-green-600" />
                  <h5 className="font-semibold text-green-800">Decryption Time</h5>
                </div>
                <p className="text-2xl font-bold text-green-600">
                  {transmissionResult.decryptionTime.toFixed(2)}ms
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheckIcon className="h-5 w-5 text-purple-600" />
                  <h5 className="font-semibold text-purple-800">Security Level</h5>
                </div>
                <p className="text-xl font-bold text-purple-600">
                  {transmissionResult.securityLevel}
                </p>
              </div>
            </div>

            {/* Data Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <h5 className="font-semibold text-slate-800 mb-2">Original Data:</h5>
                <div className="bg-white p-3 rounded border font-mono text-sm max-h-32 overflow-y-auto">
                  <pre>{JSON.stringify(transmissionResult.originalData, null, 2)}</pre>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg">
                <h5 className="font-semibold text-slate-800 mb-2">
                  {selectedMethod === 'none' ? 'Transmitted Data:' : 'Encrypted Data:'}
                </h5>
                <div className="bg-white p-3 rounded border font-mono text-sm max-h-32 overflow-y-auto">
                  <pre>
                    {typeof transmissionResult.encryptedData === 'string' 
                      ? transmissionResult.encryptedData.length > 100 
                        ? transmissionResult.encryptedData.substring(0, 100) + '...'
                        : transmissionResult.encryptedData
                      : JSON.stringify(transmissionResult.encryptedData, null, 2)
                    }
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
