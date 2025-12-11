@echo off
echo Starting Python Backend for File Upload Handling...
echo Make sure you have Python and required packages installed.
echo.

echo Installing required packages...
pip install flask flask-cors pandas

echo.
echo Starting backend server...
echo The backend will be available at http://localhost:5000
echo.

python file-upload-handler.py

echo.
echo Backend server stopped.
pause