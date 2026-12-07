document.documentElement.classList.add("js-enabled");

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-menu");
const menuLinks = menu.querySelectorAll("a");

function setMenuOpen(isOpen) {
  const isMobileMenu = window.matchMedia("(max-width: 680px)").matches;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menu.classList.toggle("is-open", isOpen);
  menu.inert = isMobileMenu && !isOpen;
  menu.setAttribute("aria-hidden", String(isMobileMenu && !isOpen));
  document.body.classList.toggle("menu-open", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 680 && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
  } else if (menuButton.getAttribute("aria-expanded") !== "true") {
    setMenuOpen(false);
  }
});

setMenuOpen(false);
document.querySelector("#current-year").textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll('.nav-links a[href^="#"]');
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealTargets = document.querySelectorAll(".section-heading, .about-lead, .about-card, .skill-card, .timeline-item, .education-card, .experience-card, .project-card");
  revealTargets.forEach((target) => target.classList.add("reveal"));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((target) => revealObserver.observe(target));
}
