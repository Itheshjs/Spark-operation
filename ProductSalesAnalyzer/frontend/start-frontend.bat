@echo off
echo Starting Frontend Server...
echo Make sure you have Python 3 installed.
echo.
cd /d "%~dp0"
python server.py
if %errorlevel% neq 0 (
    echo Error: Python not found or script failed to run
    echo Please make sure Python 3 is installed and accessible from the command line
    pause
)