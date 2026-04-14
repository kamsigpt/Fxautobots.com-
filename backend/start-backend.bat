@echo off
cd /d "%~dp0"

echo Checking for processes on port 5001...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5001') do (
    echo Killing process %%a on port 5001
    taskkill /f /pid %%a 2>nul
)

echo Starting FxAutoBots Backend...
call npm run dev
pause
 