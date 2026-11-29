/* ==========================================================================
   WARMIKALLPA — NAVEGACIÓN ACCESIBLE Y MENÚ HAMBURGUESA SVG
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menuPrincipal");
    if (!toggle || !menu) return;

    const mediaMobile = window.matchMedia("(max-width: 920px)");
    const isMobile = () => mediaMobile.matches;

    function setOpen(open) {
        menu.classList.toggle("menu-abierto", open);
        toggle.classList.toggle("activo", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute(
            "aria-label",
            open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
        );
    }

    toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
        setOpen(!currentlyOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (isMobile()) setOpen(false);
        });
    });

    document.addEventListener("click", (event) => {
        if (
            isMobile() &&
            toggle.getAttribute("aria-expanded") === "true" &&
            !menu.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            setOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
            setOpen(false);
            toggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (!isMobile()) setOpen(false);
    });

    setOpen(false);
});
