// Mobile menu toggle
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  navLinks.style.display = navLinks.classList.contains("active") ? "flex" : "none";
});

// Dark mode toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Contact form handler
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thanks for reaching out! We'll get back to you soon.");
  this.reset();
});

// Buy Now buttons
document.querySelectorAll(".product-card .btn").forEach(button => {
  button.addEventListener("click", () => {
    alert("Thank you for your interest! Checkout coming soon.");
  });
});