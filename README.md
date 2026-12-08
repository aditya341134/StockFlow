StockFlow – Inventory Management System

StockFlow is a web-based inventory management application built to simplify product management, monitor stock levels, and track inventory movements. It provides a centralized interface for managing inventory operations and monitoring stock performance.

Features
Inventory Management: View, search, and filter products by SKU, category, supplier, and stock status.
Product Management: Add new products and maintain inventory records.
Dashboard: Monitor key inventory statistics, including total products, inventory value, low-stock products, and out-of-stock products.
Inventory Analytics: Visualize inventory distribution and stock-related information using interactive charts.
Stock Movement Tracking: Maintain records of stock additions, removals, and inventory adjustments.
Low Stock Monitoring: Identify products that require restocking.
Technology Stack
Component	Technology
Frontend	HTML5, CSS3, JavaScript
Data Visualization	Chart.js
Backend	Python, FastAPI
Database	MongoDB
Database Driver	PyMongo
ASGI Server	Uvicorn
Project Structure
text
StockFlow/
│
├── client/
│   ├── src/
│   │   ├── add-product.js
│   │   ├── app.js
│   │   ├── dashboard.js
│   │   ├── home.js
│   │   └── invetory.js
│   │
│   ├── style/
│   │   ├── add-product.css
│   │   ├── dashboard.css
│   │   ├── home.css
│   │   └── invetory.css
│   │
│   └── template/
│       ├── add-product.html
│       ├── dashboard.html
│       ├── home.html
│       └── inventory.html
│
├── server/
│   ├── database/
│   │   └── database.py
│   │
│   ├── main.py
│   └── requirements.txt
│
├── .gitignore
└── README.md

Getting Started

Follow the instructions below to set up and run StockFlow locally.

Prerequisites
Python 3.10 or later
MongoDB Community Server
Git
Visual Studio Code (recommended)
1. Clone the Repository
bash
git clone https://github.com/aditya341134/StockFlow.git


Navigate to the project directory:

bash
cd StockFlow

2. Install Dependencies

Navigate to the backend directory:

bash
cd server


Install the required Python packages:

bash
pip install -r requirements.txt

3. Configure MongoDB

Ensure that MongoDB is installed and running locally.

The application currently uses the following MongoDB connection:

text
mongodb://localhost:27017/


Database name:

text
stockflow


The application uses two primary collections:

products – Stores product information and inventory details.
stock_movements – Stores inventory transaction records.
4. Start the Backend Server

From the server directory, run:

bash
uvicorn main:app --reload


The backend server will start at:

text
http://127.0.0.1:8000

5. Access API Documentation

FastAPI provides interactive API documentation.

Swagger UI: http://127.0.0.1:8000/docs
ReDoc: http://127.0.0.1:8000/redoc
6. Run the Frontend

Open the project in Visual Studio Code and use the Live Server extension to launch the frontend.

Start with:

text
client/template/home.html


Ensure that the backend server and MongoDB are running before accessing application features that require database connectivity.

API Endpoints

The backend exposes the following REST API endpoints:

Method	Endpoint	Description
GET	/	API status
GET	/health	Health check
GET	/home	Retrieve inventory statistics
GET	/inventory	Retrieve all products
GET	/inventory/searchProduct/{sku}	Search product by SKU
GET	/inventory/searchByCategory/{category}	Filter products by category
GET	/inventory/searchByStatus/{status}	Filter products by stock status
GET	/inventory/searchBySupplier/{supplier}	Filter products by supplier
POST	/inventory	Add a new product
GET	/dashboard	Retrieve dashboard statistics
GET	/dashboard/stock_movements	Retrieve stock movement records
Future Improvements
Product update and deletion functionality.
Advanced inventory analytics and reporting.
Date-based stock movement filtering.
Inventory report export.
User authentication and authorization.
Supplier management.
Author

Aditya

GitHub: aditya341134

If you find this project useful or interesting, consider giving the repository a star.