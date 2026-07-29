const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = nav ? [...nav.querySelectorAll("a")] : [];
const whatsappDrawer = document.querySelector("[data-whatsapp-drawer]");
const whatsappToggles = [...document.querySelectorAll("[data-whatsapp-toggle]")];
const reveals = [...document.querySelectorAll(".reveal")];
const yearTarget = document.querySelector("#year");

const setNavOpen = (open) => {
  if (!nav || !navToggle) return;
  nav.classList.toggle("is-open", open);
  navToggle.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
};

const setWhatsappOpen = (open) => {
  if (!whatsappDrawer) return;
  whatsappDrawer.classList.toggle("is-open", open);
  whatsappDrawer.setAttribute("aria-hidden", String(!open));
};

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

whatsappToggles.forEach((toggle) => {
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = whatsappDrawer?.classList.contains("is-open");
    setWhatsappOpen(!isOpen);
  });
});

document.addEventListener("click", (event) => {
  if (
    whatsappDrawer &&
    !whatsappDrawer.contains(event.target) &&
    !whatsappToggles.some((toggle) => toggle.contains(event.target))
  ) {
    setWhatsappOpen(false);
  }

  if (
    nav &&
    navToggle &&
    !nav.contains(event.target) &&
    !navToggle.contains(event.target)
  ) {
    setNavOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setNavOpen(false);
    setWhatsappOpen(false);
  }
});

window.addEventListener(
  "scroll",
  () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  },
  { passive: true },
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -32px 0px",
    },
  );

  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("is-visible"));
}
