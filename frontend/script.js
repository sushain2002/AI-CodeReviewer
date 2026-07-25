// =============================
// Select Elements
// =============================

const themeBtn = document.getElementById("themeBtn");
const reviewBtn = document.getElementById("reviewBtn");
const fileInput = document.getElementById("fileInput");

const code = document.getElementById("code");
const review = document.getElementById("review");

const loading = document.getElementById("loading");

// =============================
// Dark Mode
// =============================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }

});

// =============================
// Upload File
// =============================

fileInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {

        code.value = event.target.result;

    };

    reader.readAsText(file);

});

// =============================
// Review Code
// =============================

reviewBtn.addEventListener("click", reviewCode);

async function reviewCode() {

    const userCode = code.value.trim();
    const language = document.getElementById("language").value;

    if (userCode === "") {

        alert("Please paste some code.");

        return;
    }

    loading.style.display = "block";

    review.innerHTML = "";

    try {

        const response = await fetch("http://localhost:3000/review", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                language: language,
                code: userCode

            })

        });

        const data = await response.json();

        loading.style.display = "none";

        if (data.success) {

            review.innerHTML = marked.parse(data.review);

            hljs.highlightAll();

        } else {

            review.innerHTML = "Something went wrong.";

        }

    }

    catch (error) {

        loading.style.display = "none";

        review.innerHTML = "Cannot connect to backend.";

        console.log(error);

    }

}

// =============================
// Copy Review
// =============================

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {

    const text = review.innerText;

    if (text.trim() === "") {

        alert("Nothing to copy!");

        return;
    }

    navigator.clipboard.writeText(text);

    alert("Review copied successfully!");

});

// =============================
// Download PDF
// =============================

const pdfBtn = document.getElementById("pdfBtn");

pdfBtn.addEventListener("click", () => {

    const text = review.innerText;

    if (text.trim() === "") {

        alert("Nothing to download!");

        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    const lines = pdf.splitTextToSize(text, 180);

    pdf.text(lines, 10, 15);

    pdf.save("AI_Code_Review.pdf");

});