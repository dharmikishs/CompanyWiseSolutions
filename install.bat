@echo off
echo 🚀 Installing Sathyabama Placement Preparation Platform...
echo.

echo 📦 Installing frontend dependencies...
npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed successfully

echo.
echo 📦 Installing backend dependencies...
cd server
npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed successfully
cd ..

echo.
echo 🎉 Installation completed successfully!
echo.
echo 📋 Next steps:
echo 1. Start the backend server: cd server ^&^& npm run dev
echo 2. Start the frontend: npm start
echo 3. Open http://localhost:3000 in your browser
echo.
echo 🔗 Backend API will be available at http://localhost:5000
echo.
pause 