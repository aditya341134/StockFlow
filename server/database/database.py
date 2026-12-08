from pymongo import AsyncMongoClient
from datetime import datetime, timedelta, timezone

# ==========================================
# DATABASE CONNECTION
# ==========================================

class Database:

    def __init__(self):

        self.client = AsyncMongoClient(
            "mongodb://localhost:27017/"
        )

        self.database = self.client["stockflow"]

        self.products = self.database["products"]
        self.stock_movements = self.database["stock_movements"]


    async def close(self):

        await self.client.close()


# Create database instance
db = Database()


# ==========================================
# PRODUCTS - FETCH
# ==========================================

async def getStatistics():

    cursor = await db.products.aggregate([

        {
            "$match": {
                "isActive": True
            }
        },

        {
            "$group": {

                "_id": None,

                "totalProducts": {
                    "$sum": 1
                },

                "inventoryValue": {
                    "$sum": {
                        "$multiply": [
                            "$price",
                            "$stock"
                        ]
                    }
                },

                "lowStock": {
                    "$sum": {
                        "$cond": [
                            {
                                "$and": [
                                    {
                                        "$gt": [
                                            "$stock",
                                            0
                                        ]
                                    },
                                    {
                                        "$lte": [
                                            "$stock",
                                            "$minStock"
                                        ]
                                    }
                                ]
                            },
                            1,
                            0
                        ]
                    }
                },

                "outOfStock": {
                    "$sum": {
                        "$cond": [
                            {
                                "$eq": [
                                    "$stock",
                                    0
                                ]
                            },
                            1,
                            0
                        ]
                    }
                }
            }
        }

    ])

    result = await cursor.to_list(length=1)

    if not result:
        return {
            "totalProducts": 0,
            "inventoryValue": 0,
            "lowStock": 0,
            "outOfStock": 0
        }

    return result[0]





async def getProducts():

    cursor = db.products.find(
        {
            "isActive": True
        },
        {
            "_id": 0
        }
    )

    products = await cursor.to_list(length=None)

    return products



async def getProductBySKU(sku):

    product = await db.products.find_one(
        {
            "sku": sku,
            "isActive": True
        },
        {
            "_id": 0
        }
    )

    return product



async def getProductsByCategory(category):

    cursor = db.products.find(
        {
            "category": category,
            "isActive": True
        },
        {
            "_id": 0
        }
    )

    products = await cursor.to_list(length=None)

    return products



async def getProductsBySupplier(supplier):

    cursor = db.products.find(
        {
            "supplier": supplier,
            "isActive": True
        },
        {
            "_id": 0
        }
    )

    products = await cursor.to_list(length=None)

    return products



# ==========================================
# PRODUCTS - STATUS
# ==========================================

async def getProductsByStatus(status):

    if status == "OutOfStock":

        cursor = db.products.find({
            "stock": 0,
            "isActive": True
        })


    elif status == "LowStock":

        cursor = db.products.find({
            "$expr": {
                "$and": [
                    {
                        "$gt": ["$stock", 0]
                    },
                    {
                        "$lte": ["$stock", "$minStock"]
                    }
                ]
            },
            "isActive": True
        })


    elif status == "InStock":

        cursor = db.products.find({
            "$expr": {
                "$gt": ["$stock", "$minStock"]
            },
            "isActive": True
        })


    else:

        return []


    products = await cursor.to_list(length=None)

    return products


# ==========================================
# PRODUCTS - ADD
# ==========================================

async def addProduct(productDetails):

    # Check whether SKU already exists
    existingProduct = await db.products.find_one({
        "sku": productDetails["sku"]
    })

    if existingProduct:

        return {
            "success": False,
            "message": "Product with this SKU already exists"
        }


    result = await db.products.insert_one(
        productDetails
    )


    return {
        "success": True,
        "message": "Product successfully added",
        "productId": str(result.inserted_id)
    }


# ==========================================
# PRODUCTS - UPDATE
# ==========================================

async def updateProduct(sku, productDetails):

    result = await db.products.update_one(

        {
            "sku": sku,
            "isActive": True
        },

        {
            "$set": productDetails
        }

    )


    if result.matched_count == 0:

        return {
            "success": False,
            "message": "Product not found"
        }


    return {
        "success": True,
        "message": "Product successfully updated"
    }


# ==========================================
# PRODUCTS - REMOVE / ARCHIVE
# ==========================================

async def removeProduct(sku):

    result = await db.products.update_one(

        {
            "sku": sku,
            "isActive": True
        },

        {
            "$set": {
                "isActive": False
            }
        }

    )


    if result.matched_count == 0:

        return {
            "success": False,
            "message": "Product not found"
        }


    return {
        "success": True,
        "message": "Product removed from inventory"
    }


# ==========================================
# STOCK - ADD
# ==========================================

async def addStock(
    sku,
    quantity,
    reason=""
):

    # Find product
    product = await db.products.find_one({
        "sku": sku,
        "isActive": True
    })


    if not product:

        return {
            "success": False,
            "message": "Product not found"
        }


    previousStock = product["stock"]

    newStock = previousStock + quantity


    # Update product stock
    await db.products.update_one(

        {
            "sku": sku
        },

        {
            "$set": {
                "stock": newStock
            }
        }

    )


    # Record movement
    await db.stock_movements.insert_one({

        "productSku": sku,

        "productName": product["name"],

        "type": "IN",

        "quantity": quantity,

        "previousStock": previousStock,

        "newStock": newStock,

        "reason": reason,

        "createdAt": datetime.now(timezone.utc),

    })


    return {
        "success": True,
        "message": "Stock successfully added",
        "newStock": newStock
    }


# ==========================================
# STOCK - REMOVE
# ==========================================

async def removeStock(
    sku,
    quantity,
    reason=""
):

    product = await db.products.find_one({
        "sku": sku,
        "isActive": True
    })


    if not product:

        return {
            "success": False,
            "message": "Product not found"
        }


    previousStock = product["stock"]


    # Prevent negative stock
    if quantity > previousStock:

        return {
            "success": False,
            "message": "Insufficient stock"
        }


    newStock = previousStock - quantity


    # Update product stock
    await db.products.update_one(

        {
            "sku": sku
        },

        {
            "$set": {
                "stock": newStock
            }
        }

    )


    # Record movement
    await db.stock_movements.insert_one({

        "productSku": sku,

        "productName": product["name"],

        "type": "OUT",

        "quantity": quantity,

        "previousStock": previousStock,

        "newStock": newStock,

        "reason": reason

    })


    return {
        "success": True,
        "message": "Stock successfully removed",
        "newStock": newStock
    }


# ==========================================
# STOCK - ADJUSTMENT
# ==========================================

async def adjustStock(
    sku,
    newStock,
    reason=""
):

    product = await db.products.find_one({
        "sku": sku,
        "isActive": True
    })


    if not product:

        return {
            "success": False,
            "message": "Product not found"
        }


    previousStock = product["stock"]

    difference = newStock - previousStock


    # Update stock
    await db.products.update_one(

        {
            "sku": sku
        },

        {
            "$set": {
                "stock": newStock
            }
        }

    )


    # Record adjustment
    await db.stock_movements.insert_one({

        "productSku": sku,

        "productName": product["name"],

        "type": "ADJUSTMENT",

        "quantity": difference,

        "previousStock": previousStock,

        "newStock": newStock,

        "reason": reason

    })


    return {
        "success": True,
        "message": "Stock successfully adjusted",
        "newStock": newStock
    }


# ==========================================
# STOCK MOVEMENTS - FETCH
# ==========================================

async def getStockMovements():

    cursor = db.stock_movements.find(
        {},
        {
            "_id": 0
        }
    ).sort(
        "_id",
        -1
    ).limit(5)

    movements = await cursor.to_list(length=5)

    return movements


async def getStockMovementsBySKU(sku):

    cursor = db.stock_movements.find({
        "productSku": sku
    }).sort(
        "_id",
        -1
    )

    movements = await cursor.to_list(length=None)

    return movements


async def getInventoryByCategoryStats():

    pipeline = [

        {
            "$match": {
                "isActive": True
            }
        },

        {
            "$group": {
                "_id": "$category",

                "totalStock": {
                    "$sum": "$stock"
                },

                "totalProducts": {
                    "$sum": 1
                }
            }
        },

        {
            "$sort": {
                "totalStock": -1
            }
        }

    ]

    cursor = await db.products.aggregate(pipeline)

    result = await cursor.to_list(length=None)

    return [
        {
            "category": item["_id"] or "Uncategorized",
            "stock": item["totalStock"],
            "products": item["totalProducts"]
        }
        for item in result
    ]

async def getLowStockProducts():

    pipeline = [

        {
            "$match": {
                "isActive": True,

                "$expr": {
                    "$and": [
                        {"$gt": ["$stock", 0]},
                        {"$lte": ["$stock", "$minStock"]}
                    ]
                }
            }
        },

        {
            "$project": {
                "_id": 0,
                "name": 1,
                "stock": 1,
                "minStock": 1
            }
        },

        {
            "$sort": {
                "stock": 1
            }
        },

        {
            "$limit": 5
        }

    ]

    cursor = await db.products.aggregate(pipeline)

    return await cursor.to_list(length=None)


from datetime import datetime, timedelta, timezone


async def getStockMovementStats(days=30):

    pipeline = [

        {
            "$match": {

                "type": {
                    "$in": ["IN", "OUT"]
                },

                "createdAt": {
                    "$gte": datetime.now(timezone.utc)
                    - timedelta(days=days)
                }

            }
        },

        {
            "$group": {

                "_id": {

                    "date": {
                        "$dateToString": {
                            "format": "%Y-%m-%d",
                            "date": "$createdAt"
                        }
                    },

                    "type": "$type"

                },

                "total": {
                    "$sum": "$quantity"
                }

            }
        },

        {
            "$sort": {
                "_id.date": 1
            }
        }

    ]

    cursor = await db.stock_movements.aggregate(pipeline)

    return await cursor.to_list(length=None)