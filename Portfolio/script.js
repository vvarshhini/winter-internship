const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector(".theme-icon");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const savedTheme = localStorage.getItem("portfolio-theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

function setTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  const isLight = theme === "light";
  themeIcon.textContent = isLight ? "☾" : "☀";
  themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  localStorage.setItem("portfolio-theme", theme);
}

setTheme(savedTheme || (prefersLight ? "light" : "dark"));

themeBtn.addEventListener("click", () => {
  setTheme(document.body.classList.contains("light") ? "dark" : "light");
});

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    formMessage.textContent = "Please complete all fields.";
    formMessage.className = "error";
    return;
  }

  if (!email.checkValidity()) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.className = "error";
    return;
  }

  formMessage.textContent = `Thank you, ${name.value.trim()}! Your message is ready to send.`;
  formMessage.className = "success";
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
