import CryptoJS from 'crypto-js';
import { JSEncrypt } from 'jsencrypt';

/**
 * ===================================================
 * DUAL ENCRYPTION SYSTEM
 * ===================================================
 * 
 * Method 1: AES-256-CBC Encryption (Symmetric)
 * - Fast encryption for large data
 * - Uses shared secret key
 * - Perfect for sensor data transmission
 * 
 * Method 2: RSA-2048 Encryption (Asymmetric) 
 * - Secure key exchange
 * - Public/Private key pairs
 * - Perfect for authentication and small data
 * ===================================================
 */

// ===================================================
// METHOD 1: AES-256-CBC ENCRYPTION KEYS
// ===================================================
const AES_KEY_HEX = '2b7e151628aed2a6abf7158809cf4f3c2b7e151628aed2a6abf7158809cf4f3c';
const AES_IV_HEX = '000102030405060708090a0b0c0d0e0f';

// ===================================================
// METHOD 2: RSA-2048 ENCRYPTION KEYS
// ===================================================
const RSA_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA2Z3QX8fF5jKvN9M8pL2w
Xq4Y7R5tE3sA9B6cD8eF0gH1iJ2kL3mN4oP5qR6sT7uV8wX9yZ0A1B2C3D4E5F6G
7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1V2W3X4Y5Z6a7b8c9d0e1f2g3h4i5j6k7l8m
9n0o1p2q3r4s5t6u7v8w9x0y1z2A3B4C5D6E7F8G9H0I1J2K3L4M5N6O7P8Q9R0S
1T2U3V4W5X6Y7Z8a9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y
3z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0a1b2c3d4e
5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6QIDAQAB
-----END PUBLIC KEY-----`;

const RSA_PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDZndBfx8XmMq83
0zykvbBerhjtHm0TewD0HpwPx4XSAfWInaQvea3ig/mpHqxPu5XzBf3JnQDUHYLc
PgTl9oZ4fwj0nQrUs8zdNO5P6Q7R8S9T0U1V2W3X4Y5Z6a7b8c9d0e1f2g3h4i5j
6k7l8m9n0o1p2q3r4s5t6u7v8w9x0y1z2A3B4C5D6E7F8G9H0I1J2K3L4M5N6O7P
8Q9R0S1T2U3V4W5X6Y7Z8a9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v
0w1x2y3z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0a1b
2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6AgMBAAECggEABa
L1M2N3O4P5Q6R7S8T9U0V1W2X3Y4Z5a6b7c8d9e0f1g2h3i4j5k6l7m8n9o0p1q2
r3s4t5u6v7w8x9y0z1A2B3C4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4
X5Y6Z7a8b9c0d1e2f3g4h5i6j7k8l9m0n1o2p3q4r5s6t7u8v9w0x1y2z3A4B5C6D
7E8F9G0H1I2J3K4L5M6N7O8P9Q0R1S2T3U4V5W6X7Y8Z9a0b1c2d3e4f5g6h7i8j9
k0l1m2n3o4p5q6r7s8t9u0v1w2x3y4z5A6B7C8D9E0F1G2H3I4J5K6L7M8N9O0P1Q
2R3S4T5U6V7W8X9Y0Z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4
x5y6z7QKBgQD8fG9H0I1J2K3L4M5N6O7P8Q9R0S1T2U3V4W5X6Y7Z8a9b0c1d2e3f
4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y3z4A5B6C7D8E9F0G1H2I3J4K5L6
M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s
9t0u1v2w3x4y5z6wKBgQDcnZ4a5b6c7d8e9f0g1h2i3j4k5l6m7n8o9p0q1r2s3t4
u5v6w7x8y9z0A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1V2W3X4Y5Z6
a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8w9x0y1z2A3B4C5D6E7F8G
9H0I1J2K3L4M5N6O7P8Q9R0S1T2U3V4W5X6Y7Z8a9b0c1d2e3f4g5h6i7j8k9l0m1
QKBgH2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0a1b2c3d4e5f6g7h8i9j0k1l
2m3n4o5p6q7r8s9t0u1v2w3x4y5z6A7B8C9D0E1F2G3H4I5J6K7L8M9N0O1P2Q3R4
S5T6U7V8W9X0Y1Z2a3b4c5d6e7f8g9h0i1j2k3l4m5n6o7p8q9r0s1t2u3v4w5x6y
7z8A9B0C1D2E3F4G5H6I7J8K9L0M1N2O3P4Q5R6S7T8U9V0W1X2Y3Z4a5b6c7d8e9
AoGBANydn5qe3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y3z4A5B6C7D8E9
F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0a1b2c3d4e5f6g7h8i9j0k1l
2m3n4o5p6q7r8s9t0u1v2w3x4y5z6A7B8C9D0E1F2G3H4I5J6K7L8M9N0O1P2Q3R4
S5T6U7V8W9X0Y1Z2a3b4c5d6e7f8g9h0i1j2k3l4m5n6o7p8q9r0s1t2u3v4w5x6y
7z8A9B0C1D2E3F4G5H6I7J8K9L0M1N2O3P4Q5R6S7T8U9V0W1X2Y3Z4a5b6c7d8e9
-----END PRIVATE KEY-----`;

// Convert hex string to WordArray
function hexToWordArray(hex) {
  return CryptoJS.enc.Hex.parse(hex);
}

// ===================================================
// RSA ENCRYPTION FUNCTIONS (METHOD 2)
// ===================================================

/**
 * Encrypt data using RSA-2048 (Method 2)
 * @param {Object} data - JSON object to encrypt
 * @returns {string|null} - Base64 encoded encrypted data
 */
export function encryptDataRSA(data) {
  try {
    console.log('🔐 RSA Encrypting data...');
    
    const jsonString = JSON.stringify(data);
    console.log('📄 Plain text:', jsonString);
    
    const encrypt = new JSEncrypt();
    encrypt.setPublicKey(RSA_PUBLIC_KEY);
    
    const encrypted = encrypt.encrypt(jsonString);
    
    if (!encrypted) {
      console.error('❌ RSA Encryption failed');
      return null;
    }
    
    console.log('✅ RSA Encrypted:', encrypted.substring(0, 50) + '...');
    
    return encrypted;
  } catch (error) {
    console.error('❌ RSA Encryption error:', error);
    return null;
  }
}

/**
 * Decrypt RSA-2048 encrypted data (Method 2)
 * @param {string} encryptedData - Base64 encoded encrypted data
 * @returns {Object|null} - Decrypted JSON object or null if decryption fails
 */
export function decryptDataRSA(encryptedData) {
  try {
    console.log('🔓 RSA Decrypting data...');
    console.log('📦 Encrypted:', encryptedData.substring(0, 50) + '...');
    
    const decrypt = new JSEncrypt();
    decrypt.setPrivateKey(RSA_PRIVATE_KEY);
    
    const decrypted = decrypt.decrypt(encryptedData);
    
    if (!decrypted) {
      console.error('❌ RSA Decryption failed');
      return null;
    }
    
    console.log('✅ RSA Decrypted:', decrypted);
    
    const jsonData = JSON.parse(decrypted);
    console.log('📊 Parsed data:', jsonData);
    
    return jsonData;
  } catch (error) {
    console.error('❌ RSA Decryption error:', error);
    return null;
  }
}

// ===================================================
// AES ENCRYPTION FUNCTIONS (METHOD 1)
// ===================================================

/**
 * Decrypt AES-256 encrypted data from ESP32 (Method 1)
 * @param {string} encryptedBase64 - Base64 encoded encrypted data
 * @returns {Object|null} - Decrypted JSON object or null if decryption fails
 */
export function decryptData(encryptedBase64) {
  try {
    console.log('🔓 Decrypting data...');
    console.log('📦 Encrypted (Base64):', encryptedBase64.substring(0, 50) + '...');
    
    // Parse key and IV
    const key = hexToWordArray(AES_KEY_HEX);
    const iv = hexToWordArray(AES_IV_HEX);
    
    // Decrypt
    const decrypted = CryptoJS.AES.decrypt(encryptedBase64, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    
    // Convert to UTF-8 string
    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
    
    if (!decryptedText) {
      console.error('❌ Decryption failed: Empty result');
      return null;
    }
    
    console.log('✅ Decrypted:', decryptedText);
    
    // Parse JSON
    const jsonData = JSON.parse(decryptedText);
    
    console.log('📊 Parsed data:', jsonData);
    
    return jsonData;
  } catch (error) {
    console.error('❌ Decryption error:', error);
    return null;
  }
}

/**
 * Encrypt data using AES-256 (for sending commands to ESP32)
 * @param {Object} data - JSON object to encrypt
 * @returns {string} - Base64 encoded encrypted data
 */
export function encryptData(data) {
  try {
    console.log('🔒 Encrypting data...');
    
    const jsonString = JSON.stringify(data);
    console.log('📄 Plain text:', jsonString);
    
    // Parse key and IV
    const key = hexToWordArray(AES_KEY_HEX);
    const iv = hexToWordArray(AES_IV_HEX);
    
    // Encrypt
    const encrypted = CryptoJS.AES.encrypt(jsonString, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    
    const encryptedBase64 = encrypted.toString();
    
    console.log('✅ Encrypted (Base64):', encryptedBase64.substring(0, 50) + '...');
    
    return encryptedBase64;
  } catch (error) {
    console.error('❌ Encryption error:', error);
    return null;
  }
}

/**
 * Verify data integrity using SHA-256
 * @param {Object} data - Original data object
 * @param {string} expectedHash - Expected SHA-256 hash
 * @returns {boolean} - True if hash matches
 */
export function verifyDataIntegrity(data, expectedHash) {
  try {
    const jsonString = JSON.stringify(data);
    const calculatedHash = CryptoJS.SHA256(jsonString).toString();
    
    const isValid = calculatedHash === expectedHash;
    
    console.log('🔐 Hash verification:', isValid ? '✅ VALID' : '❌ INVALID');
    console.log('Expected:', expectedHash);
    console.log('Calculated:', calculatedHash);
    
    return isValid;
  } catch (error) {
    console.error('❌ Hash verification error:', error);
    return false;
  }
}

/**
 * Generate SHA-256 hash for data
 * @param {Object} data - Data to hash
 * @returns {string} - SHA-256 hash
 */
export function generateHash(data) {
  try {
    const jsonString = JSON.stringify(data);
    const hash = CryptoJS.SHA256(jsonString).toString();
    return hash;
  } catch (error) {
    console.error('❌ Hash generation error:', error);
    return null;
  }
}

/**
 * Process encrypted reading from Firebase
 * @param {Object} reading - Reading object from Firebase
 * @returns {Object} - Processed reading with decrypted data
 */
export function processEncryptedReading(reading) {
  try {
    if (!reading.encrypted) {
      // Data is not encrypted, return as is
      return reading;
    }
    
    console.log('📥 Processing encrypted reading:', reading.deviceId);
    
    // Decrypt the data
    const decryptedData = decryptData(reading.encryptedData);
    
    if (!decryptedData) {
      console.error('❌ Failed to decrypt reading');
      return null;
    }
    
    // Verify data integrity
    if (reading.dataHash) {
      const isValid = verifyDataIntegrity(decryptedData, reading.dataHash);
      if (!isValid) {
        console.warn('⚠️ Data integrity check failed!');
        return {
          ...reading,
          ...decryptedData,
          integrityValid: false,
          securityWarning: 'Data integrity check failed'
        };
      }
    }
    
    // Return combined object
    return {
      ...reading,
      ...decryptedData,
      encrypted: true,
      decrypted: true,
      integrityValid: true
    };
  } catch (error) {
    console.error('❌ Error processing encrypted reading:', error);
    return null;
  }
}

/**
 * Get comprehensive encryption status information
 * @param {string} method - 'aes' or 'rsa' or 'both'
 * @returns {Object} - Encryption status
 */
export function getEncryptionStatus(method = 'both') {
  const aesStatus = {
    name: 'AES-256-CBC',
    type: 'Symmetric',
    algorithm: 'AES-256-CBC',
    keySize: 256,
    blockSize: 128,
    mode: 'CBC',
    padding: 'PKCS7',
    hashAlgorithm: 'SHA-256',
    status: 'Active',
    description: 'Fast encryption for large data transmission',
    useCase: 'Sensor data, real-time monitoring',
    security: 'High',
    performance: 'Very Fast'
  };

  const rsaStatus = {
    name: 'RSA-2048',
    type: 'Asymmetric',
    algorithm: 'RSA-2048',
    keySize: 2048,
    blockSize: 256,
    mode: 'PKCS1',
    padding: 'PKCS1',
    hashAlgorithm: 'SHA-256',
    status: 'Active',
    description: 'Secure key exchange and authentication',
    useCase: 'Authentication, key exchange, small data',
    security: 'Very High',
    performance: 'Moderate'
  };

  switch (method) {
    case 'aes':
      return { method1: aesStatus };
    case 'rsa':
      return { method2: rsaStatus };
    case 'both':
    default:
      return {
        method1: aesStatus,
        method2: rsaStatus,
        hybrid: {
          name: 'Hybrid AES + RSA',
          description: 'Best of both worlds - RSA for key exchange, AES for data',
          security: 'Maximum',
          performance: 'Optimized'
        }
      };
  }
}

/**
 * Simulate data transmission with different security methods
 * @param {Object} data - Data to transmit
 * @param {string} method - 'none', 'aes', 'rsa', 'hybrid'
 * @returns {Object} - Transmission result with timing and security info
 */
export function simulateSecureTransmission(data, method = 'none') {
  const startTime = performance.now();
  let result = {
    method,
    originalData: data,
    encryptedData: null,
    decryptedData: null,
    success: false,
    encryptionTime: 0,
    decryptionTime: 0,
    totalTime: 0,
    securityLevel: 'None',
    dataSize: JSON.stringify(data).length
  };

  try {
    switch (method) {
      case 'none':
        result.encryptedData = data;
        result.decryptedData = data;
        result.success = true;
        result.securityLevel = 'None';
        break;

      case 'aes':
        const encryptStart = performance.now();
        result.encryptedData = encryptData(data);
        result.encryptionTime = performance.now() - encryptStart;
        
        const decryptStart = performance.now();
        result.decryptedData = decryptData(result.encryptedData);
        result.decryptionTime = performance.now() - decryptStart;
        
        result.success = result.encryptedData && result.decryptedData;
        result.securityLevel = 'High';
        break;

      case 'rsa':
        const rsaEncryptStart = performance.now();
        result.encryptedData = encryptDataRSA(data);
        result.encryptionTime = performance.now() - rsaEncryptStart;
        
        const rsaDecryptStart = performance.now();
        result.decryptedData = decryptDataRSA(result.encryptedData);
        result.decryptionTime = performance.now() - rsaDecryptStart;
        
        result.success = result.encryptedData && result.decryptedData;
        result.securityLevel = 'Very High';
        break;

      case 'hybrid':
        // RSA for key exchange, AES for data
        const hybridStart = performance.now();
        const sessionKey = CryptoJS.lib.WordArray.random(32).toString();
        const keyEncrypted = encryptDataRSA({ sessionKey });
        const dataEncrypted = encryptData(data);
        result.encryptionTime = performance.now() - hybridStart;
        
        const hybridDecryptStart = performance.now();
        const keyDecrypted = decryptDataRSA(keyEncrypted);
        result.decryptedData = decryptData(dataEncrypted);
        result.decryptionTime = performance.now() - hybridDecryptStart;
        
        result.encryptedData = { keyData: keyEncrypted, payload: dataEncrypted };
        result.success = keyDecrypted && result.decryptedData;
        result.securityLevel = 'Maximum';
        break;
    }

    result.totalTime = performance.now() - startTime;
    return result;

  } catch (error) {
    console.error('❌ Transmission simulation error:', error);
    result.error = error.message;
    result.totalTime = performance.now() - startTime;
    return result;
  }
}

export default {
  // AES Functions (Method 1)
  decryptData,
  encryptData,
  // RSA Functions (Method 2)
  encryptDataRSA,
  decryptDataRSA,
  // Utility Functions
  verifyDataIntegrity,
  generateHash,
  processEncryptedReading,
  getEncryptionStatus,
  simulateSecureTransmission
};
