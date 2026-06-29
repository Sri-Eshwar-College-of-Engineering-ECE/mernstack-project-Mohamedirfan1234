"""
ESP32 Connection Checker
Helps identify and verify ESP32 connection on COM ports
"""

import serial.tools.list_ports
import sys

def list_com_ports():
    """List all available COM ports"""
    ports = serial.tools.list_ports.comports()
    
    print("\n" + "="*60)
    print("Available COM Ports")
    print("="*60)
    
    if not ports:
        print("❌ No COM ports found!")
        print("\nTroubleshooting:")
        print("1. Connect ESP32 via USB cable")
        print("2. Install CP210x or CH340 USB drivers")
        print("3. Try a different USB cable (data cable, not charge-only)")
        return None
    
    esp32_port = None
    
    for i, port in enumerate(ports, 1):
        print(f"\n{i}. Port: {port.device}")
        print(f"   Description: {port.description}")
        print(f"   Hardware ID: {port.hwid}")
        
        # Check if it's likely an ESP32
        if any(keyword in port.description.lower() for keyword in ['cp210', 'ch340', 'usb', 'serial']):
            print(f"   ✅ Likely ESP32 device!")
            if port.device == "COM3":
                print(f"   ⭐ This is COM3 (your target port)")
                esp32_port = port.device
    
    print("\n" + "="*60)
    return esp32_port

def test_serial_connection(port, baudrate=115200):
    """Test serial connection to ESP32"""
    print(f"\n🔌 Testing connection to {port} at {baudrate} baud...")
    
    try:
        ser = serial.Serial(port, baudrate, timeout=2)
        print(f"✅ Successfully opened {port}")
        print(f"   Waiting for data...")
        
        # Try to read some data
        for i in range(5):
            if ser.in_waiting > 0:
                data = ser.readline().decode('utf-8', errors='ignore').strip()
                if data:
                    print(f"   📥 Received: {data}")
        
        ser.close()
        print(f"✅ Connection test successful!")
        return True
        
    except serial.SerialException as e:
        print(f"❌ Failed to open {port}")
        print(f"   Error: {e}")
        print("\nTroubleshooting:")
        print("1. Close Arduino IDE Serial Monitor")
        print("2. Close any other programs using the port")
        print("3. Try unplugging and replugging ESP32")
        return False
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        return False

def main():
    print("\n" + "="*60)
    print("ESP32 IoT Smart Gateway - Connection Checker")
    print("="*60)
    
    # List all COM ports
    esp32_port = list_com_ports()
    
    # If COM3 is available, test it
    if esp32_port:
        print(f"\n✅ ESP32 detected on {esp32_port}")
        
        response = input(f"\nTest connection to {esp32_port}? (y/n): ").lower()
        if response == 'y':
            test_serial_connection(esp32_port)
    else:
        print("\n⚠️  COM3 not found. Available ports listed above.")
    
    print("\n" + "="*60)
    print("Next Steps:")
    print("1. Open Arduino IDE")
    print("2. Select Tools → Board → ESP32 Dev Module")
    print("3. Select Tools → Port → COM3")
    print("4. Open esp32_firebase_iot.ino")
    print("5. Update WiFi credentials")
    print("6. Click Upload button")
    print("="*60 + "\n")

if __name__ == "__main__":
    try:
        import serial
    except ImportError:
        print("\n❌ pyserial not installed!")
        print("Install it with: pip install pyserial")
        sys.exit(1)
    
    main()
