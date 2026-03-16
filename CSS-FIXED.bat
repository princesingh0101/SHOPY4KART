@echo off
color 0A
title CSS Error Fixed - Shopy4Kart
cls

echo.
echo ████████████████████████████████████████████████████████████
echo █                                                          █
echo █              🔧 CSS ERROR FIXED! 🔧                    █
echo █                                                          █
echo █     @import rules ko properly order kar diya gaya       █
echo █                                                          █
echo ████████████████████████████████████████████████████████████
echo.

echo [✅] CSS Import order fixed:
echo     1. @import statements moved to top
echo     2. @tailwind directives after imports
echo     3. Custom CSS rules at bottom
echo.

echo [🧹] Clearing Next.js cache...
if exist "frontend\.next" (
    rmdir /s /q "frontend\.next"
    echo [✅] Cache cleared
)

echo.
echo [🚀] Starting fixed version...

REM Start backend
echo [🐍] Starting Backend...
cd backend
start "Backend Fixed" cmd /k "if exist venv\Scripts\activate.bat (venv\Scripts\activate) && python app.py"
cd ..

timeout /t 3 /nobreak >nul

REM Start frontend
echo [⚛️] Starting Frontend with CSS fix...
cd frontend
start "Frontend Fixed" cmd /k "npm run dev"
cd ..

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    ✅ CSS FIXED! ✅                          ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [🌐] Website will be available at:
echo     http://localhost:3000
echo.

echo [⏳] Waiting for Next.js to compile...
timeout /t 15 /nobreak >nul

echo [🚀] Opening website...
start "" "http://localhost:3000"

echo.
echo [💡] CSS error resolved! Your website should load properly now.
echo [🛑] Keep this window open to maintain servers.
echo.
pause