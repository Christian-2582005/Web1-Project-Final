"use strict";

// Menu navigasi untuk layar kecil
const menuButton = document.querySelector("#menuButton");
const menu = document.querySelector("#menu");

if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
        const isOpen = menu.classList.toggle("hidden") === false;
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}

// Tahun otomatis di footer
const yearEl = document.querySelector("#year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
