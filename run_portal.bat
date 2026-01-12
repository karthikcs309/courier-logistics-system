@echo off
setlocal

REM Change to the directory where this script lives
cd /d "%~dp0"

REM Start Python HTTP server on port 5500 in a new window (if not already running)
start "CourierX Server" cmd /c "python -m http.server 5500"

REM Give the server a brief moment to start
ping 127.0.0.1 -n 3 >nul

REM Open the portal (login page) in the default browser
start "CourierX Portal" http://localhost:5500/login.html

endlocal
