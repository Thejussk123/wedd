// ============================================================
// Nisha Fathima & Sinan Muhammad — Invitation front-end logic
// ============================================================

(function () {
  "use strict";

  // ---------- Countdown ----------
  var WEDDING_DATE = new Date("2032-03-28T16:00:00");

  var elDays = document.getElementById("cd-days");
  var elHours = document.getElementById("cd-hours");
  var elMins = document.getElementById("cd-mins");
  var elSecs = document.getElementById("cd-secs");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    var now = new Date();
    var diff = WEDDING_DATE - now;

    if (diff <= 0) {
      elDays.textContent = "00";
      elHours.textContent = "00";
      elMins.textContent = "00";
      elSecs.textContent = "00";
      return;
    }

    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var mins = Math.floor((totalSeconds % 3600) / 60);
    var secs = totalSeconds % 60;

    elDays.textContent = pad(days);
    elHours.textContent = pad(hours);
    elMins.textContent = pad(mins);
    elSecs.textContent = pad(secs);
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
})();
