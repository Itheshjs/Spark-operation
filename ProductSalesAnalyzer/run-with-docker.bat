@echo off
echo Building and running Spark Product Sales Analyzer with Docker...
echo.

echo Step 1: Building Docker image...
docker build -t spark-sales-analyzer ./backend
if %errorlevel% neq 0 (
    echo Error building Docker image!
    pause
    exit /b %errorlevel%
)

echo.
echo Step 2: Running Docker container...
echo The application will be available at http://localhost:4567/salesSummary
echo.
echo To stop the container, press Ctrl+C
echo.
docker run -p 4567:4567 spark-sales-analyzer

echo.
echo Done!
pause