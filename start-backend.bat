@echo off
echo 🚀 Starting Backend Server...
echo.

cd server

echo 📦 Installing dependencies (if needed)...
npm install --legacy-peer-deps

echo.
echo 🔧 Starting server...
npm run dev

pause 