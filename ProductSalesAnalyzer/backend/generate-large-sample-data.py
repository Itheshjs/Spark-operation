import pandas as pd
import random
from datetime import datetime, timedelta

# Define products
products = [
    "Laptop", "Mouse", "Keyboard", "Monitor", "Speaker", 
    "Camera", "Printer", "Headphones", "Tablet", "Smartwatch",
    "Phone", "Charger", "USB Cable", "Webcam", "Microphone"
]

# Generate sample data
data = []
start_year = 2020
end_year = 2024

for year in range(start_year, end_year + 1):
    for i in range(50):  # 50 transactions per year
        product = random.choice(products)
        quantity = random.randint(1, 20)
        price = random.randint(100, 50000)
        data.append({
            "Product": product,
            "Quantity": quantity,
            "Price": price,
            "Year": year
        })

# Create DataFrame
df = pd.DataFrame(data)

# Save to CSV
df.to_csv("large-sample-data.csv", index=False)
print(f"Generated {len(df)} rows of sample data")
print("Saved to large-sample-data.csv")