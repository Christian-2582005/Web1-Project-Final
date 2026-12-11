"use strict";

/* ===== Aturan validasi tiap field =====
   Setiap function mengembalikan pesan error, atau "" jika valid. */
const rules = {
    firstName: function (v) {
        if (v === "") return "First name is required.";
        if (v.length > 40) return "First name must be at most 40 characters.";
        return "";
    },
    lastName: function (v) {
        if (v === "") return "Last name is required.";
        if (v.length > 40) return "Last name must be at most 40 characters.";
        return "";
    },
    nim: function (v) {
        if (v === "") return "NIM is required.";
        if (!/^\d+$/.test(v)) return "NIM must contain digits only.";
        if (v.length > 7) return "NIM must be at most 7 digits.";
        return "";
    },
    phone: function (v) {
        if (v === "") return "Phone number is required.";
        if (!/^\d+$/.test(v)) return "Phone number must contain digits only.";
        if (v.length > 15) return "Phone number must be at most 15 digits.";
        return "";
    },
    email: function (v) {
        if (v === "") return "Email is required.";
        // bagian lokal: huruf, angka, titik (tidak di awal, akhir, atau berurutan)
        if (!/^[A-Za-z0-9]+(\.[A-Za-z0-9]+)*@[^@\s]+$/.test(v)) {
            return "Enter a valid email (letters, numbers, and periods only before @).";
        }
        if (!/@unai\.edu$/i.test(v)) return "Email must use the @unai.edu domain.";
        return "";
    },
    password: function (v) {
        if (v === "") return "Password is required.";
        if (v.length < 8 || v.length > 16) return "Password must be 8 to 16 characters.";
        if (/\s/.test(v)) return "Password must not contain spaces.";
        if (/[^A-Za-z0-9]/.test(v)) return "Password must not contain symbols.";
        if (!/[A-Z]/.test(v)) return "Password needs at least one uppercase letter.";
        if (!/[a-z]/.test(v)) return "Password needs at least one lowercase letter.";
        if (!/[0-9]/.test(v)) return "Password needs at least one number.";
        return "";
    }
};

const labels = {
    firstName: "First Name", lastName: "Last Name", nim: "NIM",
    phone: "Phone Number", email: "Email", password: "Password"
};

/* ===== Seleksi elemen DOM ===== */
const form = document.querySelector("#registrationForm");
const summary = document.querySelector("#summary");
const fields = {};
for (const key in rules) {
    fields[key] = document.querySelector("#" + key);
}

/* ===== Tampilan error ===== */
function showError(key, message) {
    const input = fields[key];
    const errorEl = document.querySelector("#error-" + key);
    input.classList.add("border-red-500", "ring-2", "ring-red-200");
    input.classList.remove("border-slate-300");
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
}

function clearError(key) {
    const input = fields[key];
    const errorEl = document.querySelector("#error-" + key);
    input.classList.remove("border-red-500", "ring-2", "ring-red-200");
    input.classList.add("border-slate-300");
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.classList.add("hidden");
}

// Password tidak di-trim agar spasi tetap terdeteksi
function getValue(key) {
    const value = fields[key].value;
    return key === "password" ? value : value.trim();
}

function validateField(key) {
    const message = rules[key](getValue(key));
    if (message === "") {
        clearError(key);
        return true;
    }
    showError(key, message);
    return false;
}

/* ===== Validasi saat pindah field / mengetik ===== */
for (const key in fields) {
    fields[key].addEventListener("blur", function () {
        if (getValue(key) !== "") validateField(key);
    });
    fields[key].addEventListener("input", function () {
        // jika sudah ada error, perbarui langsung saat pengguna memperbaiki
        if (fields[key].getAttribute("aria-invalid") === "true") validateField(key);
    });
}

/* ===== Event: submit ===== */
form.addEventListener("submit", function (event) {
    event.preventDefault();                  // form tidak pernah dikirim sungguhan
    const invalid = [];

    for (const key in rules) {
        if (!validateField(key)) invalid.push(key);
    }

    if (invalid.length > 0) {
        // Beri tahu field mana yang bermasalah
        summary.textContent = "Please fix: " +
            invalid.map(function (key) { return labels[key]; }).join(", ") + ".";
        summary.classList.remove("hidden");
        fields[invalid[0]].focus();
        return;                              // tidak ada pesan sukses
    }

    summary.classList.add("hidden");
    alert("Registration Successful");
    form.reset();
});

/* ===== Event: reset ===== */
form.addEventListener("reset", function () {
    for (const key in fields) clearError(key);
    summary.classList.add("hidden");
});
