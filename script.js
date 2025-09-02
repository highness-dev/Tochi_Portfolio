// =====================
// Dark Mode Toggle
// =====================
const toggle = document.getElementById("darkModeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// =====================
// Smooth Scroll
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// =====================
// Typewriter Effect (Hero Section)
// =====================
const typewriter = document.querySelector(".hero-text p");
const typeText = typewriter.textContent;
typewriter.textContent = "";
let i = 0;
function typing() {
  if (i < typeText.length) {
    typewriter.textContent += typeText.charAt(i);
    i++;
    setTimeout(typing, 50);
  }
}
typing();

// =====================
// Scroll Fade-In Effect
// =====================
const faders = document.querySelectorAll(".container, .exp, .skill");
const appearOptions = { threshold: 0.2 };
const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);
faders.forEach(fader => { appearOnScroll.observe(fader); });

// =====================
// Skill Bar Animation
// =====================
const skillFills = document.querySelectorAll(".fill");
const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const percent = entry.target.getAttribute("data-percent");
      entry.target.style.width = percent + "%";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
skillFills.forEach(fill => skillObserver.observe(fill));

// =====================
// Button Ripple Effect
// =====================
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", function(e) {
    const circle = document.createElement("span");
    circle.classList.add("ripple");
    this.appendChild(circle);
    circle.style.left = e.clientX - this.offsetLeft + "px";
    circle.style.top = e.clientY - this.offsetTop + "px";
    setTimeout(() => circle.remove(), 600);
  });
});

// =====================
// Back to Top Visibility
// =====================
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) backToTop.classList.add("show");
  else backToTop.classList.remove("show");
});

// =====================
// Confetti on Page Load 🎉
// =====================
function launchConfetti() {
  const confettiCount = 100;
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 50%)`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}
window.addEventListener("load", launchConfetti);
