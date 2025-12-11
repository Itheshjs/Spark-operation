document.addEventListener('DOMContentLoaded', function() {
    const loadButton = document.getElementById('loadButton');
    const loadYearlyButton = document.getElementById('loadYearlyButton');
    const loadYearlyProductButton = document.getElementById('loadYearlyProductButton');
    const uploadButton = document.getElementById('uploadButton');
    const csvFileInput = document.getElementById('csvFile');
    const tableBody = document.querySelector('#summaryTable tbody');
    
    // Chart instances
    let yearlyChart = null;
    let yearlyProductChart = null;
    
    // Load existing data
    loadButton.addEventListener('click', function() {
        loadDataFromAPI('http://localhost:5000/salesSummary');
    });
    
    // Load yearly data
    loadYearlyButton.addEventListener('click', function() {
        loadDataFromAPI('http://localhost:5000/yearlySalesSummary', 'yearly');
    });
    
    // Load yearly product data
    loadYearlyProductButton.addEventListener('click', function() {
        loadDataFromAPI('http://localhost:5000/yearlyProductSalesSummary', 'yearlyProduct');
    });
    
    // Upload and analyze new data
    uploadButton.addEventListener('click', function() {
        const file = csvFileInput.files[0];
        if (!file) {
            alert('Please select a CSV file to upload');
            return;
        }
        
        if (!file.name.endsWith('.csv')) {
            alert('Please select a CSV file');
            return;
        }
        
        uploadAndAnalyze(file);
    });
    
    // Function to load data from API
    function loadDataFromAPI(url, chartType = null) {
        // Show loading message
        tableBody.innerHTML = '<tr><td colspan="3">Loading data...</td></tr>';
        
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                if (chartType === 'yearly') {
                    populateTable(data);
                    createYearlyChart(data);
                } else if (chartType === 'yearlyProduct') {
                    populateTable(data);
                    createYearlyProductChart(data);
                } else {
                    populateTable(data);
                    // Clear charts when showing regular data
                    if (yearlyChart) yearlyChart.destroy();
                    if (yearlyProductChart) yearlyProductChart.destroy();
                }
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                tableBody.innerHTML = '<tr><td colspan="3">Error loading data. Please make sure the backend is running on port 5000.</td></tr>';
            });
    }
    
    // Function to upload and analyze file
    function uploadAndAnalyze(file) {
        // Show uploading message
        tableBody.innerHTML = '<tr><td colspan="3">Uploading and analyzing file: ' + file.name + '...</td></tr>';
        
        // Create form data
        const formData = new FormData();
        formData.append('file', file);
        
        // Send file to backend
        fetch('http://localhost:5000/upload', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            if (data.error) {
                throw new Error(data.error);
            }
            populateTable(data);
            // Clear charts when showing uploaded data
            if (yearlyChart) yearlyChart.destroy();
            if (yearlyProductChart) yearlyProductChart.destroy();
        })
        .catch(error => {
            console.error('Error uploading file:', error);
            tableBody.innerHTML = '<tr><td colspan="3">Error uploading file: ' + error.message + '</td></tr>';
        });
    }
    
    // Function to populate table with data
    function populateTable(data) {
        // Clear existing table rows
        tableBody.innerHTML = '';
        
        // Check if data is empty
        if (!data || data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="3">No data available</td></tr>';
            return;
        }
        
        // Limit data to first 100 rows to prevent performance issues
        const displayData = data.slice(0, 100);
        
        // Populate table with data
        displayData.forEach(item => {
            const row = document.createElement('tr');
            
            const productCell = document.createElement('td');
            productCell.textContent = item.Product || item.Year || 'N/A';
            row.appendChild(productCell);
            
            const quantityCell = document.createElement('td');
            quantityCell.textContent = item.TotalQuantity || item.Quantity || 0;
            row.appendChild(quantityCell);
            
            const revenueCell = document.createElement('td');
            revenueCell.textContent = item.TotalRevenue || item.Revenue || 0;
            row.appendChild(revenueCell);
            
            tableBody.appendChild(row);
        });
        
        // Show message if data was truncated
        if (data.length > 100) {
            const row = document.createElement('tr');
            const cell = document.createElement('td');
            cell.colSpan = 3;
            cell.textContent = `Showing first 100 of ${data.length} records. Upload a file to see all data.`;
            cell.style.textAlign = 'center';
            cell.style.fontStyle = 'italic';
            row.appendChild(cell);
            tableBody.appendChild(row);
        }
    }
    
    // Function to create yearly chart
    function createYearlyChart(data) {
        const ctx = document.getElementById('yearlyChart').getContext('2d');
        
        // Destroy existing chart if it exists
        if (yearlyChart) {
            yearlyChart.destroy();
        }
        
        // Extract data for chart
        const years = data.map(item => item.Year);
        const quantities = data.map(item => item.TotalQuantity);
        const revenues = data.map(item => item.TotalRevenue);
        
        // Create chart with improved styling
        yearlyChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: years,
                datasets: [{
                    label: 'Total Quantity',
                    data: quantities,
                    backgroundColor: 'rgba(75, 192, 192, 0.7)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 2,
                    borderRadius: 4,
                    borderSkipped: false,
                }, {
                    label: 'Total Revenue ($)',
                    data: revenues,
                    backgroundColor: 'rgba(153, 102, 255, 0.7)',
                    borderColor: 'rgba(153, 102, 255, 1)',
                    borderWidth: 2,
                    borderRadius: 4,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        titleFont: {
                            size: 16
                        },
                        bodyFont: {
                            size: 14
                        },
                        padding: 12
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        },
                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }
    
    // Function to create yearly product chart
    function createYearlyProductChart(data) {
        const ctx = document.getElementById('yearlyProductChart').getContext('2d');
        
        // Destroy existing chart if it exists
        if (yearlyProductChart) {
            yearlyProductChart.destroy();
        }
        
        // Group data by product
        const products = {};
        data.forEach(item => {
            if (!products[item.Product]) {
                products[item.Product] = { years: [], quantities: [], revenues: [] };
            }
            products[item.Product].years.push(item.Year);
            products[item.Product].quantities.push(item.TotalQuantity);
            products[item.Product].revenues.push(item.TotalRevenue);
        });
        
        // Define better color palette
        const colorPalette = [
            'rgba(255, 99, 132, 1)',    // Red
            'rgba(54, 162, 235, 1)',     // Blue
            'rgba(255, 205, 86, 1)',     // Yellow
            'rgba(75, 192, 192, 1)',     // Teal
            'rgba(153, 102, 255, 1)',    // Purple
            'rgba(255, 159, 64, 1)',     // Orange
            'rgba(199, 199, 199, 1)',    // Grey
            'rgba(83, 102, 147, 1)',     // Indigo
            'rgba(255, 99, 249, 1)',     // Pink
            'rgba(99, 255, 132, 1)'      // Green
        ];
        
        // Create datasets for each product
        const datasets = Object.keys(products).map((product, index) => {
            // Generate a color for each product
            const color = colorPalette[index % colorPalette.length];
            
            return {
                label: product,
                data: products[product].revenues,
                backgroundColor: color.replace('1)', '0.2)'),
                borderColor: color,
                borderWidth: 3,
                pointRadius: 5,
                pointHoverRadius: 8,
                tension: 0.3,
                fill: false
            };
        });
        
        // Get all unique years for x-axis
        const allYears = [...new Set(data.map(item => item.Year))].sort();
        
        // Create chart with improved styling
        yearlyProductChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: allYears,
                datasets: datasets
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            font: {
                                size: 14
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        titleFont: {
                            size: 16
                        },
                        bodyFont: {
                            size: 14
                        },
                        padding: 12,
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        },
                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        },
                        ticks: {
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutQuart'
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }
});