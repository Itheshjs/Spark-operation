#!/usr/bin/env python3
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import pandas as pd
import json
import os
import tempfile

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Directory where uploaded files are stored temporarily
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/health')
def health_check():
    return jsonify({"status": "ok"})

@app.route('/upload', methods=['POST'])
def upload_file():
    # Check if the post request has the file part
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    
    # If the user does not select a file, the browser submits an empty file
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    if file and file.filename.endswith('.csv'):
        # Save file to temporary location
        filename = file.filename
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        try:
            # Process the CSV file
            df = pd.read_csv(filepath)
            
            # Calculate revenue
            df['Revenue'] = df['Quantity'] * df['Price']
            
            # Group by product and calculate totals
            summary = df.groupby('Product').agg({
                'Quantity': 'sum',
                'Revenue': 'sum'
            }).reset_index()
            
            # Rename columns
            summary.rename(columns={'Quantity': 'TotalQuantity', 'Revenue': 'TotalRevenue'}, inplace=True)
            
            # Convert to list of dictionaries
            result = summary.to_dict('records')
            
            # Clean up the temporary file
            os.remove(filepath)
            
            return jsonify(result)
        except Exception as e:
            # Clean up the temporary file
            if os.path.exists(filepath):
                os.remove(filepath)
            return jsonify({"error": f"Error processing file: {str(e)}"}), 500
    else:
        return jsonify({"error": "Invalid file format. Please upload a CSV file."}), 400

@app.route('/yearlySalesSummary')
def get_yearly_sales_summary():
    # This endpoint provides yearly sales data
    try:
        # Try to read the large sample data file first, fallback to small sample
        try:
            df = pd.read_csv('large-sample-data.csv')
        except FileNotFoundError:
            df = pd.read_csv('sample-yearly-data.csv')
        
        # Calculate revenue
        df['Revenue'] = df['Quantity'] * df['Price']
        
        # Group by year and calculate totals
        yearly_summary = df.groupby('Year').agg({
            'Quantity': 'sum',
            'Revenue': 'sum'
        }).reset_index()
        
        # Rename columns
        yearly_summary.rename(columns={'Quantity': 'TotalQuantity', 'Revenue': 'TotalRevenue'}, inplace=True)
        
        # Convert to list of dictionaries
        result = yearly_summary.to_dict('records')
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": f"Error processing file: {str(e)}"}), 500

@app.route('/yearlyProductSalesSummary')
def get_yearly_product_sales_summary():
    # This endpoint provides yearly sales data by product
    try:
        # Try to read the large sample data file first, fallback to small sample
        try:
            df = pd.read_csv('large-sample-data.csv')
        except FileNotFoundError:
            df = pd.read_csv('sample-yearly-data.csv')
        
        # Calculate revenue
        df['Revenue'] = df['Quantity'] * df['Price']
        
        # Group by year and product and calculate totals
        yearly_product_summary = df.groupby(['Year', 'Product']).agg({
            'Quantity': 'sum',
            'Revenue': 'sum'
        }).reset_index()
        
        # Rename columns
        yearly_product_summary.rename(columns={'Quantity': 'TotalQuantity', 'Revenue': 'TotalRevenue'}, inplace=True)
        
        # Convert to list of dictionaries
        result = yearly_product_summary.to_dict('records')
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": f"Error processing file: {str(e)}"}), 500

@app.route('/salesSummary')
def get_sales_summary():
    # This endpoint mimics the Spark backend
    # In a real implementation, this would call the Spark service
    try:
        # Read the default sales.csv file
        df = pd.read_csv('sales.csv')
        
        # Calculate revenue
        df['Revenue'] = df['Quantity'] * df['Price']
        
        # Group by product and calculate totals
        summary = df.groupby('Product').agg({
            'Quantity': 'sum',
            'Revenue': 'sum'
        }).reset_index()
        
        # Rename columns
        summary.rename(columns={'Quantity': 'TotalQuantity', 'Revenue': 'TotalRevenue'}, inplace=True)
        
        # Convert to list of dictionaries
        result = summary.to_dict('records')
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": f"Error processing file: {str(e)}"}), 500

if __name__ == '__main__':
    print("File Upload Handler started at http://localhost:5000")
    print("Endpoints available:")
    print("  - POST /upload     - Upload and analyze CSV file")
    print("  - GET  /salesSummary - Get sales summary from default file")
    print("  - GET  /yearlySalesSummary - Get yearly sales summary")
    print("  - GET  /yearlyProductSalesSummary - Get yearly sales summary by product")
    print("  - GET  /health      - Health check")
    app.run(host='0.0.0.0', port=5000, debug=True)