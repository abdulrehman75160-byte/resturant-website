/* ========================================
   Maison Aurum — Animations JavaScript
   Scroll Reveal, Typing, Parallax
   ======================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initTyping();
  initParallax();
  initSectionEntrance();
});

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
  );

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ---------- Section Entrance (stagger) ---------- */
function initSectionEntrance() {
  // Grid cards ko staggered delay dein
  document.querySelectorAll(".featured__grid, .chefs__grid, .why__grid, .offers__grid")
    .forEach((grid) => {
      const children = grid.children;
      for (let i = 0; i < children.length; i++) {
        const cls = ["delay-1", "delay-2", "delay-3", "delay-4"][i % 4];
        children[i].classList.add(cls);
      }
    });
}

/* ---------- Typing Effect ---------- */
function initTyping() {
  const el = document.querySelector("[data-typing]");
  if (!el) return;

  const text = el.dataset.typing;
  const speed = 70;   // typing speed (ms per char)
  const pause = 900;  // end pause

  let index = 0;

  const type = () => {
    if (index <= text.length) {
      el.textContent = text.slice(0, index);
      index++;
      setTimeout(type, speed);
    } else {
      // Complete hone ke baad caret blink hota rahega (CSS se)
      setTimeout(() => {
        // Loop optional: dobara type karna ho to comment hatao
        // index = 0; setTimeout(type, 600);
      }, pause);
    }
  };

  // Type tab shuru karein jab hero view mein aaye
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          type();
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  observer.observe(el);
}

/* ---------- Parallax Hero Background ---------- */
function initParallax() {
  const bg = document.querySelector("[data-parallax]");
  if (!bg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    bg.style.transform = `translateY(${y * 0.35}px)`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}