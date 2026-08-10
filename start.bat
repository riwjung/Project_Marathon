@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   CMU Marathon 2026 - Next.js Dev Server
echo ============================================
echo.
if not exist node_modules (
  echo [1/2] Installing dependencies... please wait
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install FAILED. Check your internet / proxy settings.
    pause
    exit /b 1
  )
) else (
  echo [1/2] node_modules found - skipping npm install
)
echo.
echo [2/2] Starting dev server at http://localhost:3000
echo Press Ctrl+C to stop.
echo.
start "" http://localhost:3000
call npm run dev
pause
