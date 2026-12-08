
const BASE_URL = "http://127.0.0.1:8000";

// Chart instances
let stockMovementChart = null;
let inventoryCategoryChart = null;


// ==========================================
// FETCH API DATA
// ==========================================

async function fetchDashboardData(endpoint) {

    const response = await fetch(`${BASE_URL}${endpoint}`);

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
}


// ==========================================
// STOCK MOVEMENT CHART
// ==========================================

async function loadStockMovementChart(days = 30) {

    try {

        const data = await fetchDashboardData(
            `/dashboard/stock-movements?days=${days}`
        );

        const labels = [];
        const stockIn = [];
        const stockOut = [];

        // Group API response by date
        const movementMap = {};

        data.forEach(item => {

            const date = item._id.date;

            if (!movementMap[date]) {

                movementMap[date] = {
                    IN: 0,
                    OUT: 0
                };

            }

            movementMap[date][item._id.type] = item.total;

        });


        // Generate dates for selected period
        const today = new Date();

        for (let i = days - 1; i >= 0; i--) {

            const date = new Date(today);

            date.setDate(today.getDate() - i);

            const dateString = date.toLocaleDateString("en-CA");

            labels.push(
                date.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short"
                })
            );

            stockIn.push(
                movementMap[dateString]?.IN || 0
            );

            stockOut.push(
                movementMap[dateString]?.OUT || 0
            );

        }


        const canvas = document.getElementById(
            "stockMovementChart"
        );

        if (stockMovementChart) {
            stockMovementChart.destroy();
        }


        stockMovementChart = new Chart(canvas, {

            type: "line",

            data: {

                labels: labels,

                datasets: [

                    {
                        label: "Stock In",

                        data: stockIn,

                        borderColor: "#2563eb",

                        backgroundColor: "rgba(37, 99, 235, 0.1)",

                        fill: true,

                        tension: 0.4
                    },

                    {
                        label: "Stock Out",

                        data: stockOut,

                        borderColor: "#cbd5e1",

                        backgroundColor: "rgba(203, 213, 225, 0.2)",

                        fill: true,

                        tension: 0.4
                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                interaction: {
                    intersect: false,
                    mode: "index"
                },

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {
                        beginAtZero: true,

                        title: {
                            display: true,
                            text: "Quantity"
                        }
                    },

                    x: {
                        grid: {
                            display: false
                        }
                    }

                }

            }

        });

    }

    catch (error) {

        console.error(
            "Stock movement chart error:",
            error
        );

    }

}


// ==========================================
// INVENTORY CATEGORY CHART
// ==========================================

async function loadCategoryChart() {

    try {

        const data = await fetchDashboardData(
            "/dashboard/inventory-by-category"
        );


        const canvas = document.getElementById(
            "inventoryByCategoryChart"
        );


        if (inventoryCategoryChart) {
            inventoryCategoryChart.destroy();
        }


        inventoryCategoryChart = new Chart(canvas, {

            type: "doughnut",

            data: {

                labels: data.map(item => item.category),

                datasets: [{

                    label: "Stock Quantity",

                    data: data.map(item => item.stock),

                    backgroundColor: [

                        "#2563eb",
                        "#22c55e",
                        "#f59e0b",
                        "#ef4444",
                        "#06b6d4",
                        "#8b5cf6"

                    ],

                    borderWidth: 2,

                    borderColor: "#ffffff"

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                cutout: "65%",

                plugins: {

                    legend: {

                        display: true,

                        position: "bottom"

                    }

                }

            }

        });

    }

    catch (error) {

        console.error(
            "Category chart error:",
            error
        );

    }

}


// ==========================================
// LOW STOCK PRODUCTS
// ==========================================

async function loadLowStockProducts() {

    try {

        const data = await fetchDashboardData(
            "/dashboard/low-stock"
        );

        const container = document.getElementById(
            "lowStockProducts"
        );

        container.innerHTML = "";

        if (data.length === 0) {

            container.textContent = "No low-stock products.";

            return;

        }

        data.forEach(product => {

            const item = document.createElement("div");

            item.className = "low-stock-item";

            const name = document.createElement("span");
            name.textContent = product.name;

            const quantity = document.createElement("span");

            quantity.textContent =
                `${product.stock} / ${product.minStock}`;

            item.append(name, quantity);

            container.appendChild(item);

        });

    }

    catch (error) {

        console.error(
            "Low stock error:",
            error
        );

    }

}


// ==========================================
// RECENT STOCK MOVEMENTS
// ==========================================

async function loadRecentStockMovements() {

    try {

        const data = await fetchDashboardData(
            "/dashboard/stock_movements"
        );

        const container = document.getElementById(
            "recentStockMovements"
        );

        container.innerHTML = "";

        // No movements available
        if (data.length === 0) {

            container.textContent =
                "No stock movements available.";

            return;
        }


        data.forEach(movement => {

            const item = document.createElement("div");

            item.className = "movement-item";


            // Product information
            const productInfo = document.createElement("div");

            productInfo.className = "movement-info";


            const productName = document.createElement("h3");

            productName.textContent = movement.productName;


            const sku = document.createElement("p");

            sku.textContent = movement.productSku;


            productInfo.append(productName, sku);


            // Movement information
            const movementInfo = document.createElement("div");

            movementInfo.className = "movement-details";


            const type = document.createElement("span");

            type.className =
                `movement-type ${movement.type.toLowerCase()}`;

            type.textContent = movement.type;


            const quantity = document.createElement("strong");

            const isStockIn = movement.type === "IN";

            const isAdjustment = movement.type === "ADJUSTMENT";

            quantity.textContent =
                `${isStockIn ? "+" : ""}${movement.quantity}`;

            quantity.className = isStockIn
                ? "quantity-in"
                : isAdjustment
                    ? "quantity-adjustment"
                    : "quantity-out";


            movementInfo.append(type, quantity);


            // Append everything
            item.append(productInfo, movementInfo);

            container.appendChild(item);

        });

    }

    catch (error) {

        console.error(
            "Recent stock movements error:",
            error
        );

    }

}


// ==========================================
// DATE RANGE FILTER
// ==========================================

document.getElementById("dateRange").addEventListener(
    "change",
    (event) => {

        const days = Number(event.target.value);

        loadStockMovementChart(days);

    }
);


// ==========================================
// INITIALIZE DASHBOARD
// ==========================================

async function initializeDashboard() {

    await Promise.all([

        loadStockMovementChart(30),

        loadCategoryChart(),

        loadLowStockProducts(),

        loadRecentStockMovements()

    ]);

}

initializeDashboard();
