#!/bin/bash

echo "Starting Shopy4Kart E-commerce Platform..."
echo ""

echo "[1/4] Installing backend dependencies..."
cd backend
python -m pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "Failed to install backend dependencies"
    exit 1
fi

echo ""
echo "[2/4] Installing frontend dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install frontend dependencies"
    exit 1
fi

echo ""
echo "[3/4] Starting backend server..."
cd ../backend
python app.py &
BACKEND_PID=$!

echo ""
echo "[4/4] Starting frontend development server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "   Shopy4Kart is now running!"
echo "========================================"
echo ""
echo "Backend API: http://localhost:5000"
echo "Frontend App: http://localhost:3000"
echo ""
echo "Initialize sample data by visiting:"
echo "http://localhost:5000/api/init-data"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for interrupt signal
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait