(function () {
  "use strict";

  // ---- Sticky nav background on scroll ----
  var nav = document.getElementById("siteNav");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("is-scrolled", y > 40);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---- Mobile menu toggle ----
  var navToggle = document.getElementById("navToggle");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("mobile-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close mobile menu when a link is tapped
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("mobile-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- Scroll reveal ----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // ---- Footer year ----
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Trip brief form -> mailto handoff ----
  var form = document.getElementById("tripForm");
  var formMsg = document.getElementById("formMsg");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("fName").value.trim();
      var email = document.getElementById("fEmail").value.trim();
      var phone = document.getElementById("fPhone").value.trim();
      var service = document.getElementById("fService").value;
      var date = document.getElementById("fDate").value;
      var message = document.getElementById("fMsg").value.trim();

      if (!name || !email || !message) {
        if (formMsg) {
          formMsg.textContent = "Please fill in your name, email and trip details before sending.";
          formMsg.className = "form-msg show";
        }
        return;
      }

      var subject = "Travel brief from " + name + " — " + service;
      var bodyLines = [
        "Name: " + name,
        "Email: " + email,
        "Phone: " + (phone || "—"),
        "Service needed: " + service,
        "Preferred travel date: " + (date || "—"),
        "",
        "Trip details:",
        message,
      ];

      var mailto =
        "mailto:bantuglobalexperience@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(bodyLines.join("\n"));

      window.location.href = mailto;

      if (formMsg) {
        formMsg.textContent = "Opening your email app with this brief pre‑filled — just hit send.";
        formMsg.className = "form-msg show ok";
      }
    });
  }
})();
