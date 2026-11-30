// تعداد سبد خرید

function updateCartCount() {

    const cartCount = document.getElementById("cartCount");

    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        cart = [];
    }

    let total = 0;

    cart.forEach(function(item) {

        total += Number(item.quantity) || 1;

    });

    cartCount.textContent = total;
}


// فرم تماس

const contactForm =
    document.getElementById("contactForm");

const toast =
    document.getElementById("toast");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    const subject =
        document.getElementById("subject").value;

    const message =
        document.getElementById("message").value;


    if (
        name.trim() === "" ||
        subject.trim() === "" ||
        message.trim() === ""
    ) {

        alert("لطفاً تمام قسمت‌ها را پر کنید.");

        return;

    }


    toast.classList.add("show");


    contactForm.reset();


    setTimeout(function() {

        toast.classList.remove("show");

    }, 3000);

});


// اجرای اولیه

updateCartCount();


// اگر سبد خرید در تب دیگری تغییر کرد

window.addEventListener("storage", function(event) {

    if (event.key === "cart") {

        updateCartCount();

    }

});