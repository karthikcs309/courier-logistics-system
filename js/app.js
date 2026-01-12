document.addEventListener("DOMContentLoaded", () => {
  // Init AOS if available
  if (window.AOS) {
    AOS.init({
      duration: 700,
      once: true,
      easing: "ease-out-cubic",
      offset: 80,
    });
  }

  // Hide loader after a short delay
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      loader.style.pointerEvents = "none";
      setTimeout(() => loader.remove(), 400);
    }, 900);
  }

  // Navbar shrink on scroll
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      const y = window.scrollY || window.pageYOffset;
      if (y > 10) {
        navbar.classList.add("shadow-lg", "h-14");
      } else {
        navbar.classList.remove("shadow-lg", "h-14");
      }
    });
  }
});
