/* ========================================
   Maison Aurum — Main JavaScript
   Loader, Navbar, ScrollSpy, Ripple,
   Counters, Tabs, FAQ, Forms, Slider
   ======================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initScrollSpy();
  initRipple();
  initCounters();
  initMenuTabs();
  initFaq();
  initReservationForm();
  initContactForm();
  initNewsletterForm();
  initTestimonialSlider();
  initBackToTop();
  initYear();
});

/* ---------- Loader ---------- */
function initLoader() {
  const loader = document.getElementById("loader");
  const hide = () => loader.classList.add("hidden");

  window.addEventListener("load", () => setTimeout(hide, 700));
  // Fallback: site kabhi stuck na rahe
  setTimeout(hide, 4000);
}

/* ---------- Navbar (scroll + mobile drawer) ---------- */
function initNavbar() {
  const header = document.getElementById("header");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.classList.toggle("active", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Link click par menu band
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // Escape key se menu band
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      menu.classList.remove("open");
      toggle.classList.remove("active");
      document.body.style.overflow = "";
      toggle.focus();
    }
  });
}

/* ---------- Scroll Spy (active nav link) ---------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".navbar__link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Ripple Buttons ---------- */
function initRipple() {
  document.querySelectorAll(".ripple").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const span = document.createElement("span");
      span.className = "ripple-effect";
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(span);
      span.addEventListener("animationend", () => span.remove());
    });
  });
}

/* ---------- Counter Animation ---------- */
function initCounters() {
  const counters = document.querySelectorAll(".counter[data-target]");

  const animate = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ---------- Menu Tabs ---------- */
function initMenuTabs() {
  const tabs = document.querySelectorAll(".menu__tab");
  const panels = document.querySelectorAll(".menu__panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;

      tabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });

      panels.forEach((panel) => {
        const isTarget = panel.id === target;
        panel.hidden = !isTarget;
        if (isTarget) panel.classList.remove("active");
        // re-trigger animation
        void panel.offsetWidth;
        if (isTarget) panel.classList.add("active");
      });
    });
  });

  // Keyboard navigation (arrow keys)
  tabs.forEach((tab, index) => {
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (next) {
        e.preventDefault();
        next.focus();
        next.click();
      }
    });
  });
}

/* ---------- FAQ Accordion ---------- */
function initFaq() {
  const items = document.querySelectorAll(".faq__item");

  items.forEach((item) => {
    const btn = item.querySelector(".faq__question");
    const answer = item.querySelector(".faq__answer");

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      // Ek waqt mein sirf ek khula ho
      items.forEach((other) => {
        other.classList.remove("active");
        other.querySelector(".faq__question").setAttribute("aria-expanded", "false");
        other.querySelector(".faq__answer").hidden = true;
      });

      if (!isOpen) {
        item.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
}

/* ---------- Reservation Form ---------- */
function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const success = document.getElementById("resSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    const name = form.querySelector("#resName");
    const email = form.querySelector("#resEmail");
    const phone = form.querySelector("#resPhone");
    const date = form.querySelector("#resDate");
    const time = form.querySelector("#resTime");
    const guests = form.querySelector("#resGuests");

    // Date minimum: aaj
    const today = new Date().toISOString().split("T")[0];
    date.min = today;

    valid = validateField(name, /^[a-zA-Z\s'-]{2,}$/, "Please enter a valid name (min 2 letters).") && valid;
    valid = validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address.") && valid;
    valid = validateField(phone, /^[+\d][\d\s-]{7,}$/, "Please enter a valid phone number.") && valid;
    valid = validateField(date, /.+/, "Please choose a date.") && valid;
    valid = validateField(time, /.+/, "Please choose a time.") && valid;
    valid = validateField(guests, /.+/, "Please select number of guests.") && valid;

    if (date.value && date.value < today) {
      valid = false;
      showError(date, "Date cannot be in the past.");
    }

    if (valid) {
      success.hidden = false;
      form.reset();
      setTimeout(() => (success.hidden = true), 6000);
    }
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("contactSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    const name = form.querySelector("#contactName");
    const email = form.querySelector("#contactEmail");
    const subject = form.querySelector("#contactSubject");
    const message = form.querySelector("#contactMessage");

    valid = validateField(name, /^[a-zA-Z\s'-]{2,}$/, "Please enter your name.") && valid;
    valid = validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address.") && valid;
    valid = validateField(subject, /^.{3,}$/, "Subject must be at least 3 characters.") && valid;
    valid = validateField(message, /^.{10,}$/, "Message must be at least 10 characters.") && valid;

    if (valid) {
      success.hidden = false;
      form.reset();
      setTimeout(() => (success.hidden = true), 6000);
    }
  });
}

/* ---------- Newsletter Form ---------- */
function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  const input = document.getElementById("newsEmail");
  const error = document.getElementById("newsError");
  const success = document.getElementById("newsSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    error.textContent = "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      error.textContent = "Please enter a valid email address.";
      input.focus();
      return;
    }

    success.hidden = false;
    form.reset();
    setTimeout(() => (success.hidden = true), 6000);
  });
}

/* ---------- Shared Validation Helper ---------- */
function validateField(input, pattern, message) {
  const errorEl = input.closest(".form-group")?.querySelector(".form-error");
  const isValid = pattern.test(input.value.trim());

  if (!isValid) {
    input.style.borderColor = "var(--error)";
    if (errorEl) errorEl.textContent = message;
    return false;
  }

  input.style.borderColor = "";
  if (errorEl) errorEl.textContent = "";
  return true;
}

/* ---------- Testimonial Slider ---------- */
function initTestimonialSlider() {
  const track = document.querySelector(".testimonials__track");
  if (!track) return;

  const cards = track.querySelectorAll(".testimonial-card");
  const dotsWrap = document.getElementById("testDots");
  const prevBtn = document.getElementById("testPrev");
  const nextBtn = document.getElementById("testNext");

  let current = 0;

  // Dots banao
  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "testimonials__dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll(".testimonials__dot");

  const goTo = (index) => {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => card.classList.toggle("active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  };

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));

  // Auto-play (hover par pause)
  let timer = setInterval(() => goTo(current + 1), 6000);
  const slider = document.querySelector(".testimonials__slider");
  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", () => (timer = setInterval(() => goTo(current + 1), 6000)));

  // Keyboard: arrow left/right
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goTo(current + 1);
    if (e.key === "ArrowLeft") goTo(current - 1);
  });
}

/* ---------- Back to Top ---------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 600);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Footer Year ---------- */
function initYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}