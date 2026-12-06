const toggleBtn = document.getElementById("menu-toggle");
const sideNav = document.getElementById("side-nav");
const backdrop = document.getElementById("nav-backdrop");
const navLinks = sideNav.querySelectorAll("a");

function setMenuState(isOpen) {
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
  sideNav.classList.toggle("is-open", isOpen);

  if (isOpen) {
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-visible");
    });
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

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
    setMenuState(false);
    toggleBtn.focus();
  }
});