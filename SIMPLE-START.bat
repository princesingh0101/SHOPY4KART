@echo off
title Shopy4Kart - Simple Start
color 0B
cls

echo ████████████████████████████████████
echo █    🛒 SHOPY4KART START 🛒       █  
echo ████████████████████████████████████
echo.

echo [🚀] Quick Launch...

REM Clean and start
if exist "frontend\.next" rmdir /s /q "frontend\.next" >nul 2>&1
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im python.exe >nul 2>&1

echo [🐍] Backend starting...
cd backend
start /min cmd /c "venv\Scripts\activate && python app.py"
cd ..

timeout /t 3 >nul

echo [⚛️] Frontend starting...  
cd frontend
start /min cmd /c "npm run dev"
cd ..

echo [⏳] Please wait 15 seconds...
timeout /t 15 >nul

echo [🌐] Opening website...
start http://localhost:3000

echo.
echo ✅ Done! 
echo 🌐 Website: http://localhost:3000
echo 📡 API: http://localhost:5000  
echo.
pause