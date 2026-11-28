const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const themeButton = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const savedTheme = localStorage.getItem("simran-portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.dataset.theme = savedTheme;
}

const syncThemeButton = () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  themeButton?.setAttribute("aria-pressed", String(isDark));
  themeButton?.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
};

syncThemeButton();

const customCursor = document.querySelector(".custom-cursor");
if (customCursor && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    customCursor.style.setProperty("--cursor-x", `${event.clientX}px`);
    customCursor.style.setProperty("--cursor-y", `${event.clientY}px`);
    customCursor.classList.add("is-visible");
  });

  document.addEventListener("pointerover", (event) => {
    customCursor.classList.toggle("is-hovering", Boolean(event.target.closest("a, button, [role='button']")));
  });

  document.documentElement.addEventListener("pointerleave", () => {
    customCursor.classList.remove("is-visible", "is-hovering");
  });
  document.documentElement.addEventListener("pointerenter", () => customCursor.classList.add("is-visible"));
}

themeButton?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("simran-portfolio-theme", nextTheme);
  syncThemeButton();
});

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  mainNav?.classList.toggle("is-open", open);
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  });
});

const timelineRows = [...document.querySelectorAll(".timeline-row")];
const timeline = document.querySelector(".timeline-rows");
const revealElements = [
  ...document.querySelectorAll(".timeline-card, .project-card, .section-heading-row, .contact-main, .contact-columns, .footer-name, .footer-bottom"),
];

if ("IntersectionObserver" in window) {
  const rowObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        timelineRows.forEach((row) => row.classList.toggle("is-active", row === entry.target));
        const step = timelineRows.indexOf(entry.target);
        timeline?.style.setProperty("--timeline-progress", `${((step + 0.5) / timelineRows.length) * 100}%`);
      });
    },
    { rootMargin: "-38% 0px -48% 0px", threshold: 0 },
  );
  timelineRows.forEach((row) => rowObserver.observe(row));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );
  revealElements.forEach((element) => {
    element.setAttribute("data-reveal", "");
    revealObserver.observe(element);
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

function launchOpeningConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const colors = ["#94a5ff", "#e9c77b", "#8ec8b4", "#e79c8d", "#d5b9ed"];
  const count = 30;
  const bursts = [];

  for (const side of ["left", "right"]) {
    const burst = document.createElement("div");
    burst.className = `celebration-burst from-${side}`;
    burst.setAttribute("aria-hidden", "true");

    for (let index = 0; index < count; index += 1) {
      const startAngle = side === "right" ? 120 : -60;
      const angle = (startAngle + (index / (count - 1)) * 120) * (Math.PI / 180);
      const distance = 90 + ((index * 37) % 105);
      const particle = document.createElement("span");
      particle.className = `celebration-particle ${index % 4 === 0 ? "is-dot" : index % 3 === 0 ? "is-ribbon" : ""}`;
      particle.style.setProperty("--particle-color", colors[index % colors.length]);
      particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
      particle.style.setProperty("--particle-turn", `${(index % 2 ? 1 : -1) * (100 + index * 11)}deg`);
      particle.style.setProperty("--particle-delay", `${(index % 5) * 18}ms`);
      burst.append(particle);
    }

    document.body.append(burst);
    bursts.push(burst);
  }

  window.setTimeout(() => bursts.forEach((burst) => burst.remove()), 1650);
}

launchOpeningConfetti();
