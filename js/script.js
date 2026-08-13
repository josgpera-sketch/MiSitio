document.addEventListener("DOMContentLoaded", function () {
    // Scroll suave (refuerzo por si el navegador no soporta scroll-behavior)
    document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {
        enlace.addEventListener("click", function (e) {
            var destino = document.querySelector(this.getAttribute("href"));
            if (destino) {
                e.preventDefault();
                destino.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // Interacción extra en el botón principal
    var btnConocer = document.getElementById("btn-conocer");
    if (btnConocer) {
        btnConocer.addEventListener("mouseenter", function () {
            this.style.letterSpacing = "1px";
        });
        btnConocer.addEventListener("mouseleave", function () {
            this.style.letterSpacing = "normal";
        });
    }

    // Formulario de contacto (solo visual, no envía datos)
    var form = document.getElementById("form-contacto");
    var mensajeExito = document.getElementById("mensaje-exito");

    if (form && mensajeExito) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            // Mostrar mensaje de prueba
            mensajeExito.hidden = false;

            // Limpiar campos
            form.reset();

            // Ocultar el mensaje después de unos segundos
            setTimeout(function () {
                mensajeExito.hidden = true;
            }, 4000);
        });
    }
});
