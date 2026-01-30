@echo off
echo Starting AutoDraft IPO...
echo.
echo Starting Go Backend (port 8080)...
cd /d "E:\New folder\DRHP Assistant\backend"
start "AutoDraft Backend" cmd /k "set PATH=C:\Program Files\Go\bin;%PATH% && go run ./cmd/server"

echo Waiting for backend to start...
timeout /t 3 /nobreak >nul

echo.
echo Starting Next.js Frontend (port 3000)...
cd /d "E:\New folder\DRHP Assistant\frontend"
start "AutoDraft Frontend" cmd /k "set PATH=C:\Program Files\nodejs;%PATH% && npm run dev"

echo.
echo ========================================
echo AutoDraft IPO is starting!
echo ========================================
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Close the terminal windows to stop the servers.
pause
