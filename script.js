// ======================================
// ÉLÉGANCE - FUNCIONES DE LA TIENDA
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // MENÚ RESPONSIVE
    const menuToggle = document.getElementById("menuToggle");
    const navegacion = document.getElementById("navegacion");

    if (menuToggle && navegacion) {

        // ABRIR Y CERRAR MENÚ
        menuToggle.addEventListener("click", function () {
            navegacion.classList.toggle("activo");

            const menuAbierto = navegacion.classList.contains("activo");
            menuToggle.setAttribute("aria-expanded", menuAbierto);
        });

        // CERRAR MENÚ AL SELECCIONAR UNA OPCIÓN
        const enlaces = navegacion.querySelectorAll("a");

        enlaces.forEach(function (enlace) {
            enlace.addEventListener("click", function () {
                navegacion.classList.remove("activo");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

    }

    // AÑO AUTOMÁTICO EN EL FOOTER
    const anio = document.getElementById("anio");

    if (anio) {
        anio.textContent = new Date().getFullYear();
    }

});