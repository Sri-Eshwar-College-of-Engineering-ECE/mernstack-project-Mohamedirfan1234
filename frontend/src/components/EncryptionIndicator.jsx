import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheckIcon, 
  LockClosedIcon,
  LockOpenIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/solid";

export default function EncryptionIndicator({ 
  isEncrypted = false, 
  encryptionMethod = 'none',
  className = '',
  showDetails = true 
}) {
  const [pulseAnimation, setPulseAnimation] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseAnimation(prev => !prev);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getEncryptionInfo = () => {
    switch (encryptionMethod) {
      case 'aes':
        return {
          icon: ShieldCheckIcon,
          label: 'AES-256 Encrypted',
          color: 'blue',
          bgColor: 'bg-blue-50',
          textColor: 'text-blue-800',
          iconColor: 'text-blue-600',
          borderColor: 'border-blue-200',
          description: 'Symmetric encryption active'
        };
      case 'rsa':
        return {
          icon: LockClosedIcon,
          label: 'RSA-2048 Encrypted',
          color: 'green',
          bgColor: 'bg-green-50',
          textColor: 'text-green-800',
          iconColor: 'text-green-600',
          borderColor: 'border-green-200',
          description: 'Asymmetric encryption active'
        };
      case 'hybrid':
        return {
          icon: ShieldCheckIcon,
          label: 'Hybrid Encrypted',
          color: 'purple',
          bgColor: 'bg-purple-50',
          textColor: 'text-purple-800',
          iconColor: 'text-purple-600',
          borderColor: 'border-purple-200',
          description: 'AES + RSA encryption active'
        };
      case 'none':
      default:
        return {
          icon: isEncrypted ? LockOpenIcon : ExclamationTriangleIcon,
          label: isEncrypted ? 'Basic Security' : 'No Encryption',
          color: 'red',
          bgColor: 'bg-red-50',
          textColor: 'text-red-800',
          iconColor: 'text-red-600',
          borderColor: 'border-red-200',
          description: isEncrypted ? 'Basic security enabled' : 'Data transmitted in plain text'
        };
    }
  };

  const encryptionInfo = getEncryptionInfo();
  const Icon = encryptionInfo.icon;

  return (
    <motion.div
      className={`relative ${encryptionInfo.bgColor} ${encryptionInfo.borderColor} border rounded-lg p-3 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Main Content */}
      <div className="flex items-center gap-3">
        {/* Animated Icon */}
        <motion.div
          className="relative"
          animate={pulseAnimation && (isEncrypted || encryptionMethod !== 'none') ? {
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          } : {}}
          transition={{ 
            duration: 1.5,
            ease: "easeInOut"
          }}
        >
          <Icon className={`h-6 w-6 ${encryptionInfo.iconColor}`} />
          
          {/* Security Level Indicator */}
          <AnimatePresence>
            {(isEncrypted || encryptionMethod !== 'none') && (
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [1, 1.2, 1], 
                  opacity: [1, 0.7, 1] 
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ 
                  duration: 1, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Text Content */}
        <div className="flex-1">
          <div className={`font-semibold ${encryptionInfo.textColor} text-sm`}>
            {encryptionInfo.label}
          </div>
          {showDetails && (
            <div className={`text-xs ${encryptionInfo.textColor} opacity-75`}>
              {encryptionInfo.description}
            </div>
          )}
        </div>

        {/* Status Badge */}
        <motion.div
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            isEncrypted || encryptionMethod !== 'none'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
          animate={pulseAnimation ? {
            backgroundColor: isEncrypted || encryptionMethod !== 'none' 
              ? ['rgb(220 252 231)', 'rgb(187 247 208)', 'rgb(220 252 231)']
              : ['rgb(254 226 226)', 'rgb(252 165 165)', 'rgb(254 226 226)']
          } : {}}
          transition={{ 
            duration: 2,
            ease: "easeInOut"
          }}
        >
          {isEncrypted || encryptionMethod !== 'none' ? 'SECURE' : 'UNSECURE'}
        </motion.div>
      </div>

      {/* Encryption Method Details */}
      {showDetails && encryptionMethod !== 'none' && (
        <motion.div
          className="mt-3 pt-3 border-t border-opacity-30 border-current"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className={`${encryptionInfo.textColor} opacity-75`}>Method:</span>
              <span className={`ml-1 font-medium ${encryptionInfo.textColor}`}>
                {encryptionMethod.toUpperCase()}
              </span>
            </div>
            <div>
              <span className={`${encryptionInfo.textColor} opacity-75`}>Status:</span>
              <span className="ml-1 font-medium text-green-600">Active</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Animated Border Effect for Secure Connections */}
      <AnimatePresence>
        {(isEncrypted || encryptionMethod !== 'none') && (
          <motion.div
            className="absolute inset-0 rounded-lg border-2 border-green-400 opacity-30"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ 
              scale: [1, 1.02, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            exit={{ scale: 1, opacity: 0 }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
