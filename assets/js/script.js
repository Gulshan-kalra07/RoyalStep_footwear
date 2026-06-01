'use strict';



/**
 * navbar toggle
 */

const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");

const navElems = [overlay, navOpenBtn, navCloseBtn];

for (let i = 0; i < navElems.length; i++) {
  navElems[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
  });
}



/**
 * header & go top btn active on page scroll
 */

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 80) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});


// Get existing data or empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Select all product cards
const products = document.querySelectorAll(".product-card");

products.forEach(product => {

  const name = product.dataset.name;
  const price = product.dataset.price;
  const image = product.dataset.image;

  // CART BUTTON
  product.querySelector(".add-to-cart").addEventListener("click", (e) => {
    e.stopPropagation();

    const item = { name, price, image };

    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart 🛒");
  });

  // WISHLIST BUTTON
  product.querySelector(".add-to-wishlist").addEventListener("click", (e) => {
    e.stopPropagation();

    const item = { name, price, image };

    wishlist.push(item);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert(name + " added to wishlist ❤️");
  });

});