import {
    getInventory
} from "./app.js";


// ==========================================
// HTML ELEMENTS
// ==========================================

const inventoryTableBody =
    document.querySelector("#inventoryTableBody");

const inventoryCount =
    document.querySelector("#inventoryCount");

const searchProduct =
    document.querySelector("#searchProduct");

const searchByCategory =
    document.querySelector("#searchByCategory");

const searchByStatus =
    document.querySelector("#searchByStatus");

const searchBySupplier =
    document.querySelector("#searchBySupplier");

const sortProducts =
    document.querySelector("#sortProducts");

const paginationControls =
    document.querySelector("#paginationControls");


// ==========================================
// INVENTORY DATA
// ==========================================

// This always contains the complete inventory.

let allProducts = [];


// ==========================================
// PAGINATION
// ==========================================

const productsPerPage = 10;

let currentPage = 1;


// ==========================================
// PRODUCT STATUS
// ==========================================

function getProductStatus(product) {

    if (product.stock === 0) {
        return "OutOfStock";
    }

    if (product.stock <= product.minStock) {
        return "LowStock";
    }

    return "InStock";
}


// ==========================================
// DISPLAY INVENTORY
// ==========================================

function displayInventory(products) {

    inventoryTableBody.innerHTML = "";


    // No products

    if (products.length === 0) {

        inventoryTableBody.innerHTML = `
            <tr>
                <td colspan="10">
                    No products found.
                </td>
            </tr>
        `;

        return;
    }


    // Display products

    products.forEach(product => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                <input
                    type="checkbox"
                    class="product-checkbox"
                    data-sku="${product.sku}"
                >
            </td>

            <td>
                ${product.name}
            </td>

            <td>
                ${product.sku}
            </td>

            <td>
                ${product.category}
            </td>

            <td>
                ${product.supplier}
            </td>

            <td>
                ${product.stock}
            </td>

            <td>
                ₹${product.price}
            </td>

            <td>
                ${getProductStatus(product)}
            </td>

            <td>
                —
            </td>

            <td>
                <button
                    type="button"
                    class="edit-button"
                    data-sku="${product.sku}"
                >
                    Edit
                </button>
            </td>

        `;


        inventoryTableBody.appendChild(row);

    });
}


// ==========================================
// APPLY SEARCH + FILTER + SORT
// ==========================================

function getFilteredProducts() {

    // Always start from ALL products

    let filteredProducts =
        [...allProducts];


    // ======================================
    // SEARCH
    // ======================================

    const search =
        searchProduct.value
            .trim()
            .toLowerCase();


    if (search !== "") {

        filteredProducts =
            filteredProducts.filter(product => {

                const name =
                    product.name?.toLowerCase() || "";

                const sku =
                    product.sku?.toLowerCase() || "";

                const category =
                    product.category?.toLowerCase() || "";


                return (
                    name.includes(search) ||
                    sku.includes(search) ||
                    category.includes(search)
                );

            });
    }


    // ======================================
    // CATEGORY
    // ======================================

    const category =
        searchByCategory.value;


    if (category !== "") {

        filteredProducts =
            filteredProducts.filter(product => {

                return product.category === category;

            });
    }


    // ======================================
    // STATUS
    // ======================================

    const status =
        searchByStatus.value;


    if (status !== "") {

        filteredProducts =
            filteredProducts.filter(product => {

                return (
                    getProductStatus(product) === status
                );

            });
    }


    // ======================================
    // SUPPLIER
    // ======================================

    const supplier =
        searchBySupplier.value;


    if (supplier !== "") {

        filteredProducts =
            filteredProducts.filter(product => {

                return product.supplier === supplier;

            });
    }


    // ======================================
    // SORT
    // ======================================

    const sort =
        sortProducts.value;


    if (sort === "name-asc") {

        filteredProducts.sort((a, b) => {

            return a.name.localeCompare(b.name);

        });

    }


    else if (sort === "name-desc") {

        filteredProducts.sort((a, b) => {

            return b.name.localeCompare(a.name);

        });

    }


    else if (sort === "stock-asc") {

        filteredProducts.sort((a, b) => {

            return a.stock - b.stock;

        });

    }


    else if (sort === "stock-desc") {

        filteredProducts.sort((a, b) => {

            return b.stock - a.stock;

        });

    }


    return filteredProducts;
}


// ==========================================
// PAGINATE
// ==========================================

function getPaginatedProducts(products) {

    const startIndex =
        (currentPage - 1) * productsPerPage;


    const endIndex =
        startIndex + productsPerPage;


    return products.slice(
        startIndex,
        endIndex
    );
}


// ==========================================
// DISPLAY PAGINATION BUTTONS
// ==========================================

function displayPagination(totalProducts) {

    paginationControls.innerHTML = "";


    const totalPages =
        Math.ceil(
            totalProducts / productsPerPage
        );


    // No pages

    if (totalPages === 0) {
        return;
    }


    // ======================================
    // PREVIOUS BUTTON
    // ======================================

    const previousButton =
        document.createElement("button");


    previousButton.type = "button";

    previousButton.textContent = "←";

    previousButton.disabled =
        currentPage === 1;


    previousButton.addEventListener(
        "click",
        () => {

            if (currentPage > 1) {

                currentPage--;

                updateInventory();

            }

        }
    );


    paginationControls.appendChild(
        previousButton
    );


    // ======================================
    // PAGE NUMBERS
    // ======================================

    for (
        let page = 1;
        page <= totalPages;
        page++
    ) {

        const pageButton =
            document.createElement("button");


        pageButton.type = "button";

        pageButton.textContent = page;

        pageButton.classList.add(
            "page-number"
        );


        if (page === currentPage) {

            pageButton.classList.add(
                "active"
            );

        }


        pageButton.addEventListener(
            "click",
            () => {

                currentPage = page;

                updateInventory();

            }
        );


        paginationControls.appendChild(
            pageButton
        );

    }


    // ======================================
    // NEXT BUTTON
    // ======================================

    const nextButton =
        document.createElement("button");


    nextButton.type = "button";

    nextButton.textContent = "→";


    nextButton.disabled =
        currentPage === totalPages;


    nextButton.addEventListener(
        "click",
        () => {

            if (currentPage < totalPages) {

                currentPage++;

                updateInventory();

            }

        }
    );


    paginationControls.appendChild(
        nextButton
    );
}


// ==========================================
// UPDATE INVENTORY
// ==========================================

function updateInventory() {

    // ======================================
    // GET FILTERED + SORTED DATA
    // ======================================

    const filteredProducts =
        getFilteredProducts();


    // ======================================
    // CHECK CURRENT PAGE
    // ======================================

    const totalPages =
        Math.ceil(
            filteredProducts.length /
            productsPerPage
        );


    // If filtering causes the current
    // page to disappear, go back.

    if (
        totalPages > 0 &&
        currentPage > totalPages
    ) {

        currentPage = totalPages;

    }


    if (totalPages === 0) {

        currentPage = 1;

    }


    // ======================================
    // GET CURRENT PAGE DATA
    // ======================================

    const paginatedProducts =
        getPaginatedProducts(
            filteredProducts
        );


    // ======================================
    // DISPLAY TABLE
    // ======================================

    displayInventory(
        paginatedProducts
    );


    // ======================================
    // DISPLAY COUNT
    // ======================================

    if (filteredProducts.length === 0) {

        inventoryCount.textContent =
            "Showing 0 products";

    }

    else {

        const start =
            (currentPage - 1) *
            productsPerPage +
            1;


        const end =
            Math.min(
                currentPage * productsPerPage,
                filteredProducts.length
            );


        inventoryCount.textContent =
            `Showing ${start}–${end} of ${filteredProducts.length} products`;

    }


    // ======================================
    // DISPLAY PAGINATION
    // ======================================

    displayPagination(
        filteredProducts.length
    );
}


// ==========================================
// RESET PAGE WHEN FILTER CHANGES
// ==========================================

function resetPageAndUpdate() {

    currentPage = 1;

    updateInventory();
}


// ==========================================
// EVENT LISTENERS
// ==========================================


// Search

searchProduct.addEventListener(
    "input",
    resetPageAndUpdate
);


// Category

searchByCategory.addEventListener(
    "change",
    resetPageAndUpdate
);


// Status

searchByStatus.addEventListener(
    "change",
    resetPageAndUpdate
);


// Supplier

searchBySupplier.addEventListener(
    "change",
    resetPageAndUpdate
);


// Sort

sortProducts.addEventListener(
    "change",
    resetPageAndUpdate
);


// ==========================================
// LOAD INVENTORY
// ==========================================

async function loadInventory() {

    try {

        allProducts =
            await getInventory();


        console.log(
            "Inventory loaded:",
            allProducts
        );


        // Start on page 1

        currentPage = 1;


        updateInventory();

    }

    catch (error) {

        console.error(
            "Failed to load inventory:",
            error
        );


        inventoryTableBody.innerHTML = `
            <tr>
                <td colspan="10">
                    Failed to load inventory.
                </td>
            </tr>
        `;


        inventoryCount.textContent =
            "Failed to load inventory";
    }
}


// ==========================================
// START
// ==========================================

loadInventory();
