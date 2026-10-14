@echo off
color 0C
title EMERGENCY START - Shopy4Kart

echo ⚡⚡⚡ EMERGENCY QUICK START ⚡⚡⚡
echo.
echo [1] Installing Next.js...
cd frontend
npm install next react react-dom --save
npm install

echo [2] Starting Backend...
cd ..\backend
start cmd /k "venv\Scripts\activate && python app.py"

echo [3] Starting Frontend...
cd ..\frontend  
start cmd /k "npm run dev"

echo [4] Opening website...
timeout /t 15
start http://localhost:3000

echo.
echo ✅ Done! Check http://localhost:3000
pause