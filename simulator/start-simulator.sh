#!/bin/bash

echo "========================================"
echo "ESP32 Health Monitor Simulator"
echo "========================================"
echo

cd "$(dirname "$0")"

echo "Installing dependencies..."
npm install
echo

echo "Starting ESP32 Simulator..."
echo "Device will appear as CONNECTED in dashboard"
echo "Data will be stored in Firebase and CSV files"
echo
echo "Press Ctrl+C to stop the simulator"
echo

node esp32-simulator.js
