@echo off
echo Starting Shopy4Kart E-commerce Platform...
echo.

echo [1/4] Installing backend dependencies...
cd backend
python -m pip install -r requirements.txt
if %ERRORLEVEL% NEQ 0 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo [2/4] Installing frontend dependencies...
cd ../frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo [3/4] Starting backend server...
cd ../backend
start "Shopy4Kart Backend" python app.py

echo.
echo [4/4] Starting frontend development server...
cd ../frontend
start "Shopy4Kart Frontend" npm run dev

echo.
echo ========================================
echo   Shopy4Kart is now running!
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo Frontend App: http://localhost:3000
echo.
echo Initialize sample data by visiting:
echo http://localhost:5000/api/init-data
echo.
echo Press any key to close this window...
pause > nul