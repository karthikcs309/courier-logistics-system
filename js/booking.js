document.addEventListener("DOMContentLoaded", () => {
  const weight = document.getElementById("book-weight");
  const distance = document.getElementById("book-distance");
  const speed = document.getElementById("book-speed");
  const priceBtn = document.getElementById("price-btn");
  const priceOut = document.getElementById("price-output");
  const submitBtn = document.getElementById("book-submit");

  function estimatePrice() {
    const w = parseFloat(weight?.value || "") || 1;
    const d = parseFloat(distance?.value || "") || 10;
    const tier = speed?.value === "express" ? 1.4 : 1.0;
    const price = Math.round(w * d * 0.8 * tier);
    if (priceOut) {
      priceOut.textContent = "Estimated price: ₹" + price.toLocaleString("en-IN");
    }
    return price;
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem("cx_bookings");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem("cx_bookings", JSON.stringify(list));
    } catch {
      // ignore
    }
  }

  function createBooking() {
    const fromInput = document.getElementById("book-from");
    const toInput = document.getElementById("book-to");

    const from = fromInput && "value" in fromInput ? fromInput.value.trim() : "";
    const to = toInput && "value" in toInput ? toInput.value.trim() : "";
    const w = parseFloat(weight && "value" in weight ? weight.value : "") || 1;
    const d = parseFloat(distance && "value" in distance ? distance.value : "") || 10;
    const spd = speed && "value" in speed ? speed.value : "standard";
    const price = estimatePrice();

    const id = "CX-" + Math.floor(700000 + Math.random() * 299999);
    const booking = {
      id,
      from,
      to,
      weight: w,
      distance: d,
      speed: spd,
      price,
      status: "Booked",
      createdAt: new Date().toISOString(),
    };

    const list = loadBookings();
    list.push(booking);
    saveBookings(list);
    return booking;
  }

  if (priceBtn) {
    priceBtn.addEventListener("click", estimatePrice);
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const booking = createBooking();
      alert(
        "Booking created (demo).\n\nTracking ID: " +
          booking.id +
          "\nFrom: " +
          booking.from +
          "\nTo: " +
          booking.to +
          "\n\nYou can now view it in your customer dashboard and track it by ID."
      );
      window.location.href = "dashboard/user.html";
    });
  }
});
