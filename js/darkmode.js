/* ========================================
   Maison Aurum — Dark Mode
   localStorage persistence + system preference
   ======================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initDarkMode();
});

function initDarkMode() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  const STORAGE_KEY = "maison-aurum-theme";

  const getSaved = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };

  const getSystem = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    toggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    toggle.title = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;
  };

  // Pehli load par: saved > system > light
  const initial = getSaved() || getSystem() || "light";
  applyTheme(initial);

  toggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch { /* private mode mein silently ignore */ }
  });

  // System theme change par (agar user ne manually choose nahi kiya)
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!getSaved()) applyTheme(e.matches ? "dark" : "light");
  });
}