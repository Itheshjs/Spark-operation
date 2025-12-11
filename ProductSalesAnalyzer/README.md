# Spark Product Sales Summary Dashboard

## Project Overview
This is a simple Apache Spark (Scala) application that reads a CSV file of product sales, calculates total quantity and total revenue for each product, and exposes the summarized output as a REST API endpoint.

## Prerequisites
- Docker (recommended)
- Java 8 or higher (for manual installation)
- Apache Spark 3.3.0 or higher (for manual installation)
- SBT (Scala Build Tool) or Maven (for manual installation)

## Project Structure
```
ProductSalesAnalyzer/
├── backend/
│   ├── src/main/scala/Main.scala
│   ├── build.sbt
│   ├── sales.csv
│   ├── big-sales.csv (generated)
│   ├── generate-big-data.py
│   └── generate-big-data.bat
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── server.py
│   ├── start-frontend.bat
│   └── start-frontend.sh
├── Dockerfile
├── docker-compose.yml
├── run-with-docker.bat
└── run-with-docker.sh
```

## Backend Setup

### Option 1: Python Backend with File Upload Support (Recommended)
1. Make sure Python 3 is installed
2. Double-click `run-python-backend.bat` (Windows) or run `python file-upload-handler.py` (Mac/Linux)
3. The backend will start on port 5000

### Option 2: Using Docker (Original Spark Implementation)
1. Make sure Docker is installed and running
2. Double-click `run-with-docker.bat` (Windows) or run `./run-with-docker.sh` (Mac/Linux)
3. Alternatively, run these commands in terminal/command prompt:
   ```
   docker build -t spark-sales-analyzer ./backend
   docker run -p 4567:4567 spark-sales-analyzer
   ```

### Option 3: Using SBT (Original Spark Implementation)
1. Navigate to the `backend` directory
2. Run `sbt compile` to compile the project
3. Run `sbt run` to start the application

### Option 4: Manual Compilation (if SBT doesn't work)
1. Make sure you have Scala and Spark installed
2. Compile the Scala file:
   ```
   scalac -cp "$(SPARK_HOME)/jars/*" src/main/scala/Main.scala
   ```
3. Run the application:
   ```
   java -cp ".:$(SPARK_HOME)/jars/*" Main
   ```

## Frontend Setup

### Option 1: Using Python Server (Recommended)
1. Navigate to the `frontend` directory
2. Run: `python server.py` (requires Python 3)
3. Open browser to `http://localhost:8000`
4. You can now either:
   - Click "Load Summary" to load existing data
   - Upload a CSV file using the file upload section

### Option 2: Direct File Opening
1. Open `frontend/index.html` in a web browser
2. You can now either:
   - Click "Load Summary" to load existing data
   - Upload a CSV file using the file upload section

### File Upload Feature
The frontend now includes a file upload feature that allows you to:
1. Select a CSV file from your computer
2. Upload and analyze the data
3. View the results in the table

Note: The current implementation simulates the upload process. In a production environment, this would connect to a backend API endpoint for file processing.

## API Endpoints

### Python Backend (Port 5000 - Recommended)
Once the Python backend is running, the following endpoints will be available:

1. **GET /salesSummary** - Get sales summary from default file
   ```
   http://localhost:5000/salesSummary
   ```

2. **POST /upload** - Upload and analyze a CSV file
   ```
   http://localhost:5000/upload
   ```

3. **GET /yearlySalesSummary** - Get yearly sales summary
   ```
   http://localhost:5000/yearlySalesSummary
   ```

4. **GET /yearlyProductSalesSummary** - Get yearly sales summary by product
   ```
   http://localhost:5000/yearlyProductSalesSummary
   ```

### Spark Backend (Port 4567)
If using the original Spark implementation:
```
http://localhost:4567/salesSummary
```

## Sample Data
The application uses the following sample data in `sales.csv`:
```
Product,Quantity,Price
Mouse,10,300
Keyboard,5,700
Mouse,3,300
Monitor,2,7000
Keyboard,7,700
```

## Working with Big Data

### Generating Large Datasets
1. Navigate to the `backend` directory
2. Run `generate-big-data.bat` (Windows) or `python generate-big-data.py` (Mac/Linux)
3. This creates `big-sales.csv` with 100,000 records

### Using Big Data Files
1. Replace `sales.csv` with `big-sales.csv` in Main.scala
2. Or modify the file path in Main.scala to read `big-sales.csv`
3. Rebuild and run the application

### Performance Optimizations
The application includes several optimizations for big data:
- Adaptive query execution
- Partition coalescing
- Kryo serialization
- Data caching
- Memory-efficient JSON conversion

## Expected Output
The API will return JSON data in the following format:
```json
[
  {"Product":"Monitor","TotalQuantity":2,"TotalRevenue":14000},
  {"Product":"Keyboard","TotalQuantity":12,"TotalRevenue":8400},
  {"Product":"Mouse","TotalQuantity":13,"TotalRevenue":3900}
]
```

## Troubleshooting
If you encounter compilation issues:
1. Ensure you're using compatible versions of Java, Scala, and Spark
2. Check that all dependencies are correctly installed
3. Try using Docker to run the application in a controlled environment