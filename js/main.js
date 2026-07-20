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

/* ==========================================================================
   Booking form → Notion
   --------------------------------------------------------------------------
   The form posts to a serverless endpoint that writes the booking into a
   Notion database (see /netlify/functions/booking.js and README.md).

   Set BOOKING_ENDPOINT below to wherever you deploy the function:
     • Vercel            : "/api/booking"            (current)
     • Netlify Functions : "/.netlify/functions/booking"
   ========================================================================== */
const BOOKING_ENDPOINT = "/api/booking";

(function () {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const submit = form.querySelector('button[type="submit"]');
  const submitLabel = submit ? submit.textContent : "";

  function setStatus(type, msg) {
    if (!status) return;
    status.className = "form-status show " + type;
    status.textContent = msg;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    if (submit) {
      submit.disabled = true;
      submit.textContent = "Sending…";
    }
    setStatus("loading", "Sending your booking request…");

    try {
      const res = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed (" + res.status + ")");

      setStatus(
        "success",
        "✓ Thanks " +
          (data.name ? data.name.split(" ")[0] : "") +
          "! Your session request has been received. AJ or Zain will confirm your booking by email or phone within 24 hours."
      );
      form.reset();
    } catch (err) {
      setStatus(
        "error",
        "Sorry — we couldn't submit the form automatically. Please email us at azfootballdevoplment@gmail.com or call 07983 883809 and we'll get you booked in."
      );
      console.error(err);
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = submitLabel;
      }
    }
  });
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
