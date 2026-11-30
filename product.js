
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // DASTMAL ONLINE - PRODUCT SYSTEM
    // =====================================

    const CART_KEY = "dastmalCart";
    const SELECTED_PRODUCT_KEY = "selectedProduct";
    const MAX_QUANTITY = 10;

    const searchInput = document.getElementById("productSearch");
    const searchButton = document.getElementById("searchButton");
    const cartCount = document.getElementById("cartCount");
    const toast = document.getElementById("toast");
    const noResults = document.getElementById("noResults");
    const resetSearch = document.getElementById("resetSearch");

    const productElements = document.querySelectorAll(".product-box");
    const categories = document.querySelectorAll(".product-category");


    // =====================================
    // استخراج اطلاعات محصولات از HTML
    // =====================================

    const products = [];

    productElements.forEach(function (element) {

        const button = element.querySelector(".add-cart");
        const image = element.querySelector(".product-image img");
        const nameElement = element.querySelector(".product-info h3");
        const categoryElement = element.querySelector(".product-category-label");
        const ratingElement = element.querySelector(".rating span:last-child");
        const badgeElement = element.querySelector(".discount-badge");

        if (!button || !nameElement) {
            return;
        }

        const product = {

            id: String(button.dataset.id),

            name: button.dataset.name || nameElement.textContent.trim(),

            price: Number(button.dataset.price),

            image: image ? image.getAttribute("src") : "",

            category: element.closest(".product-category")?.id || "",

            categoryName: categoryElement
                ? categoryElement.textContent.trim()
                : "",

            rating: ratingElement
                ? ratingElement.textContent.trim()
                : "",

            badge: badgeElement
                ? badgeElement.textContent.trim()
                : "",

            quantity: 1

        };

        if (
            product.id &&
            product.name &&
            Number.isFinite(product.price) &&
            !products.some(function (item) {
                return item.id === product.id;
            })
        ) {
            products.push(product);
        }

    });


    // =====================================
    // تبدیل اعداد به فارسی
    // =====================================

    function persianNumber(number) {

        return Number(number).toLocaleString("fa-IR");

    }


    // =====================================
    // یکسان‌سازی متن فارسی
    // =====================================

    function normalizeText(text) {

        return String(text || "")
            .toLowerCase()
            .replace(/ي/g, "ی")
            .replace(/ك/g, "ک")
            .replace(/ۀ/g, "ه")
            .replace(/ة/g, "ه")
            .replace(/\u200c/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    }


    // =====================================
    // خواندن سبد خرید
    // =====================================

    function getCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem(CART_KEY) || "[]"
            );

            if (!Array.isArray(savedCart)) {
                return [];
            }

            return savedCart.filter(function (item) {

                return item && typeof item === "object";

            });

        } catch (error) {

            console.error("خطا در خواندن سبد خرید:", error);

            return [];

        }

    }

    let cart = getCart();


    // =====================================
    // ذخیره سبد خرید
    // =====================================

    function saveCart() {

        try {

            localStorage.setItem(
                CART_KEY,
                JSON.stringify(cart)
            );

            updateCartCount();

        } catch (error) {

            console.error("خطا در ذخیره سبد خرید:", error);

            showToast("ذخیره سبد خرید انجام نشد");

        }

    }


    // =====================================
    // شمارنده سبد خرید
    // =====================================

    function updateCartCount() {

        if (!cartCount) {
            return;
        }

        const totalItems = cart.reduce(function (sum, item) {

            return sum + Math.max(
                0,
                Number(item.quantity) || 0
            );

        }, 0);

        cartCount.textContent = persianNumber(totalItems);

    }


    // =====================================
    // نمایش پیام
    // =====================================

    let toastTimer;

    function showToast(message) {

        if (!toast) {
            return;
        }

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {

            toast.classList.remove("show");

        }, 2500);

    }


    // =====================================
    // افزودن محصول به سبد خرید
    // =====================================

    function addToCart(productId) {

        const selectedProduct = products.find(function (product) {

            return product.id === String(productId);

        });

        if (!selectedProduct) {

            showToast("محصول مورد نظر پیدا نشد");

            return;

        }

        const existingProduct = cart.find(function (item) {

            return String(item.id) === selectedProduct.id;

        });


        if (existingProduct) {

            const currentQuantity = Number(existingProduct.quantity) || 1;

            if (currentQuantity >= MAX_QUANTITY) {

                showToast("حداکثر تعداد مجاز برای این محصول ۱۰ عدد است");

                return;

            }

            existingProduct.quantity = currentQuantity + 1;

            // به‌روزرسانی اطلاعات محصول

            existingProduct.name = selectedProduct.name;
            existingProduct.price = selectedProduct.price;
            existingProduct.image = selectedProduct.image;
            existingProduct.category = selectedProduct.category;
            existingProduct.categoryName = selectedProduct.categoryName;
            existingProduct.rating = selectedProduct.rating;
            existingProduct.badge = selectedProduct.badge;

        } else {

            cart.push({

                id: selectedProduct.id,

                name: selectedProduct.name,

                price: selectedProduct.price,

                image: selectedProduct.image,

                category: selectedProduct.category,

                categoryName: selectedProduct.categoryName,

                rating: selectedProduct.rating,

                badge: selectedProduct.badge,

                quantity: 1

            });

        }

        saveCart();

        showToast(
            selectedProduct.name + " به سبد خرید اضافه شد"
        );

    }


    // =====================================
    // مدیریت کلیک روی محصولات
    // =====================================

    document.addEventListener("click", function (event) {

        const addButton = event.target.closest(".add-cart");

        if (addButton) {

            addToCart(addButton.dataset.id);

            addButton.classList.add("added");

            setTimeout(function () {

                addButton.classList.remove("added");

            }, 350);

            return;

        }


        // ذخیره اطلاعات محصول برای صفحه جزئیات

        const detailsLink = event.target.closest(".view-product");

        if (detailsLink) {

            const productId = new URL(
                detailsLink.href
            ).searchParams.get("id");

            const selectedProduct = products.find(function (product) {

                return product.id === String(productId);

            });

            if (selectedProduct) {

                localStorage.setItem(
                    SELECTED_PRODUCT_KEY,
                    JSON.stringify(selectedProduct)
                );

            }

        }

    });


    // =====================================
    // جستجوی محصولات
    // =====================================

    function searchProducts() {

        if (!searchInput) {
            return;
        }

        const searchValue = normalizeText(searchInput.value);

        let foundProducts = 0;

        productElements.forEach(function (productElement) {

            const productName = normalizeText(
                productElement.dataset.name ||
                productElement.querySelector("h3")?.textContent ||
                ""
            );

            const productCategory = normalizeText(
                productElement.querySelector(
                    ".product-category-label"
                )?.textContent || ""
            );

            const matches =
                productName.includes(searchValue) ||
                productCategory.includes(searchValue);

            productElement.hidden = !matches;

            if (matches) {
                foundProducts++;
            }

        });


        // مخفی کردن دسته‌بندی‌های خالی

        categories.forEach(function (category) {

            const visibleProducts = category.querySelectorAll(
                ".product-box:not([hidden])"
            );

            category.hidden = visibleProducts.length === 0;

        });


        // نمایش پیام نبود محصول

        if (noResults) {

            noResults.style.display =
                foundProducts === 0 ? "block" : "none";

        }

    }


    // =====================================
    // اجرای جستجو
    // =====================================

    if (searchButton) {

        searchButton.addEventListener("click", searchProducts);

    }

    if (searchInput) {

        searchInput.addEventListener("input", searchProducts);

        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                searchProducts();

            }

        });

    }


    // =====================================
    // نمایش همه محصولات
    // =====================================

    function showAllProducts() {

        if (searchInput) {
            searchInput.value = "";
        }

        productElements.forEach(function (product) {

            product.hidden = false;

        });

        categories.forEach(function (category) {

            category.hidden = false;

        });

        if (noResults) {

            noResults.style.display = "none";

        }

        if (searchInput) {

            searchInput.focus();

        }

    }

    if (resetSearch) {

        resetSearch.addEventListener("click", showAllProducts);

    }


    // =====================================
    // هماهنگی سبد خرید بین صفحات
    // =====================================

    window.addEventListener("storage", function (event) {

        if (event.key === CART_KEY) {

            cart = getCart();

            updateCartCount();

        }

    });


    // =====================================
    // نمایش تعداد اولیه سبد خرید
    // =====================================

    updateCartCount();


    // =====================================
    // بررسی تعداد محصولات استخراج‌شده
    // =====================================

    console.log("Dastmal Online - Products:", products);

    console.log(
        "تعداد محصولات شناسایی‌شده:",
        products.length
    );

});
