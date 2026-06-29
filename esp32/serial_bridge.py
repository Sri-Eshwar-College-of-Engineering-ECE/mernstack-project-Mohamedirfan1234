#!/usr/bin/env python3
"""
ESP32 USB Serial Bridge to Firebase
====================================

This script reads encrypted health data from ESP32 via USB serial
and forwards it to Firebase Realtime Database.

Features:
- Auto-detect ESP32 COM port on Windows
- Parse encrypted sensor data
- Send to Firebase with authentication
- Real-time console monitoring
- Error handling and reconnection
- Visual feedback with colors

Requirements:
- pyserial
- requests
- colorama (for colored output)

Usage:
    python serial_bridge.py
"""

import serial
import serial.tools.list_ports
import requests
import json
import time
import sys
from datetime import datetime
from colorama import init, Fore, Back, Style

# Initialize colorama for Windows
init(autoreset=True)

# ============================================
# CONFIGURATION
# ============================================

# Firebase Configuration
FIREBASE_URL = "https://smartgateway-backend-default-rtdb.firebaseio.com"
FIREBASE_AUTH_EMAIL = "esp32@smartgateway.com"
FIREBASE_AUTH_PASSWORD = "esp32secure123"
FIREBASE_API_KEY = "AIzaSyDUUnFLRV0OLvY5k-s1fS24HI86EBeQs0s"

# Serial Configuration
BAUD_RATE = 115200
SERIAL_TIMEOUT = 2

# Global variables
firebase_token = None
serial_connection = None
data_count = 0

# ============================================
# FIREBASE AUTHENTICATION
# ============================================

def authenticate_firebase():
    """Authenticate with Firebase and get ID token"""
    global firebase_token
    
    print(f"\n{Fore.CYAN}╔════════════════════════════════════╗")
    print(f"{Fore.CYAN}║    Firebase Authentication        ║")
    print(f"{Fore.CYAN}╚════════════════════════════════════╝")
    
    auth_url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={FIREBASE_API_KEY}"
    
    payload = {
        "email": FIREBASE_AUTH_EMAIL,
        "password": FIREBASE_AUTH_PASSWORD,
        "returnSecureToken": True
    }
    
    try:
        print(f"{Fore.YELLOW}🔐 Authenticating...", end=" ")
        response = requests.post(auth_url, json=payload)
        
        if response.status_code == 200:
            data = response.json()
            firebase_token = data['idToken']
            print(f"{Fore.GREEN}✅ Success!")
            print(f"{Fore.GREEN}📧 Email: {FIREBASE_AUTH_EMAIL}")
            return True
        else:
            print(f"{Fore.RED}❌ Failed!")
            print(f"{Fore.RED}Error: {response.text}")
            return False
    except Exception as e:
        print(f"{Fore.RED}❌ Error: {str(e)}")
        return False

# ============================================
# SERIAL PORT DETECTION
# ============================================

def find_esp32_port():
    """Auto-detect ESP32 COM port on Windows"""
    print(f"\n{Fore.CYAN}╔════════════════════════════════════╗")
    print(f"{Fore.CYAN}║    Serial Port Detection          ║")
    print(f"{Fore.CYAN}╚════════════════════════════════════╝")
    
    ports = serial.tools.list_ports.comports()
    
    print(f"{Fore.YELLOW}🔍 Scanning for ESP32...")
    
    for port in ports:
        print(f"{Fore.CYAN}   Found: {port.device} - {port.description}")
        
        # ESP32 usually shows as "USB-SERIAL CH340" or "CP210x" or "Silicon Labs"
        if any(keyword in port.description.upper() for keyword in 
               ['CH340', 'CP210', 'SILICON LABS', 'USB SERIAL', 'UART']):
            print(f"{Fore.GREEN}✅ ESP32 detected on {port.device}")
            return port.device
    
    # If no specific match, return first available port
    if ports:
        print(f"{Fore.YELLOW}⚠️  Using first available port: {ports[0].device}")
        return ports[0].device
    
    print(f"{Fore.RED}❌ No serial ports found!")
    return None

def connect_serial(port):
    """Connect to ESP32 via serial"""
    global serial_connection
    
    try:
        print(f"{Fore.YELLOW}📡 Connecting to {port}...", end=" ")
        serial_connection = serial.Serial(port, BAUD_RATE, timeout=SERIAL_TIMEOUT)
        time.sleep(2)  # Wait for connection to stabilize
        print(f"{Fore.GREEN}✅ Connected!")
        return True
    except Exception as e:
        print(f"{Fore.RED}❌ Failed: {str(e)}")
        return False

# ============================================
# DATA PARSING
# ============================================

def parse_serial_data(line):
    """Parse serial data from ESP32
    
    Format: DATA|timestamp|heartRate|spo2|temperature|encrypted|hash|deviceId
    """
    try:
        if not line.startswith("DATA|"):
            return None
        
        parts = line.split("|")
        
        if len(parts) != 8:
            return None
        
        data = {
            "timestamp": int(parts[1]),
            "heartRate": float(parts[2]),
            "spo2": float(parts[3]),
            "temperature": float(parts[4]),
            "encryptedData": parts[5],
            "hash": parts[6],
            "deviceId": parts[7],
            "encrypted": True,
            "source": "USB_BRIDGE"
        }
        
        return data
    except Exception as e:
        print(f"{Fore.RED}⚠️  Parse error: {str(e)}")
        return None

# ============================================
# FIREBASE UPLOAD
# ============================================

def send_to_firebase(data):
    """Send parsed data to Firebase"""
    global firebase_token, data_count
    
    if not firebase_token:
        print(f"{Fore.RED}❌ No Firebase token! Re-authenticating...")
        if not authenticate_firebase():
            return False
    
    # Create Firebase path
    path = f"/readings/{data['deviceId']}/{data['timestamp']}.json"
    url = f"{FIREBASE_URL}{path}?auth={firebase_token}"
    
    try:
        response = requests.put(url, json=data)
        
        if response.status_code == 200:
            data_count += 1
            print(f"{Fore.GREEN}✅ Uploaded to Firebase! (Count: {data_count})")
            return True
        else:
            print(f"{Fore.RED}❌ Upload failed: {response.status_code}")
            
            # Token might be expired, try re-authenticating
            if response.status_code == 401:
                print(f"{Fore.YELLOW}🔄 Token expired, re-authenticating...")
                if authenticate_firebase():
                    return send_to_firebase(data)  # Retry
            
            return False
    except Exception as e:
        print(f"{Fore.RED}❌ Upload error: {str(e)}")
        return False

# ============================================
# MAIN MONITORING LOOP
# ============================================

def monitor_serial():
    """Main loop to monitor serial data and send to Firebase"""
    global serial_connection
    
    print(f"\n{Fore.CYAN}╔═══════════════════════════════════════════════════╗")
    print(f"{Fore.CYAN}║     ✅ BRIDGE ACTIVE - MONITORING STARTED        ║")
    print(f"{Fore.CYAN}╚═══════════════════════════════════════════════════╝\n")
    print(f"{Fore.YELLOW}💡 Listening for ESP32 data...")
    print(f"{Fore.YELLOW}💡 Press Ctrl+C to stop\n")
    
    try:
        while True:
            if serial_connection and serial_connection.in_waiting > 0:
                try:
                    line = serial_connection.readline().decode('utf-8').strip()
                    
                    # Display all output from ESP32
                    if line:
                        # Check if it's data line
                        if line.startswith("DATA|"):
                            print(f"\n{Fore.MAGENTA}{'='*60}")
                            print(f"{Fore.CYAN}📥 Received from ESP32:")
                            print(f"{Fore.WHITE}{line[:100]}..." if len(line) > 100 else f"{Fore.WHITE}{line}")
                            
                            # Parse data
                            data = parse_serial_data(line)
                            
                            if data:
                                print(f"\n{Fore.GREEN}📊 Parsed Data:")
                                print(f"{Fore.YELLOW}   ❤️  Heart Rate: {data['heartRate']} BPM")
                                print(f"{Fore.YELLOW}   💨 SpO2: {data['spo2']}%")
                                print(f"{Fore.YELLOW}   🌡️  Temperature: {data['temperature']}°C")
                                print(f"{Fore.YELLOW}   🔐 Encrypted: Yes")
                                print(f"{Fore.YELLOW}   📱 Device: {data['deviceId']}")
                                
                                # Send to Firebase
                                print(f"\n{Fore.CYAN}📤 Uploading to Firebase...")
                                send_to_firebase(data)
                            else:
                                print(f"{Fore.RED}❌ Failed to parse data")
                            
                            print(f"{Fore.MAGENTA}{'='*60}\n")
                        else:
                            # Display other ESP32 output
                            print(f"{Fore.CYAN}[ESP32] {line}")
                
                except UnicodeDecodeError:
                    pass  # Ignore decode errors
                except Exception as e:
                    print(f"{Fore.RED}⚠️  Error reading serial: {str(e)}")
            
            time.sleep(0.1)
    
    except KeyboardInterrupt:
        print(f"\n\n{Fore.YELLOW}🛑 Stopping bridge...")
        if serial_connection:
            serial_connection.close()
        print(f"{Fore.GREEN}✅ Bridge stopped. Total data sent: {data_count}")
        sys.exit(0)

# ============================================
# MAIN FUNCTION
# ============================================

def main():
    """Main entry point"""
    print(f"{Fore.CYAN}{Style.BRIGHT}")
    print("╔═══════════════════════════════════════════════════╗")
    print("║                                                   ║")
    print("║    ESP32 USB Serial Bridge to Firebase           ║")
    print("║    Version 1.0 - Real-time Data Forwarding       ║")
    print("║                                                   ║")
    print("╚═══════════════════════════════════════════════════╝")
    print(f"{Style.RESET_ALL}")
    
    # Step 1: Authenticate with Firebase
    if not authenticate_firebase():
        print(f"\n{Fore.RED}❌ Cannot proceed without Firebase authentication!")
        sys.exit(1)
    
    # Step 2: Find ESP32 port
    port = find_esp32_port()
    if not port:
        print(f"\n{Fore.RED}❌ Cannot find ESP32!")
        print(f"{Fore.YELLOW}💡 Make sure ESP32 is connected via USB")
        sys.exit(1)
    
    # Step 3: Connect to serial
    if not connect_serial(port):
        print(f"\n{Fore.RED}❌ Cannot connect to serial port!")
        sys.exit(1)
    
    # Step 4: Start monitoring
    monitor_serial()

if __name__ == "__main__":
    main()
