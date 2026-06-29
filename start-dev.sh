#!/bin/bash

echo "Starting Smart Gateway IoT Development Environment..."
echo

echo "Installing backend dependencies..."
cd backend
npm install
echo

echo "Installing frontend dependencies..."
cd ../frontend
npm install
echo

echo "Starting backend server..."
cd ../backend
npm run dev &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 3

echo "Starting frontend development server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo
echo "✅ Development servers started!"
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:5173"
echo
echo "Press Ctrl+C to stop all servers"

# Function to cleanup on exit
cleanup() {
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait