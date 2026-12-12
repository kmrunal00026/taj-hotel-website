// TAJ Hotel Website JavaScript

// Welcome message
window.addEventListener("load", function () {
    console.log("Welcome to TAJ Hotel & Restaurant!");
});

// Book Now button interaction
const bookingButtons = document.querySelectorAll(
    '.nav-btn, .main-btn'
);

bookingButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        console.log("Welcome! Thank you for choosing TAJ.");
    });
});

// Navbar active link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// Room card interaction
const roomCards = document.querySelectorAll(".room-card");

roomCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const roomName = card.querySelector("h3").textContent;

        alert("You selected: " + roomName +
              "\nWelcome to TAJ Hotel!");
    });
});
function bookRoom(roomName) {
    alert(
        "Welcome to TAJ Hotel!\n\n" +
        "Selected Room: " + roomName +
        "\n\nThank you for choosing us."
    );
}
function filterMenu(category, button) {
    const foodCards = document.querySelectorAll(".food-card");
    const categoryButtons = document.querySelectorAll(".category-btn");

    categoryButtons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    foodCards.forEach(function(card) {
        const foodCategory = card.dataset.category;

        if (category === "all" || foodCategory === category) {
            card.classList.remove("hide");
        } else {
            card.classList.add("hide");
        }
    });
}
// TAJ Shopping Cart

let cart = [];

function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to your cart!");
}

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <strong>${item.name}</strong>

                <span>₹${item.price}</span>

                <div>
                    <button class="quantity-btn"
                    onclick="changeQuantity(${index}, -1)">−</button>

                    ${item.quantity}

                    <button class="quantity-btn"
                    onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <strong>₹${item.price * item.quantity}</strong>
            </div>
        `;
    });

    totalPrice.textContent = total;
}

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function checkout() {

    if (cart.length === 0) {
        alert("Please add food items first!");
        return;
    }

    let message = "TAJ HOTEL ORDER\n\n";

    cart.forEach(item => {
        message += item.name + " x " +
        item.quantity + " = ₹" +
        (item.price * item.quantity) + "\n";
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += "\nTotal Amount: ₹" + total;

    alert(message + "\n\nDemo order created successfully!");
}
// TAJ Table Reservation

const reservationForm =
    document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const phone = document.getElementById("customerPhone").value;
    const guests = document.getElementById("guestCount").value;
    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;

    const message = document.getElementById("reservationMessage");

    message.innerHTML =
        "Thank you, " + name +
        "! Your demo reservation request has been received." +
        "<br>Email: " + email +
        "<br>Phone: " + phone +
        "<br>Guests: " + guests +
        "<br>Date: " + date +
        "<br>Time: " + time;

    reservationForm.reset();

});
// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }

});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
    });

});
// GALLERY LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        lightboxImage.src = image.src;
        lightbox.style.display = "flex";
    });
});

lightboxClose.addEventListener("click", function() {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
});
// BACK TO TOP BUTTON

const topButton = document.getElementById("backToTop");

if (topButton) {

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    });

}

/* PREMIUM SCROLL DIRECTION ANIMATION */

(function () {

    const sections = document.querySelectorAll(
        "section:not(.hero)"
    );

    let scrollDirection = "down";
    let lastPosition = window.scrollY;

    window.addEventListener("scroll", function () {

        const currentPosition = window.scrollY;

        scrollDirection =
            currentPosition > lastPosition ? "down" : "up";

        lastPosition = currentPosition;

    }, { passive: true });

    sections.forEach(function (section) {

        section.classList.add("scroll-reveal");

    });

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            const element = entry.target;

            if (entry.isIntersecting) {

                element.classList.remove("from-left");

                if (scrollDirection === "up") {
                    element.classList.add("from-left");
                }

                requestAnimationFrame(function () {
                    element.classList.add("visible");
                });

            } else {

                element.classList.remove("visible");

            }

        });

    }, {
        threshold: 0.10
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });

})();
// TAJ HOTEL PREMIUM DARK / LIGHT MODE

(function () {

    const themeButton = document.getElementById("themeToggle");

    if (!themeButton) {
        console.log("Theme button not found!");
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("tajTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    // Update button text
    function updateThemeButton() {

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "☀️ Light Mode";
        } else {
            themeButton.textContent = "🌙 Dark Mode";
        }

    }

    updateThemeButton();

    // Toggle theme
    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "tajTheme",
            isDark ? "dark" : "light"
        );

        updateThemeButton();

    });

})();
// TAJ PAGE LOADER

window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 1000);
    }
});