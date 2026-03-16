@echo off
color 0A
echo.
echo ████████████████████████████████████████████████
echo █                                              █
echo █         🛒 SHOPY4KART LAUNCHER 🛒           █
echo █     Ultra-Fast E-commerce Platform          █
echo █        Better than Flipkart & Amazon        █
echo █                                              █
echo ████████████████████████████████████████████████
echo.

echo [✨] Starting Shopy4Kart Platform...
echo.

REM Check if this is first run
if not exist "node_modules" (
    echo [📦] First time setup detected...
    echo [⬇️] Installing dependencies...
    npm install concurrently cross-env
    
    echo.
    echo [🐍] Setting up Python backend...
    cd backend
    if not exist "venv" (
        python -m venv venv
    )
    call venv\Scripts\activate
    pip install -r requirements.txt
    cd ..
    
    echo.
    echo [⚛️] Setting up React frontend...
    cd frontend
    npm install
    cd ..
    
    echo.
    echo [✅] Setup complete!
    echo.
)

echo [🚀] Launching servers...
echo.
echo [📡] Backend API: http://localhost:5000 (Don't open this)
echo [🌐] Frontend App: http://localhost:3000 👈 YE WALA OPEN KARNA HAI!
echo.
echo [💡] TIP: Initialize sample data by visiting:
echo     http://localhost:5000/api/init-data
echo.

REM Start both servers concurrently
npm run dev

echo.
echo [🛑] Servers stopped. Press any key to exit...
pause > nul