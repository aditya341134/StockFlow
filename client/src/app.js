const baseURL = "http://127.0.0.1:8000";

let response = await fetch(baseURL + "/home");
export const inventoryStats = await response.json();


// ==========================================
// GET ALL INVENTORY
// ==========================================

export async function getInventory() {

    const response =
        await fetch(`${baseURL}/inventory`);

    if (!response.ok) {
        throw new Error(
            `Failed to load inventory: ${response.status}`
        );
    }

    return await response.json();
}




export async function getInventoryBySKU(sku) {

    const response =
        await fetch(
            `${baseURL}/inventory/searchProduct/${sku}`
        );

    return await response.json();
}


export async function getInventoryByCategory(category) {

    const response =
        await fetch(
            `${baseURL}/inventory/searchByCategory/${category}`
        );

    return await response.json();
}


export async function getInventoryByStatus(status) {

    const response =
        await fetch(
            `${baseURL}/inventory/searchByStatus/${status}`
        );

    return await response.json();
}


export async function getInventoryBySupplier(supplier) {

    const response =
        await fetch(
            `${baseURL}/inventory/searchBySupplier/${supplier}`
        );

    return await response.json();
}


export async function getDashboardStockMovements() {
    const response = await fetch(`${baseURL}/dashboard/stock_movements`);

    return await response.json();
}