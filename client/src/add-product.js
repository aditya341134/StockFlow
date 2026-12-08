const baseURL =
    "http://127.0.0.1:8000";


// ==========================================
// HTML ELEMENTS
// ==========================================

const form =
    document.querySelector("#addProductForm");

const message =
    document.querySelector("#formMessage");

const saveButton =
    document.querySelector("#saveProductButton");


// ==========================================
// SUBMIT FORM
// ==========================================

form.addEventListener(
    "submit",
    async (event) => {

        // Prevent normal HTML form submission

        event.preventDefault();


        // ======================================
        // GET FORM VALUES
        // ======================================

        const product = {

            sku:
                document
                    .querySelector("#productSKU")
                    .value
                    .trim(),

            name:
                document
                    .querySelector("#productName")
                    .value
                    .trim(),

            category:
                document
                    .querySelector("#productCategory")
                    .value,

            supplier:
                document
                    .querySelector("#productSupplier")
                    .value,

            price:
                Number(
                    document
                        .querySelector("#productPrice")
                        .value
                ),

            stock:
                Number(
                    document
                        .querySelector("#productStock")
                        .value
                ),

            minStock:
                Number(
                    document
                        .querySelector("#productMinStock")
                        .value
                ),

            description:
                document
                    .querySelector("#productDescription")
                    .value
                    .trim(),

            unit:
                document
                    .querySelector("#productUnit")
                    .value,

            isActive: true
        };


        console.log(
            "Product being sent:",
            product
        );


        // ======================================
        // DISABLE BUTTON
        // ======================================

        saveButton.disabled = true;

        saveButton.textContent =
            "Adding...";


        message.textContent = "";



        try {

            // ==================================
            // SEND TO FASTAPI
            // ==================================

            const response =
                await fetch(
                    `${baseURL}/inventory`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(product)
                    }
                );


            const result =
                await response.json();


            console.log(
                "Backend response:",
                result
            );


            // ==================================
            // HANDLE FAILURE
            // ==================================

            if (!response.ok) {

                throw new Error(
                    result.detail ||
                    "Failed to add product"
                );
            }


            if (!result.success) {

                throw new Error(
                    result.message
                );
            }


            // ==================================
            // SUCCESS
            // ==================================

            message.textContent =
                "Product successfully added.";


            message.style.color =
                "green";


            // Reset form

            form.reset();


            // Go back to inventory

            setTimeout(() => {

                window.location.href =
                    "inventory.html";

            }, 1000);


        }

        catch (error) {

            console.error(
                "Error adding product:",
                error
            );


            message.textContent =
                error.message ||
                "Failed to add product.";


            message.style.color =
                "red";

        }

        finally {

            saveButton.disabled =
                false;

            saveButton.textContent =
                "Add Product";

        }

    }
);
