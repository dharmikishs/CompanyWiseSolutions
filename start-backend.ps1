Write-Host "🚀 Starting Backend Server..." -ForegroundColor Green
Write-Host ""

Set-Location server

Write-Host "📦 Installing dependencies (if needed)..." -ForegroundColor Yellow
npm install --legacy-peer-deps

Write-Host ""
Write-Host "🔧 Starting server..." -ForegroundColor Cyan
npm run dev

Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown") 