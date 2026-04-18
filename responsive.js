// SECTION: Navigation toggle for mobile
const navToggle = document.querySelector(".nav__toggle");
const navList = document.querySelector(".nav__list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// SECTION: Animate skill meters when they are visible
function animateSkillMeters() {
  const meters = document.querySelectorAll(".skill-meter");
  meters.forEach((meter) => {
    const level = meter.getAttribute("data-skill-level");
    const bar = meter.querySelector(".skill-meter__bar");
    if (!bar || !level) return;
    bar.style.width = level + "%";
  });
}

// Trigger skill animation on load
window.addEventListener("load", animateSkillMeters);

// SECTION: Footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
