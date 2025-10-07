#!/bin/bash
echo "🚀 AI Content Predictor - Complete System"
echo "Starting both Backend and Frontend..."
echo

# Start backend in background
echo "Starting Backend..."
cd backend
python app.py &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "Starting Frontend..."
cd frontend
npm start &
FRONTEND_PID=$!

echo
echo "✅ Both servers started!"
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend: http://localhost:5000"
echo
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
trap "echo 'Stopping servers...' && kill $BACKEND_PID $FRONTEND_PID && exit" INT
wait
