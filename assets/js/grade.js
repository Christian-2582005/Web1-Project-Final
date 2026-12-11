"use strict";

/* ===== Data skala nilai UNAI (urut dari besar ke kecil) ===== */
const gradeScale = [
    { min: 96, letter: "A",  point: 4.00 },
    { min: 90, letter: "A-", point: 3.67 },
    { min: 86, letter: "B+", point: 3.33 },
    { min: 80, letter: "B",  point: 3.00 },
    { min: 76, letter: "B-", point: 2.67 },
    { min: 70, letter: "C+", point: 2.33 },
    { min: 65, letter: "C",  point: 2.00 },
    { min: 60, letter: "C-", point: 1.67 },
    { min: 55, letter: "D+", point: 1.33 },
    { min: 50, letter: "D",  point: 1.00 },
    { min: 0,  letter: "F",  point: 0.00 }
];

/* ===== Function perhitungan ===== */
function isValidScore(raw) {
    if (raw.trim() === "") return false;      // kosong tidak boleh
    const score = Number(raw);
    return Number.isFinite(score) && score >= 0 && score <= 100;
}

function calculateAverage(a, b, c) {
    return (a + b + c) / 3;
}

// Rata-rata dibulatkan ke bilangan bulat dulu, baru dicocokkan ke skala
function determineGrade(average) {
    const rounded = Math.round(average);
    for (const item of gradeScale) {
        if (rounded >= item.min) return item;
    }
    return gradeScale[gradeScale.length - 1];
}

/* ===== Seleksi elemen DOM ===== */
const form = document.querySelector("#gradeForm");
const inputs = {
    name: document.querySelector("#studentName"),
    nim: document.querySelector("#nim"),
    task1: document.querySelector("#task1"),
    task2: document.querySelector("#task2"),
    task3: document.querySelector("#task3")
};
const feedback = document.querySelector("#feedback");
const report = document.querySelector("#report");
const historyList = document.querySelector("#history");
const historyEmpty = document.querySelector("#historyEmpty");
const clearHistoryBtn = document.querySelector("#clearHistory");

/* ===== Tampilan error per field ===== */
function setFieldError(key, message) {
    const input = inputs[key];
    const errorEl = document.querySelector("#error-" + key);
    input.classList.add("border-red-500", "ring-2", "ring-red-200");
    input.classList.remove("border-slate-300");
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
}

function clearErrors() {
    for (const key in inputs) {
        const input = inputs[key];
        const errorEl = document.querySelector("#error-" + key);
        input.classList.remove("border-red-500", "ring-2", "ring-red-200");
        input.classList.add("border-slate-300");
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
        errorEl.classList.add("hidden");
    }
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.classList.remove("hidden", "bg-red-50", "text-red-700", "border-red-300",
                              "bg-green-50", "text-green-800", "border-green-300");
    if (type === "success") {
        feedback.classList.add("bg-green-50", "text-green-800", "border-green-300");
    } else {
        feedback.classList.add("bg-red-50", "text-red-700", "border-red-300");
    }
}

function clearFeedback() {
    feedback.textContent = "";
    feedback.classList.add("hidden");
}

/* ===== Riwayat perhitungan (hanya selama sesi browser) ===== */
function addHistory(entry) {
    // buat elemen baru dengan createElement (tanpa innerHTML)
    const item = document.createElement("li");
    item.className = "rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-sm";

    const title = document.createElement("p");
    title.className = "font-semibold text-slate-800";
    title.textContent = entry.name + " (" + entry.nim + ")";

    const detail = document.createElement("p");
    detail.className = "text-slate-600";
    detail.textContent = "Average " + entry.average.toFixed(2) +
        " | Grade " + entry.letter + " | Point " + entry.point.toFixed(2);

    item.append(title, detail);
    historyList.prepend(item);               // terbaru di atas
    historyEmpty.classList.add("hidden");
    clearHistoryBtn.classList.remove("hidden");
}

/* ===== Event: submit ===== */
form.addEventListener("submit", function (event) {
    event.preventDefault();                  // cegah reload halaman
    clearErrors();
    report.classList.add("hidden");

    const name = inputs.name.value.trim();
    const nim = inputs.nim.value.trim();
    const rawScores = [inputs.task1.value, inputs.task2.value, inputs.task3.value];
    let firstInvalid = null;

    // Validasi nama dan NIM
    if (name === "") {
        setFieldError("name", "Student name is required.");
        firstInvalid = firstInvalid || inputs.name;
    }
    if (nim === "") {
        setFieldError("nim", "Student ID (NIM) is required.");
        firstInvalid = firstInvalid || inputs.nim;
    } else if (!/^\d{1,7}$/.test(nim)) {
        setFieldError("nim", "NIM must be digits only, up to 7 digits.");
        firstInvalid = firstInvalid || inputs.nim;
    }

    // Validasi tiga nilai tugas (pesan dibedakan: kosong vs di luar rentang)
    ["task1", "task2", "task3"].forEach(function (key, index) {
        const raw = rawScores[index];
        if (raw.trim() === "") {
            setFieldError(key, "Assignment " + (index + 1) + " score is required.");
        } else if (!isValidScore(raw)) {
            setFieldError(key, "Enter a number between 0 and 100.");
        } else {
            return;
        }
        firstInvalid = firstInvalid || inputs[key];
    });

    if (firstInvalid) {
        showFeedback("Calculation failed. Please fix the highlighted fields.", "error");
        firstInvalid.focus();
        return;                              // berhenti jika ada error
    }

    // Hitung
    const scores = rawScores.map(Number);
    const average = calculateAverage(scores[0], scores[1], scores[2]);
    const result = determineGrade(average);

    // Tampilkan laporan (textContent aman dari XSS)
    document.querySelector("#reportName").textContent = name;
    document.querySelector("#reportNim").textContent = nim;
    document.querySelector("#reportAverage").textContent = average.toFixed(2);
    document.querySelector("#reportLetter").textContent = result.letter;
    document.querySelector("#reportPoint").textContent = result.point.toFixed(2);
    report.classList.remove("hidden");

    addHistory({ name: name, nim: nim, average: average, letter: result.letter, point: result.point });
    showFeedback("Calculation successful!", "success");
});

/* ===== Event: reset ===== */
form.addEventListener("reset", function () {
    clearErrors();
    clearFeedback();
    report.classList.add("hidden");
});

/* ===== Hapus riwayat ===== */
clearHistoryBtn.addEventListener("click", function () {
    historyList.replaceChildren();
    historyEmpty.classList.remove("hidden");
    clearHistoryBtn.classList.add("hidden");
});
