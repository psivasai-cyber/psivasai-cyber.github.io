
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


// Cyber mouse tracking and targeting reticle (desktop mouse only).
// Pointer effects are event-driven; no animation loop or external libraries.
const desktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (desktopPointer.matches) {
  const cursor = document.createElement("div");
  cursor.id = "cyber-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = '<span class="cursor-cross cursor-cross-x"></span><span class="cursor-cross cursor-cross-y"></span><span class="cursor-core"></span>';
  document.body.appendChild(cursor);
  document.body.classList.add("cyber-pointer-enabled");

  const trackedCards = ".expertise-card, .project-card, .research-card, .credential";
  let activeCard = null;
  let pointerVisible = false;

  document.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;

    cursor.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0) translate(-50%,-50%)";
    if (!pointerVisible) {
      cursor.classList.add("is-visible");
      pointerVisible = true;
    }

    document.documentElement.style.setProperty("--pointer-x", event.clientX + "px");
    document.documentElement.style.setProperty("--pointer-y", event.clientY + "px");
    document.documentElement.style.setProperty("--pointer-active", "1");

    const target = event.target instanceof Element ? event.target : null;
    const card = target ? target.closest(trackedCards) : null;

    if (activeCard && activeCard !== card) activeCard.classList.remove("is-mouse-over");
    activeCard = card;

    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
      card.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
      card.classList.add("is-mouse-over");
    }

    const visual = target ? target.closest(".hero-visual") : null;
    if (visual) {
      const rect = visual.getBoundingClientRect();
      visual.style.setProperty("--scan-x", (event.clientX - rect.left) + "px");
      visual.style.setProperty("--scan-y", (event.clientY - rect.top) + "px");
      visual.classList.add("is-mouse-over");
    } else {
      document.querySelector(".hero-visual.is-mouse-over")?.classList.remove("is-mouse-over");
    }

    const interactive = target && target.closest("a, button, .expertise-card, .project-card, .research-card, .credential");
    cursor.classList.toggle("is-over", Boolean(interactive));
  }, { passive: true });

  document.addEventListener("pointerdown", () => cursor.classList.add("is-clicking"), { passive: true });
  document.addEventListener("pointerup", () => cursor.classList.remove("is-clicking"), { passive: true });

  document.addEventListener("pointerleave", event => {
    if (event.pointerType !== "mouse") return;
    cursor.classList.remove("is-visible", "is-over", "is-clicking");
    document.documentElement.style.setProperty("--pointer-active", "0");
    if (activeCard) activeCard.classList.remove("is-mouse-over");
    activeCard = null;
    document.querySelector(".hero-visual.is-mouse-over")?.classList.remove("is-mouse-over");
    pointerVisible = false;
  });
}
