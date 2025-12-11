#!/bin/bash

echo "Starting Frontend Server..."
echo "Make sure you have Python 3 installed."
echo ""

cd "$(dirname "$0")"
python3 server.py

if [ $? -ne 0 ]; then
    echo "Error: Python not found or script failed to run"
    echo "Please make sure Python 3 is installed and accessible from the command line"
    read -p "Press any key to continue..."
fi