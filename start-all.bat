@echo off
echo 🚀 AI Content Predictor - Complete System
echo Starting both Backend and Frontend...
echo.

echo Opening Backend in new window...
start cmd /k "cd backend && python app.py"

timeout /t 3

echo Opening Frontend in new window...
start cmd /k "cd frontend && npm install axios && npm install && npm start"

echo.
echo ✅ Both servers starting!
echo 🌐 Frontend will be available at: http://localhost:3000
echo 🔧 Backend API available at: http://localhost:5000
echo.
echo Press any key to exit this launcher...
pause
