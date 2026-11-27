// ==============================
// ROYAL CUTS - APPOINTMENT SYSTEM
// ==============================

const appointmentForm = document.querySelector(".appointment-form");

const dateInput = document.querySelector("#date");

// Set minimum appointment date to today

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;


// ==============================
// FORM SUBMISSION
// ==============================

appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const service = document.querySelector("#service").value;
    const date = dateInput.value;

    if (!name || !email || !phone || !service || !date) {
        alert("Please complete all required fields.");
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const currentDate = new Date();

    currentDate.setHours(0, 0, 0, 0);

    if (selectedDate < currentDate) {
        alert("Please select a valid future date.");
        return;
    }

    alert(
        `Thank you, ${name}!\n\n` +
        `Your appointment request has been received.\n\n` +
        `Service: ${service}\n` +
        `Date: ${date}\n\n` +
        `Royal Cuts appreciates your trust!`
    );

    appointmentForm.reset();

});

// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});