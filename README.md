# StockFlow

StockFlow is a web-based inventory management application for managing products, monitoring stock levels, and tracking inventory movements. It provides a centralized interface for day-to-day inventory operations and stock performance monitoring.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Future Improvements](#future-improvements)
- [Author](#author)

## Features

- **Inventory Management:** View, search, and filter products by SKU, category, supplier, and stock status.
- **Product Management:** Add new products and maintain inventory records.
- **Dashboard:** Monitor key statistics, including total products, inventory value, low-stock products, and out-of-stock products.
- **Inventory Analytics:** Visualize inventory distribution and stock-related information through interactive charts.
- **Stock Movement Tracking:** Maintain records of stock additions, removals, and adjustments.
- **Low Stock Monitoring:** Identify products that require restocking.

## Technology Stack

| Layer              | Technology               |
| ------------------ | ------------------------ |
| Frontend           | HTML5, CSS3, JavaScript  |
| Data Visualization | Chart.js                 |
| Backend            | Python, FastAPI          |
| Database           | MongoDB                  |
| Database Driver    | PyMongo                  |
| ASGI Server        | Uvicorn                  |

## Project Structure

```text
StockFlow/
├── client/
│   ├── src/
│   │   ├── add-product.js
│   │   ├── app.js
│   │   ├── dashboard.js
│   │   ├── home.js
│   │   └── invetory.js
│   ├── style/
│   │   ├── add-product.css
│   │   ├── dashboard.css
│   │   ├── home.css
│   │   └── invetory.css
│   └── template/
│       ├── add-product.html
│       ├── dashboard.html
│       ├── home.html
│       └── inventory.html
├── server/
│   ├── database/
│   │   └── database.py
│   ├── main.py
│   └── requirements.txt
├── .gitignore
└── README.md
```

## Getting Started

These instructions describe how to set up and run StockFlow locally.

### Prerequisites

- Python 3.10 or later
- MongoDB Community Server
- Git
- Visual Studio Code (recommended, with the Live Server extension)

### Installation

1. Clone the repository and move into the project directory.

   ```bash
   git clone https://github.com/aditya341134/StockFlow.git
   cd StockFlow
   ```

2. Move into the backend directory and install the Python dependencies.

   ```bash
   cd server
   pip install -r requirements.txt
   ```

### Database Configuration

Ensure MongoDB is installed and running locally. The application currently connects using the following settings:

| Setting           | Value                         |
| ----------------- | ----------------------------- |
| Connection string | `mongodb://localhost:27017/`  |
| Database name     | `stockflow`                   |

The application uses two collections:

| Collection        | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| `products`        | Stores product information and inventory details |
| `stock_movements` | Stores inventory transaction records             |

### Running the Application

1. Start the backend server from the `server` directory.

   ```bash
   uvicorn main:app --reload
   ```

   The backend is available at `http://127.0.0.1:8000`.

2. Start the frontend. Open the project in Visual Studio Code and launch `client/template/home.html` using the Live Server extension.

The backend server and MongoDB must be running before using any feature that requires database connectivity.

### API Documentation

FastAPI generates interactive API documentation automatically:

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## API Reference

| Method | Endpoint                                  | Description                         |
| ------ | ----------------------------------------- | ----------------------------------- |
| GET    | `/`                                       | API status                          |
| GET    | `/health`                                 | Health check                        |
| GET    | `/home`                                   | Retrieve inventory statistics       |
| GET    | `/inventory`                              | Retrieve all products               |
| GET    | `/inventory/searchProduct/{sku}`          | Search for a product by SKU         |
| GET    | `/inventory/searchByCategory/{category}`  | Filter products by category         |
| GET    | `/inventory/searchByStatus/{status}`      | Filter products by stock status     |
| GET    | `/inventory/searchBySupplier/{supplier}`  | Filter products by supplier         |
| POST   | `/inventory`                              | Add a new product                   |
| GET    | `/dashboard`                              | Retrieve dashboard statistics       |
| GET    | `/dashboard/stock_movements`              | Retrieve stock movement records     |

## Future Improvements

- Product update and deletion
- Advanced inventory analytics and reporting
- Date-based stock movement filtering
- Inventory report export
- User authentication and authorization
- Supplier management

## Author

**Aditya**

GitHub: [aditya341134](https://github.com/aditya341134)

If you find this project useful, consider giving the repository a star.