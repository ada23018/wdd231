function mainMenuHandler(ev) {
  const menuButton = ev.currentTarget;
  const globalNav = document.querySelector(".global-nav");
  globalNav.classList.toggle("show");

  const isOpen = globalNav.classList.contains("show");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
}

function subMenuHandler(ev) {
  const submenu = ev.currentTarget
    .closest("li")
    .querySelector(".global-nav__submenu");
  if (!submenu) return;

  submenu.classList.toggle("show");
  ev.currentTarget.querySelector(".icon").classList.toggle("rotate");
}

export default function enableNavigation() {
  const menuButton = document.querySelector("#global-nav-toggle");
  const subMenuToggles = document.querySelectorAll(
    ".global-nav__split-button__toggle"
  );

  menuButton.addEventListener("click", mainMenuHandler);
  subMenuToggles.forEach((toggle) => {
    toggle.addEventListener("click", subMenuHandler);
  });
}
