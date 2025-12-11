#!/usr/bin/env python3
import csv
import random

# Generate a large sales dataset
products = ['Mouse', 'Keyboard', 'Monitor', 'Laptop', 'Phone', 'Tablet', 'Headphones', 'Speaker', 'Camera', 'Printer']
brands = ['TechCorp', 'ElectroMax', 'DigitalPlus', 'SmartGear', 'InnovateX']

print("Generating large sales dataset...")

with open('big-sales.csv', 'w', newline='') as csvfile:
    writer = csv.writer(csvfile)
    writer.writerow(['Product', 'Quantity', 'Price'])
    
    # Generate 100,000 records
    for i in range(100000):
        product = random.choice(products) + ' ' + random.choice(brands)
        quantity = random.randint(1, 50)
        price = random.randint(100, 5000)
        writer.writerow([product, quantity, price])
        
        # Progress indicator
        if (i + 1) % 10000 == 0:
            print(f"Generated {i + 1} records...")

print("Dataset generation complete! Created big-sales.csv with 100,000 records.")