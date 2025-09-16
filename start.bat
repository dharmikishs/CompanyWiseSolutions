@echo off
echo 🚀 Starting Sathyabama Placement Preparation Platform...
echo.

echo 📦 Starting backend server...
start "Backend Server" cmd /k "cd server && npm run dev"

echo ⏳ Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo 🌐 Starting frontend server...
start "Frontend Server" cmd /k "npm start"

echo.
echo ✅ Both servers are starting...
echo.
echo 🔗 Frontend will be available at: http://localhost:3000
echo 🔗 Backend API will be available at: http://localhost:5000
echo.
echo 💡 Keep both terminal windows open to run the application
echo.
pause 