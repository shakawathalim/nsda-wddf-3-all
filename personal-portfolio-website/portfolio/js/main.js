/* Nafis Ahmed - Personal Portfolio
   External JavaScript (vanilla). Every page still works without it:
   all content is in the HTML, and this file only adds enhancements. */
(function () {
  "use strict";

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };

  /* ---------- Live date and time in the footer ---------- */
  function updateClock() {
    var el = $("#liveDateTime");
    if (!el) { return; }
    var now = new Date();
    el.textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
      ", " + now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }
  updateClock();
  setInterval(updateClock, 1000);

  var yearEl = $("#year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- Certificate search (Portfolio page) ---------- */
  var search = $("#certSearch");
  if (search) {
    var cards = $$("[data-cert]");
    var none = $("#certNone");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var match = !q || card.getAttribute("data-cert").toLowerCase().indexOf(q) > -1;
        card.classList.toggle("hidden-by-search", !match);
        if (match) { visible += 1; }
      });
      if (none) { none.classList.toggle("d-none", visible > 0); }
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = $("#contactForm");
  if (!form) { return; }
  form.noValidate = true;   // JavaScript takes over from the browser's default bubbles

  var rules = {
    name: {
      test: function (v) { return /^[A-Za-z][A-Za-z .'-]{2,59}$/.test(v); },
      msg: "Enter your full name using letters only (3 to 60 characters)."
    },
    email: {
      test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
      msg: "Enter a valid email address, for example name@example.com."
    },
    phone: {
      test: function (v) { return /^(?:\+?88)?01[3-9][0-9]{8}$/.test(v.replace(/[\s-]/g, "")); },
      msg: "Enter a valid Bangladeshi mobile number, for example 01712345678."
    },
    address: {
      test: function (v) { return v.length >= 8 && v.length <= 160; },
      msg: "Enter your address (8 to 160 characters)."
    },
    message: {
      test: function (v) { return v.length >= 15 && v.length <= 1000; },
      msg: "Write a message of 15 to 1000 characters."
    }
  };

  function check(field) {
    var rule = rules[field.name];
    var error = $("#" + field.id + "Error");
    var ok = rule.test(field.value.trim());
    field.classList.toggle("is-invalid", !ok);
    field.classList.toggle("is-valid", ok);
    field.setAttribute("aria-invalid", ok ? "false" : "true");
    if (error) { error.textContent = ok ? "" : rule.msg; }
    return ok;
  }

  var fields = $$("input[name], textarea[name]", form).filter(function (f) { return rules[f.name]; });
  fields.forEach(function (field) {
    field.addEventListener("blur", function () { check(field); });
    field.addEventListener("input", function () { if (field.classList.contains("is-invalid")) { check(field); } });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstBad = null;
    fields.forEach(function (field) { if (!check(field) && !firstBad) { firstBad = field; } });
    var alertBox = $("#formAlert");
    if (firstBad) {
      firstBad.focus();
      if (alertBox) {
        alertBox.className = "alert alert-danger mt-3";
        alertBox.textContent = "Please fix the highlighted fields and try again.";
      }
      return;
    }
    if (alertBox) {
      alertBox.className = "alert alert-success mt-3";
      alertBox.textContent = "Thank you, " + $("#name").value.trim() + ". Your message was validated and is ready to send. Connect a mail script on the server to deliver it.";
    }
    form.reset();
    fields.forEach(function (f) { f.classList.remove("is-valid", "is-invalid"); f.removeAttribute("aria-invalid"); });
  });
})();
