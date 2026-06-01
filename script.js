const navbar = document.getElementById("navbar");
const mobileTrigger = document.getElementById("mobileTrigger");
const navMenu = document.getElementById("navMenu");
const menuIcon = document.getElementById("menuIcon");

// 1. Scroll logic: Smooth background transition
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// 2. Hamburger Logic: Toggling the 'active' class
mobileTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  navMenu.classList.toggle("active");

  // Update Icon with simple check
  if (navMenu.classList.contains("active")) {
    menuIcon.classList.replace("ph-list", "ph-x");
  } else {
    menuIcon.classList.replace("ph-x", "ph-list");
  }
});

// 3. Click outside to close (Crucial for mobile UX)
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !mobileTrigger.contains(e.target)) {
    navMenu.classList.remove("active");
    menuIcon.classList.replace("ph-x", "ph-list");
  }
});

// 4. Auto-close when clicking a link
document.querySelectorAll(".nav-item a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuIcon.classList.replace("ph-x", "ph-list");
  });
});
