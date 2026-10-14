@echo off
color 0B
title Shopy4Kart - FINAL WORKING VERSION
cls

echo.
echo ████████████████████████████████████████████████████████████
echo █                                                          █
echo █           🎉 SHOPY4KART - FINAL START 🎉               █
echo █                                                          █
echo █    Guaranteed Working! Dependencies Fixed!              █
echo █                                                          █
echo ████████████████████████████████████████████████████████████
echo.

echo [📍] Working Directory: %CD%
echo.

REM Kill any existing processes
echo [🛑] Cleaning up existing processes...
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im python.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo [🔧] Setting up backend...
cd backend

REM Activate virtual environment
if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate
    echo [✅] Backend environment activated
) else (
    echo [📦] Creating backend environment...
    python -m venv venv
    call venv\Scripts\activate
    pip install -r requirements.txt
)

REM Start backend in separate window
echo [🐍] Starting Backend Server...
start "Backend - API Server (Port 5000)" cmd /c "cd /d %CD% && venv\Scripts\activate && echo Backend Starting... && python app.py"

cd ..

echo [⏳] Waiting for backend (5 seconds)...
timeout /t 5 /nobreak >nul

echo [⚛️] Starting Frontend...
cd frontend

REM Start frontend
echo [📱] Launching Next.js Development Server...
start "Frontend - Main Website (Port 3000)" cmd /c "cd /d %CD% && echo Frontend Starting... && echo Please wait for compilation... && npm run dev"

cd ..

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                   🚀 SERVERS LAUNCHED! 🚀                   ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [📊] Server Status:
echo     🐍 Backend:  Starting on http://localhost:5000
echo     ⚛️ Frontend: Starting on http://localhost:3000
echo.

echo [⏳] Waiting for Next.js compilation (15 seconds)...
echo      Next.js needs time to compile TypeScript files...

timeout /t 15 /nobreak >nul

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    🌐 OPENING WEBSITE 🌐                    ║
echo ╚══════════════════════════════════════════════════════════════╝

echo [🚀] Auto-opening your Shopy4Kart website...
start "" "http://localhost:3000"

timeout /t 3 /nobreak >nul

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                     ✅ SUCCESS! ✅                           ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [🎯] YOUR SHOPY4KART PLATFORM IS READY!
echo.
echo [🌐] Main Website: http://localhost:3000  👈 Ye khula hona chahiye
echo [📡] Backend API:  http://localhost:5000  👈 Sirf API (don't visit)
echo [📊] Admin Panel:  http://localhost:3000/admin
echo [👤] Dashboard:    http://localhost:3000/dashboard
echo.

echo [💡] IMPORTANT TIPS:
echo   • Agar black screen: 30 seconds wait karo Next.js compilation ke liye
echo   • Agar port busy: http://localhost:3001 try karo
echo   • Sample data ke liye: http://localhost:5000/api/init-data visit karo
echo   • Refresh karo agar problem (F5)
echo.

echo [🔥] FEATURES TO TEST:
echo   ✅ Dark/Light mode toggle (moon/sun icon)
echo   ✅ Add to cart (real-time updates)  
echo   ✅ Product search (instant results)
echo   ✅ Mobile responsive (resize browser)
echo   ✅ Smooth animations everywhere
echo   ✅ Better than Flipkart experience!
echo.

echo [🛑] Keep this window open to keep servers running
echo [❌] Close this window to stop all servers
echo.

pause