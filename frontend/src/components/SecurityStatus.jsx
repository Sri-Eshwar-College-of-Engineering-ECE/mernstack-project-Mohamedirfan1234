import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheckIcon, 
  LockClosedIcon,
  KeyIcon,
  CpuChipIcon,
  SignalIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/solid";
import { getEncryptionStatus } from "../utils/encryption";

export default function SecurityStatus() {
  const [encryptionStatus, setEncryptionStatus] = useState(null);
  const [activeConnections, setActiveConnections] = useState(3);
  const [securityLevel, setSecurityLevel] = useState('maximum');

  useEffect(() => {
    const status = getEncryptionStatus('both');
    setEncryptionStatus(status);
  }, []);

  const securityMetrics = [
    {
      label: 'Active Connections',
      value: activeConnections,
      icon: SignalIcon,
      color: 'blue',
      status: 'secure'
    },
    {
      label: 'Encryption Methods',
      value: '2 Active',
      icon: LockClosedIcon,
      color: 'green',
      status: 'secure'
    },
    {
      label: 'Key Strength',
      value: '2048-bit',
      icon: KeyIcon,
      color: 'purple',
      status: 'secure'
    },
    {
      label: 'Security Level',
      value: 'Maximum',
      icon: ShieldCheckIcon,
      color: 'emerald',
      status: 'secure'
    }
  ];

  const getStatusColor = (status) => {
    return status === 'secure' ? 'text-green-600' : 'text-red-600';
  };

  const getBackgroundColor = (color) => {
    const colors = {
      blue: 'bg-blue-50',
      green: 'bg-green-50',
      purple: 'bg-purple-50',
      emerald: 'bg-emerald-50'
    };
    return colors[color] || 'bg-slate-50';
  };

  const getIconColor = (color) => {
    const colors = {
      blue: 'text-blue-600',
      green: 'text-green-600',
      purple: 'text-purple-600',
      emerald: 'text-emerald-600'
    };
    return colors[color] || 'text-slate-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Security Status</h3>
          <p className="text-slate-600">Real-time security monitoring</p>
        </div>
        <motion.div
          className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg"
          animate={{ 
            scale: [1, 1.05, 1],
            backgroundColor: ['rgb(240 253 244)', 'rgb(220 252 231)', 'rgb(240 253 244)']
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <CheckCircleIcon className="h-5 w-5 text-green-600" />
          <span className="text-green-800 font-semibold">All Systems Secure</span>
        </motion.div>
      </div>

      {/* Security Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {securityMetrics.map((metric, index) => {
          const Icon = metric.icon;
          
          return (
            <motion.div
              key={metric.label}
              className={`${getBackgroundColor(metric.color)} p-4 rounded-lg border border-opacity-20`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`h-6 w-6 ${getIconColor(metric.color)}`} />
                <div className={`w-2 h-2 rounded-full ${
                  metric.status === 'secure' ? 'bg-green-400' : 'bg-red-400'
                }`} />
              </div>
              <h4 className="text-sm font-medium text-slate-600 mb-1">
                {metric.label}
              </h4>
              <p className="text-xl font-bold text-slate-800">
                {metric.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Encryption Methods Status */}
      {encryptionStatus && (
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-slate-800">Active Encryption Methods</h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Method 1: AES */}
            <motion.div
              className="bg-blue-50 border border-blue-200 rounded-lg p-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h5 className="font-semibold text-blue-800">
                    {encryptionStatus.method1.name}
                  </h5>
                  <p className="text-sm text-blue-600">
                    {encryptionStatus.method1.type}
                  </p>
                </div>
                <motion.div
                  className="ml-auto w-3 h-3 bg-green-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.7, 1]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Key Size:</span>
                  <span className="font-medium">{encryptionStatus.method1.keySize} bits</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Security:</span>
                  <span className="font-medium text-green-600">
                    {encryptionStatus.method1.security}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Performance:</span>
                  <span className="font-medium text-blue-600">
                    {encryptionStatus.method1.performance}
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-slate-500 mt-3">
                {encryptionStatus.method1.description}
              </p>
            </motion.div>

            {/* Method 2: RSA */}
            <motion.div
              className="bg-green-50 border border-green-200 rounded-lg p-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h5 className="font-semibold text-green-800">
                    {encryptionStatus.method2.name}
                  </h5>
                  <p className="text-sm text-green-600">
                    {encryptionStatus.method2.type}
                  </p>
                </div>
                <motion.div
                  className="ml-auto w-3 h-3 bg-green-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.7, 1]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                />
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Key Size:</span>
                  <span className="font-medium">{encryptionStatus.method2.keySize} bits</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Security:</span>
                  <span className="font-medium text-green-600">
                    {encryptionStatus.method2.security}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Performance:</span>
                  <span className="font-medium text-green-600">
                    {encryptionStatus.method2.performance}
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-slate-500 mt-3">
                {encryptionStatus.method2.description}
              </p>
            </motion.div>
          </div>

          {/* Hybrid Method */}
          <motion.div
            className="bg-purple-50 border border-purple-200 rounded-lg p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <CpuChipIcon className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h5 className="font-semibold text-purple-800">
                  {encryptionStatus.hybrid.name}
                </h5>
                <p className="text-sm text-purple-600">
                  Combined Security Approach
                </p>
              </div>
              <div className="ml-auto flex gap-1">
                <motion.div
                  className="w-2 h-2 bg-purple-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.5, 1]
                  }}
                  transition={{ 
                    duration: 1, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div
                  className="w-2 h-2 bg-purple-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.5, 1]
                  }}
                  transition={{ 
                    duration: 1, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.2
                  }}
                />
                <motion.div
                  className="w-2 h-2 bg-purple-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.5, 1]
                  }}
                  transition={{ 
                    duration: 1, 
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.4
                  }}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="font-medium text-purple-800">Security</div>
                <div className="text-purple-600">{encryptionStatus.hybrid.security}</div>
              </div>
              <div className="text-center">
                <div className="font-medium text-purple-800">Performance</div>
                <div className="text-purple-600">{encryptionStatus.hybrid.performance}</div>
              </div>
              <div className="text-center">
                <div className="font-medium text-purple-800">Status</div>
                <div className="text-green-600 font-semibold">Active</div>
              </div>
            </div>
            
            <p className="text-xs text-slate-500 mt-3">
              {encryptionStatus.hybrid.description}
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
