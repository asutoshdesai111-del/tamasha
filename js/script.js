(function () {
  "use strict";

  // Navbar: solid background after scrolling
  var navbar = document.getElementById("navbar");
  if (navbar) {
    var onScroll = function () {
      navbar.classList.toggle("navbar--solid", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Navbar: mobile menu toggle
  var navToggle = document.getElementById("navToggle");
  if (navbar && navToggle) {
    navToggle.addEventListener("click", function () {
      var isOpen = navbar.classList.toggle("navbar--open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".navbar__links a").forEach(function (link) {
      link.addEventListener("click", function () {
        navbar.classList.remove("navbar--open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // FAQ accordion
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var question = item.querySelector(".faq-item__question");
    var icon = item.querySelector(".faq-item__icon");

    question.addEventListener("click", function () {
      var willOpen = !item.classList.contains("faq-item--open");

      faqItems.forEach(function (other) {
        other.classList.remove("faq-item--open");
        other.querySelector(".faq-item__question").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-item__icon").textContent = "+";
      });

      if (willOpen) {
        item.classList.add("faq-item--open");
        question.setAttribute("aria-expanded", "true");
        icon.textContent = "−";
      }
    });
  });

  // Email capture forms (Hero + Closing CTA) — no backend, just a friendly acknowledgement
  document.querySelectorAll("[data-email-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var input = form.querySelector('input[type="email"]');
      var button = form.querySelector('button[type="submit"]');
      if (!input || !input.value || !button) return;

      var originalLabel = button.textContent;
      button.textContent = "Thanks — check your inbox!";
      button.disabled = true;

      window.setTimeout(function () {
        button.textContent = originalLabel;
        button.disabled = false;
        form.reset();
      }, 2500);
    });
  });

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
