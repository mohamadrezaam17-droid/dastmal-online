/* =========================================================
   DASTMAL ONLINE
   PRODUCT DETAILS
   Compatible with:
   product.html
   product-details.html
========================================================= */

"use strict";

/* =========================================================
   PRODUCT DATABASE
========================================================= */

const products = {

    1: {
        id: 1,
        name: "دستمال اقتصادی ۵۰۰ برگ",
        category: "دستمال اقتصادی",
        price: 51000000,
        image: "IMG_20260425_112945.jpg",
        rating: 4.8,
        description:
            "دستمال اقتصادی ۵۰۰ برگ با تعداد برگ بالا و مناسب برای استفاده روزمره، منزل و محیط کار.",
        shortDescription:
            "دستمال اقتصادی ۵۰۰ برگ، مناسب استفاده روزمره و خانوادگی.",
        code: "DAS-001",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال اقتصادی"],
            ["تعداد برگ", "۵۰۰ برگ"],
            ["مناسب برای", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    2: {
        id: 2,
        name: "دستمال حوله ای مخزنی",
        category: "دستمال حوله ای",
        price: 7000000,
        image: "IMG_20260425_112959.jpg",
        rating: 4.6,
        description:
            "دستمال حوله ای مخزنی مناسب استفاده در محیط‌های مختلف و قابل استفاده برای مصارف روزمره.",
        shortDescription:
            "دستمال حوله ای مخزنی با کاربرد مناسب برای محیط‌های مختلف.",
        code: "DAS-002",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال حوله ای"],
            ["مدل", "مخزنی"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    3: {
        id: 3,
        name: "دستمال حوله ای رولی",
        category: "دستمال رولی",
        price: 300000000,
        image: "IMG_20260425_093631.jpg",
        rating: 4.9,
        description:
            "دستمال حوله ای رولی با طراحی مناسب برای استفاده آسان و کاربردی در محیط‌های مختلف.",
        shortDescription:
            "دستمال حوله ای رولی، مناسب استفاده آسان و مداوم.",
        code: "DAS-003",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال حوله ای"],
            ["مدل", "رولی"],
            ["کاربرد", "مصارف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    4: {
        id: 4,
        name: "دستمال ۳۰۰ برگ متالایز",
        category: "دستمال متالایز",
        price: 10000000,
        image: "IMG_20260425_113022 (2).jpg",
        rating: 4.5,
        description:
            "دستمال ۳۰۰ برگ متالایز با ظاهر متفاوت و مناسب برای استفاده روزمره.",
        shortDescription:
            "دستمال ۳۰۰ برگ متالایز با طراحی ویژه.",
        code: "DAS-004",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال متالایز"],
            ["تعداد برگ", "۳۰۰ برگ"],
            ["مدل", "متالایز"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    5: {
        id: 5,
        name: "دستمال حوله ای ضخیم",
        category: "دستمال حوله ای",
        price: 850000,
        image: "IMG_20260425_112959.jpg",
        rating: 4.7,
        description:
            "دستمال حوله ای ضخیم مناسب برای استفاده روزمره و کاربردهای مختلف.",
        shortDescription:
            "دستمال حوله ای ضخیم با ساختار مناسب.",
        code: "DAS-005",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال حوله ای"],
            ["مدل", "ضخیم"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    6: {
        id: 6,
        name: "دستمال حوله ای آشپزخانه",
        category: "دستمال حوله ای",
        price: 690000,
        image: "IMG_20260425_112959.jpg",
        rating: 4.5,
        description:
            "دستمال حوله ای آشپزخانه مناسب استفاده در آشپزخانه و برای مصارف روزمره.",
        shortDescription:
            "دستمال حوله ای مناسب استفاده در آشپزخانه.",
        code: "DAS-006",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال حوله ای"],
            ["کاربرد", "آشپزخانه"],
            ["مدل", "حوله ای"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    7: {
        id: 7,
        name: "دستمال حوله ای چند منظوره",
        category: "دستمال حوله ای",
        price: 920000,
        image: "IMG_20260425_112959.jpg",
        rating: 4.8,
        description:
            "دستمال حوله ای چند منظوره مناسب استفاده در بخش‌های مختلف منزل و محیط کار.",
        shortDescription:
            "دستمال حوله ای چند منظوره برای کاربردهای مختلف.",
        code: "DAS-007",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال حوله ای"],
            ["مدل", "چند منظوره"],
            ["کاربرد", "چند منظوره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    9: {
        id: 9,
        name: "دستمال جعبه ای کلاسیک",
        category: "دستمال جعبه ای",
        price: 380000,
        image: "IMG_20260425_112952.jpg",
        rating: 4.8,
        description:
            "دستمال جعبه ای کلاسیک مناسب استفاده روزمره در منزل، محل کار و محیط‌های مختلف.",
        shortDescription:
            "دستمال جعبه ای کلاسیک برای استفاده روزمره.",
        code: "DAS-009",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال جعبه ای"],
            ["مدل", "کلاسیک"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    10: {
        id: 10,
        name: "دستمال جعبه ای ۲۰۰ برگ",
        category: "دستمال جعبه ای",
        price: 420000,
        image: "IMG_20260425_112952.jpg",
        rating: 4.7,
        description:
            "دستمال جعبه ای ۲۰۰ برگ مناسب برای استفاده روزمره و مصارف خانوادگی.",
        shortDescription:
            "دستمال جعبه ای ۲۰۰ برگ برای مصرف روزانه.",
        code: "DAS-010",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال جعبه ای"],
            ["تعداد برگ", "۲۰۰ برگ"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    11: {
        id: 11,
        name: "دستمال جعبه ای نرم",
        category: "دستمال جعبه ای",
        price: 460000,
        image: "IMG_20260425_112952.jpg",
        rating: 4.6,
        description:
            "دستمال جعبه ای نرم با طراحی مناسب برای استفاده روزانه.",
        shortDescription:
            "دستمال جعبه ای نرم و مناسب استفاده روزمره.",
        code: "DAS-011",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال جعبه ای"],
            ["ویژگی", "نرم"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    12: {
        id: 12,
        name: "دستمال جعبه ای لوکس",
        category: "دستمال جعبه ای",
        price: 580000,
        image: "IMG_20260425_112952.jpg",
        rating: 4.9,
        description:
            "دستمال جعبه ای لوکس با ظاهر مناسب و کیفیت مطلوب برای استفاده در محیط‌های مختلف.",
        shortDescription:
            "دستمال جعبه ای لوکس با ظاهر ویژه.",
        code: "DAS-012",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال جعبه ای"],
            ["مدل", "لوکس"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    14: {
        id: 14,
        name: "دستمال رولی آشپزخانه",
        category: "دستمال رولی",
        price: 780000,
        image: "IMG_20260425_093631.jpg",
        rating: 4.7,
        description:
            "دستمال رولی آشپزخانه مناسب استفاده روزمره در آشپزخانه و محیط منزل.",
        shortDescription:
            "دستمال رولی مخصوص استفاده در آشپزخانه.",
        code: "DAS-014",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال رولی"],
            ["کاربرد", "آشپزخانه"],
            ["مدل", "رولی"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    15: {
        id: 15,
        name: "دستمال رولی دو لایه",
        category: "دستمال رولی",
        price: 650000,
        image: "IMG_20260425_093631.jpg",
        rating: 4.6,
        description:
            "دستمال رولی دو لایه مناسب استفاده روزمره و کاربردهای مختلف.",
        shortDescription:
            "دستمال رولی دو لایه برای مصرف روزمره.",
        code: "DAS-015",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال رولی"],
            ["لایه", "دو لایه"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    16: {
        id: 16,
        name: "دستمال رولی سه لایه",
        category: "دستمال رولی",
        price: 920000,
        image: "IMG_20260425_093631.jpg",
        rating: 4.8,
        description:
            "دستمال رولی سه لایه مناسب استفاده روزمره و کاربردهای مختلف.",
        shortDescription:
            "دستمال رولی سه لایه برای استفاده روزانه.",
        code: "DAS-016",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال رولی"],
            ["لایه", "سه لایه"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    18: {
        id: 18,
        name: "دستمال اقتصادی ۲۰۰ برگ",
        category: "دستمال اقتصادی",
        price: 320000,
        image: "IMG_20260425_112945.jpg",
        rating: 4.4,
        description:
            "دستمال اقتصادی ۲۰۰ برگ مناسب استفاده روزمره و خانوادگی.",
        shortDescription:
            "دستمال اقتصادی ۲۰۰ برگ برای مصرف روزمره.",
        code: "DAS-018",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال اقتصادی"],
            ["تعداد برگ", "۲۰۰ برگ"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    19: {
        id: 19,
        name: "دستمال اقتصادی خانواده",
        category: "دستمال اقتصادی",
        price: 490000,
        image: "IMG_20260425_112945.jpg",
        rating: 4.7,
        description:
            "دستمال اقتصادی خانواده مناسب استفاده خانوادگی و مصرف روزمره.",
        shortDescription:
            "دستمال اقتصادی مناسب استفاده خانوادگی.",
        code: "DAS-019",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال اقتصادی"],
            ["مدل", "خانوادگی"],
            ["کاربرد", "مصرف خانوادگی"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    20: {
        id: 20,
        name: "دستمال اقتصادی ویژه",
        category: "دستمال اقتصادی",
        price: 430000,
        image: "IMG_20260425_112945.jpg",
        rating: 4.6,
        description:
            "دستمال اقتصادی ویژه مناسب استفاده روزمره با طراحی کاربردی.",
        shortDescription:
            "دستمال اقتصادی ویژه برای استفاده روزانه.",
        code: "DAS-020",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال اقتصادی"],
            ["مدل", "ویژه"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    21: {
        id: 21,
        name: "دستمال متالایز طلایی",
        category: "دستمال متالایز",
        price: 650000,
        image: "IMG_20260425_113022 (2).jpg",
        rating: 4.8,
        description:
            "دستمال متالایز طلایی با ظاهر ویژه و مناسب برای استفاده‌های مختلف.",
        shortDescription:
            "دستمال متالایز طلایی با ظاهر خاص.",
        code: "DAS-021",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال متالایز"],
            ["مدل", "طلایی"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    22: {
        id: 22,
        name: "دستمال متالایز نقره ای",
        category: "دستمال متالایز",
        price: 720000,
        image: "IMG_20260425_113022 (2).jpg",
        rating: 4.7,
        description:
            "دستمال متالایز نقره ای با ظاهر متفاوت و مناسب برای استفاده روزمره.",
        shortDescription:
            "دستمال متالایز نقره ای با ظاهر ویژه.",
        code: "DAS-022",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال متالایز"],
            ["مدل", "نقره ای"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    },

    23: {
        id: 23,
        name: "دستمال متالایز ویژه",
        category: "دستمال متالایز",
        price: 850000,
        image: "IMG_20260425_113022 (2).jpg",
        rating: 4.9,
        description:
            "دستمال متالایز ویژه با طراحی خاص و مناسب برای استفاده روزمره.",
        shortDescription:
            "دستمال متالایز ویژه با ظاهر خاص.",
        code: "DAS-023",
        stock: "موجود",
        specifications: [
            ["نوع محصول", "دستمال متالایز"],
            ["مدل", "ویژه"],
            ["کاربرد", "مصرف روزمره"],
            ["وضعیت", "موجود در انبار"]
        ]
    }

};


/* =========================================================
   GET PRODUCT ID FROM URL
========================================================= */

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const productId =
    Number(
        urlParams.get("id")
    );

const product =
    products[productId];


/* =========================================================
   NUMBER FORMAT
========================================================= */

function formatPrice(price) {

    return Number(price).toLocaleString("fa-IR");
}


/* =========================================================
   SET TEXT SAFELY
========================================================= */

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            value;
    }
}


/* =========================================================
   RENDER PRODUCT
========================================================= */

function renderProduct() {

    if (!product) {

        console.error(
            "Product not found. ID:",
            productId
        );

        setText(
            "productName",
            "محصول پیدا نشد"
        );

        setText(
            "productDescription",
            "محصول مورد نظر در فروشگاه موجود نیست."
        );

        setText(
            "productPrice",
            "—"
        );

        return;
    }


    /* -------------------------
       TITLE
    ------------------------- */

    document.title =
        product.name +
        " | Dastmal Online";


    /* -------------------------
       NAME
    ------------------------- */

    setText(
        "productName",
        product.name
    );


    /* -------------------------
       DESCRIPTION
    ------------------------- */

    setText(
        "productDescription",
        product.description
    );

    setText(
        "shortDescription",
        product.shortDescription
    );

    setText(
        "fullDescription",
        product.description
    );


    /* -------------------------
       PRICE
    ------------------------- */

    setText(
        "productPrice",
        formatPrice(product.price)
    );


    /* -------------------------
       IMAGE
    ------------------------- */

    const productImage =
        document.getElementById(
            "productImage"
        );

    if (productImage) {

        productImage.src =
            product.image;

        productImage.alt =
            product.name;
    }


    /* -------------------------
       THUMBNAIL
    ------------------------- */

    const thumbnailImage =
        document.getElementById(
            "thumbnailImage"
        );

    if (thumbnailImage) {

        thumbnailImage.src =
            product.image;

        thumbnailImage.alt =
            product.name;
    }


    /* -------------------------
       CATEGORY
    ------------------------- */

    setText(
        "specCategory",
        product.category
    );

    setText(
        "productCategory",
        product.category
    );


    /* -------------------------
       PRODUCT CODE
    ------------------------- */

    setText(
        "productCode",
        product.code
    );


    /* -------------------------
       RATING
    ------------------------- */

    setText(
        "productRating",
        product.rating
    );

    setText(
        "ratingValue",
        product.rating
    );


    /* -------------------------
       STOCK
    ------------------------- */

    setText(
        "productStock",
        product.stock
    );

    setText(
        "stockText",
        product.stock
    );


    /* -------------------------
       SPEC NAME
    ------------------------- */

    setText(
        "specName",
        product.name
    );


    /* -------------------------
       BREADCRUMB
    ------------------------- */

    setText(
        "breadcrumbProduct",
        product.name
    );


    /* -------------------------
       RATING STARS
    ------------------------- */

    const ratingStars =
        document.getElementById(
            "ratingStars"
        );

    if (ratingStars) {

        const fullStars =
            Math.round(
                product.rating
            );

        ratingStars.textContent =
            "★".repeat(fullStars) +
            "☆".repeat(
                5 - fullStars
            );
    }


    /* -------------------------
       OLD / ALTERNATIVE PRICE
    ------------------------- */

    const oldPrice =
        document.getElementById(
            "oldPrice"
        );

    if (oldPrice) {

        oldPrice.textContent =
            formatPrice(
                product.price
            ) +
            " تومان";
    }


    /* -------------------------
       DISCOUNT
    ------------------------- */

    setText(
        "discountPercent",
        ""
    );

    setText(
        "discountLabel",
        ""
    );


    /* -------------------------
       FEATURES
    ------------------------- */

    renderFeatures();


    /* -------------------------
       SPECIFICATIONS
    ------------------------- */

    renderSpecifications();
}


/* =========================================================
   FEATURES
========================================================= */

function renderFeatures() {

    const container =
        document.getElementById(
            "productFeatures"
        );

    if (!container) {
        return;
    }


    container.innerHTML = "";


    const features = [
        "کیفیت مناسب محصول",
        "مناسب استفاده روزمره",
        "خرید آسان و مطمئن"
    ];


    features.forEach(
        function (feature) {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "product-feature-item";


            item.innerHTML = `
                <span>✓</span>
                <span>${feature}</span>
            `;


            container.appendChild(
                item
            );
        }
    );
}


/* =========================================================
   SPECIFICATIONS
========================================================= */

function renderSpecifications() {

    const container =
        document.getElementById(
            "specificationsList"
        );

    if (!container) {
        return;
    }


    container.innerHTML = "";


    if (!product) {
        return;
    }


    product.specifications.forEach(
        function (spec) {

            const row =
                document.createElement(
                    "div"
                );

            row.className =
                "specification-row";


            const title =
                document.createElement(
                    "span"
                );

            title.textContent =
                spec[0];


            const value =
                document.createElement(
                    "strong"
                );

            value.textContent =
                spec[1];


            row.appendChild(
                title
            );

            row.appendChild(
                value
            );


            container.appendChild(
                row
            );
        }
    );
}


/* =========================================================
   QUANTITY
========================================================= */

function getQuantity() {

    const input =
        document.getElementById(
            "quantity"
        );

    if (!input) {
        return 1;
    }


    let quantity =
        parseInt(
            input.value,
            10
        );


    if (
        isNaN(quantity) ||
        quantity < 1
    ) {

        quantity = 1;
    }


    if (quantity > 99) {

        quantity = 99;
    }


    input.value =
        quantity;


    return quantity;
}


/* =========================================================
   INCREASE
========================================================= */

function increaseQuantity() {

    const input =
        document.getElementById(
            "quantity"
        );

    if (!input) {
        return;
    }


    let quantity =
        getQuantity();


    if (quantity < 99) {

        quantity++;

        input.value =
            quantity;
    }
}


/* =========================================================
   DECREASE
========================================================= */

function decreaseQuantity() {

    const input =
        document.getElementById(
            "quantity"
        );

    if (!input) {
        return;
    }


    let quantity =
        getQuantity();


    if (quantity > 1) {

        quantity--;

        input.value =
            quantity;
    }
}


/* =========================================================
   CART
   فقط از dastmalCart استفاده می‌کنیم
========================================================= */

function getCart() {

    try {

        const savedCart =
            localStorage.getItem(
                "dastmalCart"
            );


        if (!savedCart) {

            return [];
        }


        const cart =
            JSON.parse(
                savedCart
            );


        return Array.isArray(cart)
            ? cart
            : [];

    } catch (error) {

        console.warn(
            "Could not read cart.",
            error
        );

        return [];
    }
}


/* =========================================================
   UPDATE CART COUNT
========================================================= */

function updateCartCount() {

    const cart =
        getCart();


    const total =
        cart.reduce(
            function (sum, item) {

                return sum +
                    (
                        Number(
                            item.quantity
                        ) || 0
                    );

            },
            0
        );


    const cartCount =
        document.getElementById(
            "cartCount"
        );


    if (cartCount) {

        cartCount.textContent =
            total;
    }
}


/* =========================================================
   ADD TO CART
========================================================= */

function addToCart() {

    if (!product) {

        alert(
            "محصول مورد نظر پیدا نشد."
        );

        return;
    }


    const quantity =
        getQuantity();


    const cart =
        getCart();


    const existing =
        cart.find(
            function (item) {

                return String(
                    item.id
                ) ===
                String(
                    product.id
                );
            }
        );


    if (existing) {

        existing.quantity =
            Number(
                existing.quantity || 0
            ) +
            quantity;

    } else {

        cart.push({

            id:
                String(
                    product.id
                ),

            name:
                product.name,

            price:
                product.price,

            image:
                product.image,

            quantity:
                quantity

        });
    }


    /* -------------------------
       ذخیره اصلی سبد خرید
    ------------------------- */

    try {

        localStorage.setItem(
            "dastmalCart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error(
            "Could not save cart.",
            error
        );

        alert(
            "ذخیره سبد خرید انجام نشد."
        );

        return;
    }


    /* -------------------------
       UPDATE COUNT
    ------------------------- */

    updateCartCount();


    /* -------------------------
       SUCCESS MESSAGE
    ------------------------- */

    showCartMessage();
}


/* =========================================================
   CART MESSAGE
========================================================= */

function showCartMessage() {

    const oldMessage =
        document.querySelector(
            ".cart-message"
        );


    if (oldMessage) {

        oldMessage.remove();
    }


    const message =
        document.createElement(
            "div"
        );


    message.className =
        "cart-message";


    message.innerHTML = `

        <div class="message-icon">
            ✓
        </div>

        <div>

            <strong>
                محصول به سبد خرید اضافه شد
            </strong>

            <span>
                ${product.name}
            </span>

        </div>

        <a href="cart.html">
            مشاهده سبد خرید
        </a>

    `;


    document.body.appendChild(
        message
    );


    setTimeout(
        function () {

            message.classList.add(
                "show"
            );

        },
        50
    );


    setTimeout(
        function () {

            message.classList.remove(
                "show"
            );


            setTimeout(
                function () {

                    if (
                        message.parentNode
                    ) {

                        message.remove();
                    }

                },
                300
            );

        },
        3500
    );
}


/* =========================================================
   IMAGE FALLBACK
========================================================= */

function setupImageFallback() {

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach(
        function (image) {

            image.addEventListener(
                "error",
                function () {

                    if (
                        this.dataset.fallback
                    ) {

                        return;
                    }


                    this.dataset.fallback =
                        "true";


                    /*
                       اگر عکس پیدا نشد،
                       تصویر شکسته نمایش داده نشود.
                    */

                    this.style.display =
                        "none";
                }
            );
        }
    );
}


/* =========================================================
   THUMBNAIL
========================================================= */

function setupThumbnail() {

    const thumbnail =
        document.querySelector(
            ".thumbnail"
        );


    const mainImage =
        document.getElementById(
            "productImage"
        );


    const thumbnailImage =
        document.getElementById(
            "thumbnailImage"
        );


    if (
        thumbnail &&
        mainImage &&
        thumbnailImage
    ) {

        thumbnail.addEventListener(
            "click",
            function () {

                mainImage.src =
                    thumbnailImage.src;
            }
        );
    }
}


/* =========================================================
   PRODUCT TABS
========================================================= */

function showTab(
    tabId,
    button
) {

    const tabs =
        document.querySelectorAll(
            ".tab-content"
        );


    const buttons =
        document.querySelectorAll(
            ".detail-tab"
        );


    tabs.forEach(
        function (tab) {

            tab.classList.remove(
                "active"
            );
        }
    );


    buttons.forEach(
        function (btn) {

            btn.classList.remove(
                "active"
            );
        }
    );


    const selected =
        document.getElementById(
            tabId
        );


    if (selected) {

        selected.classList.add(
            "active"
        );
    }


    if (button) {

        button.classList.add(
            "active"
        );
    }
}


/* =========================================================
   BUTTON EVENTS
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        /* -------------------------
           RENDER
        ------------------------- */

        renderProduct();


        /* -------------------------
           QUANTITY BUTTONS
        ------------------------- */

        const increaseButton =
            document.getElementById(
                "increase"
            );


        const decreaseButton =
            document.getElementById(
                "decrease"
            );


        const addButton =
            document.getElementById(
                "addToCart"
            );


        if (increaseButton) {

            increaseButton.addEventListener(
                "click",
                increaseQuantity
            );
        }


        if (decreaseButton) {

            decreaseButton.addEventListener(
                "click",
                decreaseQuantity
            );
        }


        if (addButton) {

            addButton.addEventListener(
                "click",
                addToCart
            );
        }


        /* -------------------------
           QUANTITY INPUT
        ------------------------- */

        const quantityInput =
            document.getElementById(
                "quantity"
            );


        if (quantityInput) {

            quantityInput.addEventListener(
                "change",
                function () {

                    getQuantity();
                }
            );


            quantityInput.addEventListener(
                "input",
                function () {

                    let value =
                        parseInt(
                            this.value,
                            10
                        );


                    if (
                        isNaN(value) ||
                        value < 1
                    ) {

                        value = 1;
                    }


                    if (value > 99) {

                        value = 99;
                    }


                    this.value =
                        value;
                }
            );
        }


        /* -------------------------
           CART
        ------------------------- */

        updateCartCount();


        /* -------------------------
           IMAGE
        ------------------------- */

        setupImageFallback();


        /* -------------------------
           THUMBNAIL
        ------------------------- */

        setupThumbnail();


        /* -------------------------
           CONSOLE
        ------------------------- */

        console.log(
            "Dastmal Online | Product:",
            product
        );

    }
);