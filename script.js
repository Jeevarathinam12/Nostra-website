
// ======================================
// 1. NOTIFICATION BAR CLOSE FUNCTION
// ======================================

const notification_bar = document.querySelector(".notification_bar");
const notification_clear = document.getElementById("notification_clear");

if (notification_clear) {
    notification_clear.addEventListener("click", function () {
        notification_bar.style.display = "none";
    });
}


// ======================================
// 2. HAMBURGER MENU FUNCTION
// ======================================

const menu_button = document.getElementById("menu_button");
const navbar_items = document.querySelector(".navbar_items");

if (menu_button && navbar_items) {

    menu_button.addEventListener("click", function () {

        navbar_items.classList.toggle("active");

    });

}


// ======================================
// 3. COLLECTION PAGE SEARCH FUNCTION
// ======================================

const search_input = document.getElementById("search");
const product_list = document.querySelectorAll("#product_list .product");

function searchProducts() {

    if (!search_input) return;

    let search_value = search_input.value.toLowerCase();

    product_list.forEach(function (product) {

        let product_name = product.querySelector("h3").textContent.toLowerCase();

        if (product_name.includes(search_value)) {
            product.style.display = "";
        }

        else {
            product.style.display = "none";
        }

    });

}

if (search_input) {
    search_input.addEventListener("input", searchProducts);
}


// ======================================
// 4. COLLECTION PAGE FILTER FUNCTION
// ======================================

const filter_buttons = document.querySelectorAll(".filter");

function filterProducts() {

    if (!search_input) return;

    let search_value = search_input.value.toLowerCase();

    let selected_filters = [];

    filter_buttons.forEach(function (filter) {

        if (filter.checked) {
            selected_filters.push(filter.value);
        }

    });

    product_list.forEach(function (product) {

        let product_name = product.querySelector("h3").textContent.toLowerCase();

        let product_category = product.dataset.category;

        let search_match = product_name.includes(search_value);

        let filter_match =
            selected_filters.length === 0 ||
            selected_filters.includes(product_category);

        if (search_match && filter_match) {
            product.style.display = "";
        }

        else {
            product.style.display = "none";
        }

    });

}

filter_buttons.forEach(function (filter) {

    filter.addEventListener("change", filterProducts);

});


// ======================================
// 5. NO PRODUCTS FOUND FUNCTION
// ======================================

const no_results = document.getElementById("no_results");

function checkProducts() {

    if (!no_results || !search_input) return;

    let visible_products = 0;

    product_list.forEach(function (product) {

        if (product.style.display !== "none") {
            visible_products++;
        }

    });

    if (visible_products === 0) {
        no_results.style.display = "block";
    }

    else {
        no_results.style.display = "none";
    }

}


// Search and filter combined

if (search_input) {

    search_input.addEventListener("input", function () {
        filterProducts();
        checkProducts();
    });

}

filter_buttons.forEach(function (filter) {

    filter.addEventListener("change", function () {
        filterProducts();
        checkProducts();
    });

});


// ======================================
// 6. CONTACT FORM VALIDATION
// ======================================

const contact_form = document.getElementById("contact_form");

if (contact_form) {

    contact_form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const form_error = document.getElementById("form_error");

        const form_success = document.getElementById("form_success");

        form_error.textContent = "";
        form_success.textContent = "";

        const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "") {

            form_error.textContent = "Please enter your name.";

        }

        else if (email === "") {

            form_error.textContent = "Please enter your email.";

        }

        else if (!email_pattern.test(email)) {

            form_error.textContent = "Please enter a valid email.";

        }

        else if (message === "") {

            form_error.textContent = "Please enter your message.";

        }

        else {

            form_success.textContent = "Thank you! Your message has been submitted.";

            contact_form.reset();

        }

    });

}


// ======================================
// 7. CURRENT PAGE ACTIVE NAVIGATION
// ======================================

const current_page = window.location.pathname.split("/").pop();

const nav_links = document.querySelectorAll(".navbar_items a");

nav_links.forEach(function (link) {

    const link_page = link.getAttribute("href");

    if (link_page === current_page) {

        link.classList.add("active_link");

    }

});
