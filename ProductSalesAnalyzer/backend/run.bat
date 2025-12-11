@echo off
echo Starting Spark Product Sales Analyzer...
echo Make sure you have Scala and Spark installed and configured properly.
echo.
echo If you have SBT installed, you can run:
echo   sbt run
echo.
echo If you want to compile and run manually, make sure SPARK_HOME is set and run:
echo   scalac -cp "%SPARK_HOME%\jars\*" src\main\scala\Main.scala
echo   java -cp ".;%SPARK_HOME%\jars\*" Main
echo.
pause