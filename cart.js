
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // DASTMAL ONLINE - SHOPPING CART
    // =========================================

    const CART_KEY = "dastmalCart";

    const emptyCart = document.getElementById("emptyCart");
    const cartContent = document.getElementById("cartContent");
    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");
    const totalQuantity = document.getElementById("totalQuantity");
    const subtotal = document.getElementById("subtotal");
    const grandTotal = document.getElementById("grandTotal");


    // =========================================
    // GET CART
    // =========================================

    function getCart() {

        try {

            const cart = JSON.parse(
                localStorage.getItem(CART_KEY) || "[]"
            );

            return Array.isArray(cart) ? cart : [];

        } catch (error) {

            return [];

        }

    }


    // =========================================
    // SAVE CART
    // =========================================

    function saveCart(cart) {

        localStorage.setItem(
            CART_KEY,
            JSON.stringify(cart)
        );

    }


    // =========================================
    // FORMAT PRICE
    // =========================================

    function money(price) {

        return Number(price || 0).toLocaleString("fa-IR") + " تومان";

    }


    // =========================================
    // ESCAPE HTML
    // =========================================

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (char) {

            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];

        });

    }


    // =========================================
    // NORMALIZE CART DATA
    // =========================================

    function normalizeCart(cart) {

        return cart
            .filter(function (item) {

                return item && typeof item === "object";

            })
            .map(function (item) {

                return {
                    ...item,
                    quantity: Math.max(
                        1,
                        Math.min(10, Number(item.quantity) || 1)
                    ),
                    price: Math.max(0, Number(item.price) || 0)
                };

            });

    }


    // =========================================
    // DISPLAY CART
    // =========================================

    function displayCart() {

        let cart = normalizeCart(getCart());

        saveCart(cart);

        cartItems.innerHTML = "";


        // TOTAL QUANTITY

        const quantitySum = cart.reduce(function (sum, item) {

            return sum + item.quantity;

        }, 0);


        cartCount.textContent =
            quantitySum.toLocaleString("fa-IR");


        // EMPTY CART

        if (cart.length === 0) {

            emptyCart.hidden = false;
            cartContent.hidden = true;

            totalQuantity.textContent = "۰";

            subtotal.textContent = money(0);

            grandTotal.textContent = money(0);

            return;

        }


        emptyCart.hidden = true;
        cartContent.hidden = false;


        let totalPrice = 0;


        // CREATE PRODUCT CARDS

        cartItems.innerHTML = cart.map(function (item, index) {

            const price = item.price;

            const quantity = item.quantity;

            const name =
                item.name || item.title || "محصول DastmalOnline";

            const image =
                item.image || item.img || "";

            const productTotal = price * quantity;

            totalPrice += productTotal;


            return `

                <article class="cart-item" data-index="${index}">

                    <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(name)}"
                        onerror="this.hidden=true"
                    >

                    <div class="cart-item-details">

                        <h3>
                            ${escapeHTML(name)}
                        </h3>

                        <div class="cart-item-price">

                            ${money(price)} برای هر عدد

                        </div>


                        <div class="cart-quantity">

                            <button
                                type="button"
                                data-action="increase"
                                aria-label="افزایش تعداد">
                                +
                            </button>


                            <input
                                type="number"
                                min="1"
                                max="10"
                                value="${quantity}"
                                data-action="quantity"
                                aria-label="تعداد محصول"
                            >


                            <button
                                type="button"
                                data-action="decrease"
                                aria-label="کاهش تعداد">
                                −
                            </button>

                        </div>

                    </div>


                    <div class="cart-item-actions">

                        <strong>
                            ${money(productTotal)}
                        </strong>

                        <br>

                        <button
                            type="button"
                            class="remove-item"
                            data-action="remove">

                            حذف محصول

                        </button>

                    </div>

                </article>

            `;

        }).join("");


        // =========================================
        // UPDATE SUMMARY
        // =========================================

        totalQuantity.textContent =
            quantitySum.toLocaleString("fa-IR");

        subtotal.textContent =
            money(totalPrice);

        grandTotal.textContent =
            money(totalPrice);

    }


    // =========================================
    // INCREASE / DECREASE / REMOVE
    // =========================================

    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;


        const row = button.closest(".cart-item");

        if (!row) return;


        const index = Number(row.dataset.index);

        const cart = getCart();

        if (!cart[index]) return;


        const quantity = Math.max(
            1,
            Number(cart[index].quantity) || 1
        );


        // INCREASE

        if (button.dataset.action === "increase") {

            cart[index].quantity = Math.min(
                10,
                quantity + 1
            );

        }


        // DECREASE

        else if (button.dataset.action === "decrease") {

            cart[index].quantity = Math.max(
                1,
                quantity - 1
            );

        }


        // REMOVE

        else if (button.dataset.action === "remove") {

            cart.splice(index, 1);

        }


        saveCart(cart);

        displayCart();

    });


    // =========================================
    // CHANGE QUANTITY INPUT
    // =========================================

    cartItems.addEventListener("change", function (event) {

        if (event.target.dataset.action !== "quantity") return;


        const row = event.target.closest(".cart-item");

        if (!row) return;


        const index = Number(row.dataset.index);

        const cart = getCart();

        if (!cart[index]) return;


        let quantity = Number(event.target.value) || 1;

        quantity = Math.max(
            1,
            Math.min(10, quantity)
        );


        cart[index].quantity = quantity;


        saveCart(cart);

        displayCart();

    });


    // =========================================
    // STORAGE SYNC
    // =========================================

    window.addEventListener("storage", function (event) {

        if (event.key === CART_KEY) {

            displayCart();

        }

    });


    // =========================================
    // INITIALIZE
    // =========================================

    displayCart();

});
