@echo off
title Smart Gateway IoT - Complete Setup
color 0A

echo ========================================
echo Smart Gateway IoT - Complete Setup
echo ========================================
echo.
echo This script will start:
echo 1. ESP32 Simulator (generates dummy data)
echo 2. Frontend Dashboard (React app)
echo 3. Backend API (if available)
echo.
echo Press any key to continue or Ctrl+C to cancel...
pause >nul

echo.
echo [1/3] Starting ESP32 Simulator...
echo ----------------------------------------
cd simulator
start "ESP32 Simulator" cmd /k "npm install && node esp32-simulator.js"
cd ..

echo.
echo [2/3] Installing Frontend Dependencies...
echo ----------------------------------------
cd frontend
call npm install

echo.
echo [3/3] Starting Frontend Dashboard...
echo ----------------------------------------
start "Frontend Dashboard" cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Services started:
echo - ESP32 Simulator: Generating health data
echo - Frontend Dashboard: http://localhost:5173
echo.
echo The ESP32 will show as CONNECTED in the dashboard
echo Data is automatically stored in Firebase
echo CSV files are saved to simulator/csv-exports/
echo.
echo Press any key to open the dashboard...
pause >nul

start http://localhost:5173

echo.
echo To stop all services:
echo 1. Close the simulator window
echo 2. Close the frontend window
echo 3. Or run: npm run stop in the simulator folder
echo.
pause
