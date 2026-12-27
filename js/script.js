const menu = document.getElementById("mainNav");

if (menu) {
  menu.querySelectorAll("a.nav-link:not(.dropdown-toggle), a.btn, a.dropdown-item").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
      }
    });
  });
}
