/*
 * ESP32 IoT Smart Gateway - Firebase Integration
 * Sends sensor data (Heart Rate, SpO2, Temperature) to Firebase Realtime Database
 * 
 * Hardware: ESP32 DevKit
 * Sensors: MAX30102 (Heart Rate & SpO2), DHT22/DS18B20 (Temperature)
 * 
 * Required Libraries:
 * - Firebase ESP32 Client by Mobizt
 * - WiFi (built-in)
 * - Wire (built-in)
 */

#include <WiFi.h>
#include <Firebase_ESP_Client.h>
#include "addons/TokenHelper.h"
#include "addons/RTDBHelper.h"

// WiFi credentials
#define WIFI_SSID "Redmi125G"
#define WIFI_PASSWORD "12345678"

// Firebase project credentials
#define API_KEY "AIzaSyDUUnFLRV0OLvY5k-s1fS24HI86EBeQs0s"
#define DATABASE_URL "https://smartgateway-backend-default-rtdb.firebaseio.com"

// Firebase objects
FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;

// Timing variables
unsigned long sendDataPrevMillis = 0;
const long sendDataInterval = 5000; // Send data every 5 seconds
bool signupOK = false;

// Sensor data variables
float heartRate = 0;
float spo2 = 0;
float temperature = 0;

void setup() {
  Serial.begin(115200);
  Serial.println("\n=================================");
  Serial.println("ESP32 IoT Smart Gateway");
  Serial.println("=================================\n");

  // Connect to WiFi
  connectToWiFi();

  // Configure Firebase
  config.api_key = API_KEY;
  config.database_url = DATABASE_URL;

  // Sign up anonymously (or use email/password if needed)
  if (Firebase.signUp(&config, &auth, "", "")) {
    Serial.println("✓ Firebase Authentication Success");
    signupOK = true;
  } else {
    Serial.printf("✗ Firebase Auth Failed: %s\n", config.signer.signupError.message.c_str());
  }

  // Assign the callback function for token generation
  config.token_status_callback = tokenStatusCallback;

  // Initialize Firebase
  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);

  Serial.println("\n✓ ESP32 Ready to send data!");
  Serial.println("=================================\n");
}

void loop() {
  // Check if it's time to send data
  if (Firebase.ready() && signupOK && (millis() - sendDataPrevMillis > sendDataInterval || sendDataPrevMillis == 0)) {
    sendDataPrevMillis = millis();

    // Read sensor data (simulated for now)
    readSensorData();

    // Send data to Firebase
    sendToFirebase();
  }
}

void connectToWiFi() {
  Serial.println("\n📡 WiFi Configuration:");
  Serial.print("   SSID: ");
  Serial.println(WIFI_SSID);
  Serial.print("   Attempting connection");
  
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  delay(100);
  
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 30) {
    delay(500);
    Serial.print(".");
    attempts++;
    
    // Print status every 5 attempts
    if (attempts % 5 == 0) {
      Serial.print(" [");
      Serial.print(attempts);
      Serial.print("/30] ");
    }
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n✓ WiFi Connected Successfully!");
    Serial.print("   IP Address: ");
    Serial.println(WiFi.localIP());
    Serial.print("   Signal Strength: ");
    Serial.print(WiFi.RSSI());
    Serial.println(" dBm");
  } else {
    Serial.println("\n✗ WiFi Connection Failed!");
    Serial.println("   Troubleshooting:");
    Serial.println("   1. Check WiFi SSID and password");
    Serial.println("   2. Ensure 2.4GHz WiFi (not 5GHz)");
    Serial.println("   3. Move closer to router");
    Serial.println("   4. Check router settings");
    Serial.println("\n   Restarting in 5 seconds...");
    delay(5000);
    ESP.restart();
  }
}

void readSensorData() {
  // Simulate sensor readings (replace with actual sensor code)
  // For real implementation, use MAX30102 library for heart rate & SpO2
  // and DHT22 or DS18B20 for temperature
  
  heartRate = random(60, 100);           // BPM (60-100)
  spo2 = random(95, 100);                // % (95-100)
  temperature = random(355, 380) / 10.0; // °C (35.5-38.0)

  Serial.println("📊 Sensor Readings:");
  Serial.printf("   Heart Rate: %.0f BPM\n", heartRate);
  Serial.printf("   SpO2: %.0f %%\n", spo2);
  Serial.printf("   Temperature: %.1f °C\n", temperature);
}

void sendToFirebase() {
  String timestamp = String(millis());
  String path = "/readings/" + timestamp;

  // Create JSON object
  FirebaseJson json;
  json.set("heartRate", heartRate);
  json.set("spo2", spo2);
  json.set("temperature", temperature);
  json.set("timestamp", timestamp);
  json.set("deviceId", "ESP32_001");

  // Send to Firebase
  Serial.print("📤 Sending data to Firebase... ");
  
  if (Firebase.RTDB.setJSON(&fbdo, path.c_str(), &json)) {
    Serial.println("✓ SUCCESS");
    Serial.printf("   Path: %s\n", path.c_str());
  } else {
    Serial.println("✗ FAILED");
    Serial.printf("   Reason: %s\n", fbdo.errorReason().c_str());
  }
  
  Serial.println("---------------------------------");
}

// Optional: Add real sensor reading functions below

/*
// Example: MAX30102 Heart Rate & SpO2 Sensor
#include <MAX30105.h>
#include <heartRate.h>

MAX30105 particleSensor;

void setupMAX30102() {
  if (!particleSensor.begin(Wire, I2C_SPEED_FAST)) {
    Serial.println("MAX30102 not found!");
    while (1);
  }
  
  particleSensor.setup();
  particleSensor.setPulseAmplitudeRed(0x0A);
  particleSensor.setPulseAmplitudeGreen(0);
}

void readMAX30102() {
  long irValue = particleSensor.getIR();
  
  if (irValue > 50000) {
    // Calculate heart rate and SpO2
    // Implementation depends on your specific library
    heartRate = calculateHeartRate();
    spo2 = calculateSpO2();
  }
}
*/

/*
// Example: DHT22 Temperature Sensor
#include <DHT.h>

#define DHTPIN 4
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

void setupDHT22() {
  dht.begin();
}

void readDHT22() {
  temperature = dht.readTemperature();
  
  if (isnan(temperature)) {
    Serial.println("Failed to read from DHT sensor!");
    temperature = 0;
  }
}
*/
