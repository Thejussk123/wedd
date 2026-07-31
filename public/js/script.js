// ============================================================
// Nisha Fathima & Sinan Muhammad — Invitation front-end logic
// ============================================================

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // ---------- Falling petals ----------
  function initPetals() {
    var field = document.getElementById("petal-field");
    if (!field || prefersReducedMotion) return;

    var colors = ["gold", "wine", "emerald"];
    var count = window.innerWidth < 600 ? 14 : 24;

    for (var i = 0; i < count; i++) {
      var petal = document.createElement("span");
      petal.className = "petal " + colors[i % colors.length];

      var size = 6 + Math.random() * 8;
      var left = Math.random() * 100;
      var fallDuration = 10 + Math.random() * 12;
      var swayDuration = 3 + Math.random() * 3;
      var delay = Math.random() * 18;

      petal.style.left = left + "vw";
      petal.style.width = size + "px";
      petal.style.height = size + "px";
      petal.style.animationDuration = fallDuration + "s, " + swayDuration + "s";
      petal.style.animationDelay = "-" + delay + "s, -" + (delay % swayDuration) + "s";

      field.appendChild(petal);
    }
  }

  // ---------- Scroll reveal ----------
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      items.forEach(function (el) {
        el.classList.add("in-view");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---------- Card tilt ----------
  function initTilt() {
    if (prefersReducedMotion || window.matchMedia("(hover: none)").matches) {
      return;
    }
    var cards = document.querySelectorAll("[data-tilt]");
    cards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          "perspective(600px) rotateY(" + (x * 8) + "deg) rotateX(" + (y * -8) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  // ---------- Countdown ----------
  var WEDDING_DATE = new Date("2032-03-28T16:00:00");

  var elDays = document.getElementById("cd-days");
  var elHours = document.getElementById("cd-hours");
  var elMins = document.getElementById("cd-mins");
  var elSecs = document.getElementById("cd-secs");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function setValue(el, value) {
    if (!el) return;
    if (el.textContent !== value) {
      el.textContent = value;
      if (!prefersReducedMotion) {
        el.classList.remove("tick");
        // force reflow so the animation can restart
        void el.offsetWidth;
        el.classList.add("tick");
      }
    }
  }

  function updateCountdown() {
    var now = new Date();
    var diff = WEDDING_DATE - now;

    if (diff <= 0) {
      setValue(elDays, "00");
      setValue(elHours, "00");
      setValue(elMins, "00");
      setValue(elSecs, "00");
      return;
    }

    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var mins = Math.floor((totalSeconds % 3600) / 60);
    var secs = totalSeconds % 60;

    setValue(elDays, pad(days));
    setValue(elHours, pad(hours));
    setValue(elMins, pad(mins));
    setValue(elSecs, pad(secs));
  }

  if (elDays) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ---------- RSVP submission ----------
  var form = document.getElementById("rsvp-form");
  var status = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var submitBtn = form.querySelector(".submit-btn");
      var formData = new FormData(form);
      var payload = {
        name: formData.get("name"),
        guests: formData.get("guests"),
        attending: formData.get("attending"),
        message: formData.get("message"),
      };

      submitBtn.disabled = true;
      status.textContent = "Sending your response...";

      fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          return res.json();
        })
        .then(function () {
          status.textContent =
            payload.attending === "yes"
              ? "Jazakumullahu khairan — we can't wait to celebrate with you!"
              : "Thank you for letting us know. You'll be in our duas.";
          form.reset();
        })
        .catch(function () {
          status.textContent =
            "Something went wrong sending your RSVP. Please try again.";
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
    });
  }

  // ---------- init ----------
  initPetals();
  initReveal();
  initTilt();
})();