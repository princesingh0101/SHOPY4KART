@echo off
color 0E
title URL Checker - Shopy4Kart
cls

echo.
echo ████████████████████████████████████████
echo █         🔍 URL CHECKER 🔍           █
echo █                                    █
echo █    Check kar rahe hain URLs...     █
echo ████████████████████████████████████████
echo.

echo [🔍] Checking Backend (Port 5000)...
timeout /t 2 /nobreak >nul

curl -s http://localhost:5000 >nul 2>&1
if %errorlevel% equ 0 (
    echo [✅] Backend is running on http://localhost:5000
    echo [📡] Response: API is active
) else (
    echo [❌] Backend not running on port 5000
    echo [💡] Start backend with: cd backend ^&^& python app.py
)

echo.
echo [🔍] Checking Frontend (Port 3000)...
timeout /t 2 /nobreak >nul

curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo [✅] Frontend is running on http://localhost:3000
    echo [🌐] Website: Main Shopy4Kart app
) else (
    echo [❌] Frontend not running on port 3000
    echo [💡] Start frontend with: cd frontend ^&^& npm run dev
)

echo.
echo [🔍] Checking Port 3001 (Alternative)...
curl -s http://localhost:3001 >nul 2>&1
if %errorlevel% equ 0 (
    echo [✅] Frontend might be on http://localhost:3001
) else (
    echo [ℹ️] Port 3001 not in use
)

echo.
echo ╔════════════════════════════════════════╗
echo ║            🎯 CORRECT URLS 🎯          ║
echo ╚════════════════════════════════════════╝
echo.
echo [🌐] MAIN WEBSITE (Open this): http://localhost:3000
echo [📡] API ENDPOINT (Don't open): http://localhost:5000
echo [📊] ADMIN PANEL: http://localhost:3000/admin
echo [👤] USER DASHBOARD: http://localhost:3000/dashboard
echo.

echo [💡] TIPS:
echo   • Always open localhost:3000 (NOT 5000)
echo   • Port 5000 shows only API message
echo   • If black screen, wait 30 seconds
echo   • Refresh page if needed (F5)
echo.

echo [🚀] Opening correct URL...
start "" "http://localhost:3000"

echo.
pause