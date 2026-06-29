/**
 * Stop ESP32 Simulator Script
 * Gracefully stops the running simulator process
 */

import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function stopSimulator() {
  console.log('🛑 Stopping ESP32 Simulator...');
  
  try {
    // Find and kill the simulator process
    if (process.platform === 'win32') {
      // Windows
      await execAsync('taskkill /f /im node.exe /fi "WINDOWTITLE eq ESP32 Simulator"');
    } else {
      // Linux/Mac
      await execAsync('pkill -f "esp32-simulator.js"');
    }
    
    console.log('✅ ESP32 Simulator stopped successfully');
  } catch (error) {
    console.log('⚠️ No running simulator found or already stopped');
  }
}

stopSimulator();
