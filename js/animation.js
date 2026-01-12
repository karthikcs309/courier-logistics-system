document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined") return;

  // Floating boxes background
  const container = document.getElementById("floating-boxes");
  if (container) {
    const count = 12;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "pointer-events-none absolute rounded-2xl border border-emerald-400/10 bg-emerald-400/5";
      const size = 40 + Math.random() * 60;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${Math.random() * 100}%`;
      el.style.top = `${Math.random() * 100}%`;
      container.appendChild(el);

      gsap.to(el, {
        y: () => -40 - Math.random() * 40,
        x: () => -20 + Math.random() * 40,
        duration: 6 + Math.random() * 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 4,
      });
    }
  }

  // Hero truck animation along road
  const truck = document.getElementById("hero-truck");
  if (truck) {
    gsap.to(truck, {
      xPercent: 220,
      duration: 5,
      repeat: -1,
      ease: "power1.inOut",
      yoyo: true,
    });
  }

  // Slight parallax on hero section using ScrollTrigger
  if (gsap.ScrollTrigger) {
    gsap.utils.toArray("[data-aos]").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });
  }
});
