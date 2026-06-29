import { useState } from "react";

export default function TestEncryption() {
  const [method, setMethod] = useState('aes');

  return (
    <div className="bg-yellow-100 border-2 border-yellow-500 p-4 rounded-lg m-4">
      <h3 className="text-lg font-bold text-yellow-800">🔧 TEST: New Encryption Component</h3>
      <p className="text-yellow-700">If you can see this, the new components are loading!</p>
      
      <div className="mt-2">
        <label className="text-yellow-800 font-medium">Test Encryption Method:</label>
        <select 
          value={method} 
          onChange={(e) => setMethod(e.target.value)}
          className="ml-2 px-2 py-1 border rounded"
        >
          <option value="none">No Encryption</option>
          <option value="aes">AES-256-CBC</option>
          <option value="rsa">RSA-2048</option>
          <option value="hybrid">Hybrid</option>
        </select>
        <span className="ml-2 text-yellow-700">Selected: {method}</span>
      </div>
    </div>
  );
}
