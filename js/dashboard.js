document.addEventListener("DOMContentLoaded", () => {
  // Admin dashboard: simple tab-like section switching
  const adminNavLinks = document.querySelectorAll("[data-admin-section]");
  const adminSections = document.querySelectorAll("[data-admin-panel]");

  if (adminNavLinks.length && adminSections.length) {
    adminNavLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.getAttribute("data-admin-section");
        if (!target) return;

        adminNavLinks.forEach((l) => l.classList.remove("bg-slate-900", "text-emerald-400", "border-l-2", "border-emerald-400"));
        link.classList.add("bg-slate-900", "text-emerald-400", "border-l-2", "border-emerald-400");

        adminSections.forEach((sec) => {
          const id = sec.getAttribute("data-admin-panel");
          sec.style.display = id === target ? "block" : "none";
        });
      });
    });
  }

  // Customer dashboard: fake invoice downloads
  document.querySelectorAll("[data-invoice-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-invoice-id") || "";
      alert("This would download invoice for " + id + " in a full build.");
    });
  });
});
