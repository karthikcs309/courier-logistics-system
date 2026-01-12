document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.getElementById("recent-shipments-body");

  if (!tbody) return;

  let list = [];
  try {
    const raw = localStorage.getItem("cx_bookings");
    list = raw ? JSON.parse(raw) : [];
  } catch {
    list = [];
  }

  tbody.innerHTML = "";

  if (!list.length) {
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td class="py-1 text-[11px] text-slate-400" colspan="4">No demo bookings yet. Use "Book new shipment" to create one.</td>';
    tbody.appendChild(tr);
    return;
  }

  const recent = [...list].slice(-3).reverse();

  recent.forEach((b) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="py-1">${b.id}</td>
      <td>${b.from || "-"} → ${b.to || "-"}</td>
      <td class="text-emerald-400">${b.status || "Booked"}</td>
      <td>₹${(b.price || 0).toLocaleString("en-IN")}</td>
    `;
    tbody.appendChild(tr);
  });
});
