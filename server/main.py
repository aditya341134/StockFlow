from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.database import (
    getProducts,
    getStatistics,
    getProductBySKU,
    getProductsByCategory,
    getProductsByStatus,
    getProductsBySupplier,
    addProduct,
    getStockMovements,
    getInventoryByCategoryStats,
    getLowStockProducts,
    getStockMovementStats
)


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def base_point():
    return {"message": "API is running"}


@app.get("/health")
def health():
    return {"message": "API is running properly"}


@app.get("/home")
async def home():
    return await getStatistics()


@app.get("/inventory")
async def inventory():
    return await getProducts()


@app.get("/inventory/searchProduct/{sku}")
async def inventoryBySKU(sku: str):
    return await getProductBySKU(sku)


@app.get("/inventory/searchByCategory/{category}")
async def inventoryByCategory(category: str):
    return await getProductsByCategory(category)


@app.get("/inventory/searchByStatus/{status}")
async def inventoryByStatus(status: str):
    return await getProductsByStatus(status)


@app.get("/inventory/searchBySupplier/{supplier}")
async def inventoryBySupplier(supplier: str):
    return await getProductsBySupplier(supplier)

@app.post("/inventory")
async def createProduct(productDetails: dict):

    return await addProduct(productDetails)



@app.get("/dashboard")
async def dashboard():
    return await getStatistics()

@app.get("/dashboard/stock_movements")
async def stock_movements():

    return await getStockMovements()

@app.get("/dashboard/inventory-by-category")
async def inventory_by_category():

    return await getInventoryByCategoryStats()


@app.get("/dashboard/low-stock")
async def low_stock():

    return await getLowStockProducts()


@app.get("/dashboard/stock-movements")
async def stock_movement_stats(days: int = 30):

    if days not in [7, 30, 90]:
        return {"error": "Invalid date range"}

    return await getStockMovementStats(days)
