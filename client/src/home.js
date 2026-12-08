import { inventoryStats } from "./app.js";

document.querySelector("#totalProducts p").textContent =
    inventoryStats.totalProducts;

document.querySelector("#inventoryValue p").textContent =
    `₹${inventoryStats.inventoryValue.toLocaleString("en-IN")}`;

document.querySelector("#lowStock p").textContent =
    inventoryStats.lowStock;

document.querySelector("#outOfStock p").textContent =
    inventoryStats.outOfStock;
