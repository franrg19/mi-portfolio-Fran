// --- MENÚ MÓVIL (HAMBURGUESA) ---
const btnMenu = document.getElementById("btn-menu");
const menuMovil = document.getElementById("menu-movil");
const iconoMenu = btnMenu.querySelector("i");

function mostrarMenu(abierto) {
  menuMovil.classList.toggle("hidden", !abierto);
  menuMovil.classList.toggle("flex", abierto);
  iconoMenu.classList.toggle("fa-xmark", abierto);
  iconoMenu.classList.toggle("fa-bars", !abierto);
  btnMenu.setAttribute("aria-expanded", String(abierto));
  btnMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

const estaAbierto = () => btnMenu.getAttribute("aria-expanded") === "true";

btnMenu.addEventListener("click", () => mostrarMenu(!estaAbierto()));

// Se cierra al elegir una sección o al pulsar Escape
menuMovil.addEventListener("click", (e) => {
  if (e.target.closest("a")) mostrarMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && estaAbierto()) {
    mostrarMenu(false);
    btnMenu.focus();
  }
});
