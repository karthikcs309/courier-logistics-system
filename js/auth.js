document.addEventListener("DOMContentLoaded", () => {
  const cardInner = document.getElementById("auth-card-inner");
  const toSignup = document.getElementById("to-signup");
  const toLogin = document.getElementById("to-login");
  const authCard = document.getElementById("auth-card");

  if (toSignup && cardInner) {
    toSignup.addEventListener("click", () => {
      cardInner.classList.add("is-flipped");
    });
  }

  if (toLogin && cardInner) {
    toLogin.addEventListener("click", () => {
      cardInner.classList.remove("is-flipped");
    });
  }

  // Demo credentials per role
  const demoCreds = {
    user: {
      email: "customer.demo@courierx.com",
      password: "Customer@123",
      redirect: "dashboard/user.html",
    },
    admin: {
      email: "admin.demo@courierx.com",
      password: "Admin@123",
      redirect: "dashboard/admin.html",
    },
    staff: {
      email: "staff.demo@courierx.com",
      password: "Staff@123",
      redirect: "dashboard/staff.html",
    },
  };

  // Role pill toggle visuals + track current role on card (visual only)
  document.querySelectorAll(".role-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const parent = pill.parentElement;
      if (!parent) return;
      parent.querySelectorAll(".role-pill").forEach((p) => p.classList.remove("role-pill-active"));
      pill.classList.add("role-pill-active");

      const role = pill.getAttribute("data-role");
      if (authCard && role) {
        authCard.setAttribute("data-current-role", role);
      }
    });
  });

  // Handle login submission for demo flow
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const emailInput = document.getElementById("login-email");
      const passwordInput = document.getElementById("login-password");

      const email = emailInput && "value" in emailInput ? emailInput.value.trim() : "";
      const password = passwordInput && "value" in passwordInput ? passwordInput.value : "";

      let matched = false;
      Object.keys(demoCreds).forEach((roleKey) => {
        const cfg = demoCreds[roleKey];
        if (!matched && email === cfg.email && password === cfg.password) {
          matched = true;
          window.location.href = cfg.redirect;
        }
      });

      if (!matched) {
        alert("Invalid demo credentials.\n\nTry:\n" +
          "User: customer.demo@courierx.com / Customer@123\n" +
          "Admin: admin.demo@courierx.com / Admin@123\n" +
          "Staff: staff.demo@courierx.com / Staff@123");
      }
    });
  }
});
