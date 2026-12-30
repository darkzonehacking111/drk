@echo off
title UDBHAV 2027 LOCAL SERVER (KEEP THIS WINDOW OPEN)
color 0A
cls
echo =======================================================================
echo   UDBHAV 2027 - LOCAL DEVELOPMENT AND ARENA WEB SERVER
echo =======================================================================
echo   * KEEP THIS CONSOLE WINDOW OPEN WHILE BROWSING THE WEBSITE *
echo   Closing this window will stop the local server.
echo.
echo   Localhost: http://localhost:5000/index.html
echo   Direct IP: http://127.0.0.1:5000/index.html
echo =======================================================================
echo.

cd /d "%~dp0"

echo [OK] Launching native Windows Web Server Engine on port 5000...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"

echo.
echo =======================================================================
echo   Server stopped. Press any key to close this window.
echo =======================================================================
pause >nul
