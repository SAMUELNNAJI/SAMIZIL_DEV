/* ══════════════════════════════
   CUSTOM CURSOR
══════════════════════════════ */
const cursorRing = document.querySelector(".cursor-ring");
const cursorDot = document.querySelector(".cursor-dot");

window.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  cursorDot.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
  cursorRing.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
});

// Grow ring on interactive elements
document
  .querySelectorAll('a, button, [role="button"], .card-tag, .skill-pill')
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursorRing.style.width = "52px";
      cursorRing.style.height = "52px";
      cursorRing.style.backgroundColor = "rgba(232,25,44,0.08)";
    });
    el.addEventListener("mouseleave", () => {
      cursorRing.style.width = "32px";
      cursorRing.style.height = "32px";
      cursorRing.style.backgroundColor = "transparent";
    });
  });

/* ══════════════════════════════
   HEADER — darken on scroll
══════════════════════════════ */
const header = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "rgba(10,0,5,0.97)";
    header.style.borderBottomColor = "rgba(255,255,255,0.05)";
  } else {
    header.style.background = "rgba(10,0,5,0.80)";
    header.style.borderBottomColor = "rgba(255,255,255,0.08)";
  }
});

/* ══════════════════════════════
   SCROLL REVEAL
══════════════════════════════ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));
