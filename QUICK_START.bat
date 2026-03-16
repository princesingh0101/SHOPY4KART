@echo off
title Shopy4Kart - Quick Start
color 0B

echo.
echo ╔══════════════════════════════════════════════════╗
echo ║            🚀 SHOPY4KART QUICK START 🚀         ║
echo ║                                                  ║
echo ║  [1] Complete Setup + Launch                     ║
echo ║  [2] Just Launch (if already setup)             ║
echo ║  [3] Reset Everything                           ║
echo ║  [4] View Documentation                         ║
echo ║  [5] Exit                                       ║
echo ║                                                  ║
echo ╚══════════════════════════════════════════════════╝
echo.

set /p choice="Select option (1-5): "

if %choice%==1 goto setup
if %choice%==2 goto launch
if %choice%==3 goto reset
if %choice%==4 goto docs
if %choice%==5 goto exit

:setup
echo.
echo [📦] Complete Setup Starting...
call start-shopy4kart.bat
goto end

:launch
echo.
echo [🚀] Quick Launch...
npm run dev
goto end

:reset
echo.
echo [🗑️] Resetting everything...
if exist node_modules rmdir /s /q node_modules
if exist backend\venv rmdir /s /q backend\venv
if exist frontend\node_modules rmdir /s /q frontend\node_modules
if exist frontend\.next rmdir /s /q frontend\.next
echo [✅] Reset complete! Run option 1 for fresh setup.
pause
goto end

:docs
echo.
echo [📚] Opening documentation...
start DOCUMENTATION.md
start USER_GUIDE.md
start SETUP_GUIDE.md
goto end

:exit
echo.
echo [👋] Thanks for using Shopy4Kart!
goto end

:end
pause