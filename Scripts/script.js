const toggleBtn = document.getElementById("menu-toggle");
const sideNav = document.getElementById("side-nav");
const backdrop = document.getElementById("nav-backdrop");
const homeSection = document.getElementById("home");
const navLinks = sideNav.querySelectorAll("a");

function setMenuState(isOpen) {
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
  sideNav.classList.toggle("is-open", isOpen);

  if (isOpen) {
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add("is-visible"));
  } else {
    backdrop.classList.remove("is-visible");
    backdrop.addEventListener(
      "transitionend",
      () => {
        if (!backdrop.classList.contains("is-visible")) {
          backdrop.hidden = true;
        }
      },
      { once: true }
    );
  }
}

toggleBtn.addEventListener("click", () => {
  const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
  setMenuState(!isOpen);
});

backdrop.addEventListener("click", () => setMenuState(false));

// On multi-page sites, clicking a link navigates to the new page,
// but closing first keeps state clean (e.g. if navigating to #anchors or using bfcache)
navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
    setMenuState(false);
    toggleBtn.focus();
  }
});

// If #home exists (index.html), reveal button after scrolling past it;
// otherwise (subpages), keep the button visible right away.
if (homeSection) {
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const pastHome = !entry.isIntersecting;
        toggleBtn.classList.toggle("is-visible", pastHome);

        if (!pastHome && toggleBtn.getAttribute("aria-expanded") === "true") {
          setMenuState(false);
        }
      });
    },
    { threshold: 0.15 }
  );

  heroObserver.observe(homeSection);
} else {
  toggleBtn.classList.add("is-visible");
}