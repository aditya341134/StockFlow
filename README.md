StockFlow

A Web-Based Inventory Management System

StockFlow is a full-stack inventory management application designed to simplify product management, monitor stock availability, and track inventory movements through a centralized dashboard.

The application provides an organized interface for managing inventory operations, monitoring stock levels, and gaining insights into inventory performance.

Overview

Managing inventory efficiently is essential for businesses to maintain optimal stock levels and avoid operational disruptions.

StockFlow aims to address this by providing a centralized platform where users can manage products, monitor inventory statistics, identify low-stock items, and track stock movements.

The application follows a client-server architecture, with a JavaScript-based frontend, a Python FastAPI backend, and MongoDB for data persistence.

Features
1. Home
Centralized overview of inventory statistics.
Quick access to inventory management functionality.
Summary of important inventory information.
2. Inventory Management
View available inventory products.
Search products using their SKU.
Filter products by category.
Filter products by stock status.
Filter products by supplier.
Monitor product availability and stock quantities.
3. Add Product
Add new products to the inventory.
Submit product information to the backend.
Store product records in MongoDB.
Prevent duplicate SKU entries.
4. Dashboard and Analytics
Monitor total product count.
View total inventory valuation.
Track low-stock and out-of-stock products.
Visualize inventory data using Chart.js.
View inventory distribution by category.
Monitor stock movement information.
5. Stock Movement Tracking
Maintain records of stock additions and removals.
Track previous and updated stock quantities.
Associate stock movements with individual products.
Maintain transaction history.
Technology Stack
Layer	Technologies
Frontend	HTML5, CSS3, JavaScript
Data Visualization	Chart.js
Backend	Python, FastAPI
Database	MongoDB
Database Driver	PyMongo (AsyncMongoClient)
ASGI Server	Uvicorn
Version Control	Git, GitHub
Project Architecture

StockFlow follows a client-server architecture.

text
                 StockFlow
                     |
          +----------+----------+
          |                     |
       Client                 Server
          |                     |
    HTML / CSS / JS           FastAPI
          |                     |
    Chart.js UI              Database Layer
                                |
                             MongoDB

Request Flow
The user interacts with the frontend.
JavaScript sends HTTP requests to the FastAPI backend.
FastAPI processes requests and communicates with MongoDB.
MongoDB returns the requested data.
The backend sends JSON responses to the frontend.
JavaScript updates the interface and renders visualizations.
Project Structure
text
StockFlow/
│
├── client/
│   │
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
│   │
│   ├── database/
│   │   └── database.py
│   │
│   ├── main.py
│   └── requirements.txt
│
├── .gitignore
└── README.md

Directory Responsibilities

client/

Contains the frontend application.

src/ – JavaScript modules responsible for frontend functionality and API communication.
style/ – CSS stylesheets for individual pages.
template/ – HTML page templates.

server/

Contains the backend application.

main.py – FastAPI application and API route definitions.
database/ – MongoDB connection and database operations.
requirements.txt – Python dependencies required by the backend.
Installation and Setup

Follow these instructions to run StockFlow locally.

Prerequisites

Ensure the following software is installed:

Python 3.10+
MongoDB Community Server
Git
Visual Studio Code (recommended)
1. Clone the Repository
bash
git clone https://github.com/aditya341134/StockFlow.git


Navigate to the project directory:

bash
cd StockFlow

2. Install Backend Dependencies

Navigate to the server directory:

bash
cd server


Install the required Python packages:

bash
pip install -r requirements.txt

3. Configure MongoDB

Ensure that your MongoDB server is running locally.

Current database connection:

text
mongodb://localhost:27017/


Database name:

text
stockflow


The application uses the following collections:

Collection	Responsibility
products	Stores product and inventory information
stock_movements	Stores stock transaction history
4. Start the Backend Server

From the server directory, execute:

bash
uvicorn main:app --reload


The backend will be available at:

text
http://127.0.0.1:8000

5. Access API Documentation

FastAPI provides interactive API documentation.

Swagger UI:

text
http://127.0.0.1:8000/docs


ReDoc:

text
http://127.0.0.1:8000/redoc

6. Run the Frontend

Open the project in Visual Studio Code.

Use the Live Server extension to launch the frontend HTML pages.

Start with:

text
client/template/home.html


Ensure the backend server and MongoDB are running before accessing features that require database connectivity.

API Reference

The backend exposes REST API endpoints through FastAPI.

General
HTTP Method	Endpoint	Description
GET	/	API status
GET	/health	Health check
Inventory
HTTP Method	Endpoint	Description
GET	/inventory	Retrieve all active products
GET	/inventory/searchProduct/{sku}	Search product by SKU
GET	/inventory/searchByCategory/{category}	Filter products by category
GET	/inventory/searchByStatus/{status}	Filter products by stock status
GET	/inventory/searchBySupplier/{supplier}	Filter products by supplier
POST	/inventory	Create a new product
Dashboard
HTTP Method	Endpoint	Description
GET	/home	Retrieve inventory statistics
GET	/dashboard	Retrieve dashboard statistics
GET	/dashboard/stock_movements	Retrieve stock movement records
Database Design

StockFlow currently uses MongoDB with two primary collections.

Products Collection

Stores inventory-related information, including:

Product name
SKU
Category
Supplier
Price
Available stock
Minimum stock threshold
Active status
Stock Movements Collection

Maintains a record of inventory transactions, including:

Product SKU
Product name
Movement type
Quantity
Previous stock
Updated stock
Transaction reason
Future Enhancements

The following improvements are planned for future development:

Product update and deletion functionality.
Advanced inventory analytics.
Date-based stock movement filtering.
Inventory report export.
User authentication and authorization.
Supplier management.
Improved dashboard reporting.
Enhanced validation and error handling.
Contributing

Contributions, suggestions, and improvements are welcome.

For significant changes, please open an issue first to discuss the proposed modifications.

Author

Aditya

GitHub: @aditya341134

License

This project is currently developed as a personal project. Licensing information will be added when a license is selected.