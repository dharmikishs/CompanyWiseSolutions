Write-Host "🚀 Installing Sathyabama Placement Preparation Platform..." -ForegroundColor Green
Write-Host ""

Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
try {
    npm install --legacy-peer-deps
    Write-Host "✅ Frontend dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
try {
    Set-Location server
    npm install --legacy-peer-deps
    Set-Location ..
    Write-Host "✅ Backend dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install backend dependencies" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "🎉 Installation completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Start the backend server: cd server && npm run dev"
Write-Host "2. Start the frontend: npm start"
Write-Host "3. Open http://localhost:3000 in your browser"
Write-Host ""
Write-Host "🔗 Backend API will be available at http://localhost:5000" -ForegroundColor Cyan
Write-Host ""
Read-Host "Press Enter to continue" 