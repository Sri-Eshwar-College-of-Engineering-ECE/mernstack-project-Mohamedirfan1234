import { useState } from "react";

export default function SimpleEncryptionDemo() {
  const [encryptionMethod, setEncryptionMethod] = useState('none');
  const [isTransmitting, setIsTransmitting] = useState(false);

  const sampleData = {
    heartRate: 72,
    spo2: 98,
    temperature: 36.5
  };

  const simulateTransmission = () => {
    setIsTransmitting(true);
    setTimeout(() => setIsTransmitting(false), 2000);
  };

  const getEncryptedData = () => {
    switch(encryptionMethod) {
      case 'aes':
        return 'U2FsdGVkX1+vupppZksvRf5pq5g5XjFRIipRkwB0K1Y96Qsv2Lm+31cmzaAILwyt';
      case 'rsa':
        return 'gQcNwqLnHhtcJhiJDyMDQxRQQ2w7Q1pcJhiJDyMDQxRQQ2w7Q1pcJhiJDyMDQxRQ';
      case 'hybrid':
        return 'RSA_KEY: gQcNwqLnHhtc... + AES_DATA: U2FsdGVkX1+vuppp...';
      default:
        return JSON.stringify(sampleData);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">🔐 Encryption Methods Demo</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        {[
          { id: 'none', name: 'No Encryption', emoji: '❌' },
          { id: 'aes', name: 'AES-256-CBC', emoji: '🛡️' },
          { id: 'rsa', name: 'RSA-2048', emoji: '🔑' },
          { id: 'hybrid', name: 'Hybrid', emoji: '⚡' }
        ].map((method) => (
          <button
            key={method.id}
            onClick={() => setEncryptionMethod(method.id)}
            className={`p-3 rounded-lg font-semibold transition-all ${
              encryptionMethod === method.id
                ? 'bg-white text-blue-600 shadow-lg'
                : 'bg-white/20 hover:bg-white/30'
            }`}
          >
            <div className="text-2xl mb-1">{method.emoji}</div>
            <div className="text-sm">{method.name}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white/10 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Original Data:</h3>
          <div className="bg-black/20 p-2 rounded text-sm font-mono">
            {JSON.stringify(sampleData, null, 2)}
          </div>
        </div>
        
        <div className="bg-white/10 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">
            {encryptionMethod === 'none' ? 'Transmitted Data:' : 'Encrypted Data:'}
          </h3>
          <div className="bg-black/20 p-2 rounded text-sm font-mono break-all">
            {getEncryptedData()}
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={simulateTransmission}
          disabled={isTransmitting}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            isTransmitting
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-white text-blue-600 hover:bg-gray-100'
          }`}
        >
          {isTransmitting ? '🔄 Transmitting...' : `🚀 Simulate ${encryptionMethod.toUpperCase()} Transmission`}
        </button>
      </div>

      {isTransmitting && (
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-2 bg-green-500 px-4 py-2 rounded-lg">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span>Transmitting with {encryptionMethod.toUpperCase()} encryption...</span>
          </div>
        </div>
      )}

      <div className="mt-4 text-sm opacity-90">
        <strong>Method Explanation:</strong>
        <ul className="mt-2 space-y-1">
          <li>❌ <strong>No Encryption:</strong> Data sent in plain text - NOT SECURE</li>
          <li>🛡️ <strong>AES-256-CBC:</strong> Fast symmetric encryption - SECURE</li>
          <li>🔑 <strong>RSA-2048:</strong> Asymmetric encryption - VERY SECURE</li>
          <li>⚡ <strong>Hybrid:</strong> RSA + AES combination - MAXIMUM SECURITY</li>
        </ul>
      </div>
    </div>
  );
}
