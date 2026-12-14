
"use strict";

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

// Dynamic copyright year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Close mobile menu when Escape is pressed
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav && menuButton) {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }
});


// Subtle cyber pointer tracking (desktop mouse only).
// Uses delegated events and CSS variables; no libraries or animation loop.
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (finePointer.matches) {
  let lastMove = 0;

  document.addEventListener("pointermove", event => {
    const now = performance.now();
    if (now - lastMove < 24) return;
    lastMove = now;

    document.documentElement.style.setProperty("--pointer-x", event.clientX + "px");
    document.documentElement.style.setProperty("--pointer-y", event.clientY + "px");
    document.documentElement.style.setProperty("--pointer-active", "1");

    const card = event.target.closest(
      ".expertise-card, .project-card, .research-card, .credential"
    );
    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
      card.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
    }

    const visual = event.target.closest(".hero-visual");
    if (visual) {
      const rect = visual.getBoundingClientRect();
      visual.style.setProperty("--scan-x", (event.clientX - rect.left) + "px");
      visual.style.setProperty("--scan-y", (event.clientY - rect.top) + "px");
    }
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    document.documentElement.style.setProperty("--pointer-active", "0");
  });
}
