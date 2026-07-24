/* ==========================================================================
   AZ Football Development — shared behaviour
   ========================================================================== */

/* ------- Mobile nav toggle ------- */
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
    })
  );
})();

/* ------- Scroll reveal ------- */
(function () {
  const items = document.querySelectorAll(".reveal");
  if (!items.length || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
})();

/* ------- Footer year ------- */
(function () {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

/* ------- Contact form (mailto fallback) ------- */
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("contact-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    const subject = encodeURIComponent("Website enquiry from " + (d.name || "visitor"));
    const body = encodeURIComponent(
      "Name: " + (d.name || "") +
      "\nEmail: " + (d.email || "") +
      "\nPhone: " + (d.phone || "") +
      "\n\n" + (d.message || "")
    );
    window.location.href =
      "mailto:azfootballdevoplment@gmail.com?subject=" + subject + "&body=" + body;
    if (status) {
      status.className = "form-status show success";
      status.textContent = "Opening your email app… if nothing happens, email us directly at azfootballdevoplment@gmail.com";
    }
  });
})();
