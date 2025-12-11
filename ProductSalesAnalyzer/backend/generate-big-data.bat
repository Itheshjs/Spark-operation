@echo off
echo Generating large sales dataset...
echo This will create a big-sales.csv file with 100,000 records.
echo.

python generate-big-data.py

echo.
echo Dataset generation complete!
echo You can now use big-sales.csv with your Spark application.
pause