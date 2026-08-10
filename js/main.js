/* PixelQuest — Script común: menú móvil y enlace activo */
document.addEventListener("DOMContentLoaded", function () {
  // --- Menú hamburguesa (móvil) ---
  var toggle = document.querySelector(".nav-toggle");
  var navbar = document.getElementById("menu-principal");

  if (toggle && navbar) {
    toggle.addEventListener("click", function () {
      var abierto = navbar.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
      toggle.setAttribute("aria-label", abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    });

    // Cierra el menú al pulsar cualquier enlace
    navbar.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        navbar.classList.remove("abierto");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --- Marcar enlace activo según la página actual ---
  var paginaActual = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (enlace) {
    var href = enlace.getAttribute("href");
    if (href === paginaActual) {
      enlace.classList.add("activo");
    }
  });
});
