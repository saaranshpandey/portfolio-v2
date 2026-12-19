function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
  }

// Show the back-to-top button once the visitor scrolls past the first screen
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > window.innerHeight * 0.8);
});

// iOS Safari only applies :active (the tap flash) when a touch listener exists
document.addEventListener("touchstart", () => {}, { passive: true });
