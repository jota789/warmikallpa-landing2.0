/* ==========================================================================
   WARMIKALLPA — APLICACIÓN COMPLETA RESPONSIVE (CELULAR, TABLET Y LAPTOP)
   - Buscador real en tiempo real (barra izquierda en laptop + lupa en móvil)
   - Chatbot desplegable estilo Facebook Messenger con ícono de robot
   - Permisos con estado visual en verde + contador de permisos activos
   - Gestor de cuentas estilo Instagram / Canva (ver, cambiar, agregar o salir)
   - Validaciones en vivo (correo, clave segura 5 reglas, SMS con corregir número)
   - Mapa de calor interactivo con 12 zonas de Lima + Ayuda completa
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "wk_app_full_v8";
    const $ = (id) => document.getElementById(id);

    /* ----------------------------------------------------------------------
       1. ÍCONOS SVG VECTORIALES (SIN EMOJIS)
    ---------------------------------------------------------------------- */
    const ICO = {
        user: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
        userPlus: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
        shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
        shieldAlert: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
        heart: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
        pin: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
        users: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        route: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>`,
        book: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
        bell: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
        phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
        link: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
        check: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
        checkCircle: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
        xCircle: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
        chevron: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`,
        play: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
        chat: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
        robot: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="4"/><line x1="12" y1="8" x2="12" y2="4"/><circle cx="12" cy="3" r="1.2" fill="currentColor"/><circle cx="9" cy="14" r="1.2" fill="currentColor"/><circle cx="15" cy="14" r="1.2" fill="currentColor"/><line x1="9.5" y1="17.5" x2="14.5" y2="17.5"/></svg>`,
        help: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        search: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
        flame: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
        flag: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
        bookmark: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
        lock: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        download: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
        logout: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
        login: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
        info: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
        trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
        send: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
        eye: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
        eyeOff: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
        sliders: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
        chevronDown: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`
    };

    function esc(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function normalizeText(str) {
        return String(str ?? "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function nowTime() {
        return new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
    }

    function nowDateTime() {
        return new Date().toLocaleString("es-PE", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function generateInviteCode() {
        return `WK-${Math.floor(1000 + Math.random() * 9000)}`;
    }

    /* ----------------------------------------------------------------------
       2. VALIDACIONES ESTRICTAS (CORREO, CONTRASEÑA SEGURA Y CELULAR PERÚ)
    ---------------------------------------------------------------------- */
    const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
    const PHONE_PE_REGEX = /^9\d{8}$/;

    function isValidEmail(email) {
        if (!email || email.includes(" ") || email.includes("..")) return false;
        return EMAIL_REGEX.test(email);
    }

    function isValidPhone(phone) {
        return PHONE_PE_REGEX.test(phone);
    }

    function evaluatePassword(pass) {
        const rules = {
            len: pass.length >= 8,
            upper: /[A-Z]/.test(pass),
            lower: /[a-z]/.test(pass),
            num: /[0-9]/.test(pass),
            sym: /[^A-Za-z0-9\s]/.test(pass)
        };
        const score = Object.values(rules).filter(Boolean).length;
        return { rules, score, isStrong: score === 5 };
    }

    function setFieldState(inputEl, hintEl, status, message) {
        if (inputEl) {
            inputEl.classList.toggle("is-valid", status === "ok");
            inputEl.classList.toggle("is-invalid", status === "err");
        }
        if (hintEl) {
            hintEl.textContent = message || "";
            hintEl.classList.toggle("is-ok", status === "ok");
            hintEl.classList.toggle("is-err", status === "err");
        }
    }

    document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const input = $(btn.dataset.togglePass);
            if (!input) return;
            const revealing = input.type === "password";
            input.type = revealing ? "text" : "password";
            btn.innerHTML = revealing ? ICO.eyeOff : ICO.eye;
        });
    });

    /* ----------------------------------------------------------------------
       3. DATOS DEL EQUIPO, VIDEOS, PREGUNTAS Y ESTADO PERSISTENTE
    ---------------------------------------------------------------------- */
    const TEAM_MEMBERS = [
        {
            name: "Luciana Andrea Cerreño Ronceros",
            role: "Liderazgo y Coordinación",
            career: "Ingeniería de Sistemas de Información",
            photo: "imagenes/equipo-luciana.jpg",
            tag: "Team Leader",
            desc: "Lidera la planificación, el diseño centrado en las usuarias y la integración general de WarmiKallpa."
        },
        {
            name: "Shaell Andy Gutierrez Chancha",
            role: "Accesibilidad y Análisis UX",
            career: "Ingeniería de Sistemas de Información",
            photo: "imagenes/equipo-shaell.jpg",
            desc: "Especializado en contraste visual, lectura clara, accesibilidad inclusiva y análisis de necesidades."
        },
        {
            name: "Kevin Abel Granthon Bonilla",
            role: "Investigación y Validación",
            career: "Ingeniería de Software",
            photo: "imagenes/equipo-kevin.jpg",
            desc: "Encargado de entrevistas a usuarias, definición de funcionalidades y pruebas de usabilidad."
        },
        {
            name: "Joaquín Leonardo Martinez Talavera",
            role: "Seguridad y Despliegue",
            career: "Ingeniería de Sistemas de Información",
            photo: "imagenes/equipo-joaquin.jpg",
            desc: "Responsable del despliegue técnico y el enfoque de privacidad y protección de datos personales."
        },
        {
            name: "Josué Artemio Romero Ayala",
            role: "Diseño Visual e Implementación",
            career: "Ingeniería de Software",
            photo: "imagenes/equipo-josue.jpg",
            desc: "Desarrolla la guía visual, los componentes interactivos y el estudio comparativo de soluciones."
        }
    ];

    const VIDEOS_LIST = [
        {
            src: "ATU Perú · Campaña oficial",
            title: "Ponle #FrenoAlAcoso en el transporte",
            desc: "Mensaje oficial de la Autoridad de Transporte Urbano sobre prevención y actuación oportuna ante situaciones de acoso en unidades y estaciones.",
            embed: "https://www.youtube.com/embed/hQzr5ftPuIA?rel=0",
            url: "https://www.youtube.com/watch?v=hQzr5ftPuIA"
        },
        {
            src: "Poder Judicial del Perú · Derechos",
            title: "Acoso callejero: conoce tus derechos",
            desc: "Explicación clara sobre las conductas que constituyen acoso en espacios públicos y el respaldo legal vigente en el Perú.",
            embed: "https://www.youtube.com/embed/TxDtOUqjZU8?rel=0",
            url: "https://www.youtube.com/watch?v=TxDtOUqjZU8"
        },
        {
            src: "A.C.S. Calandria · Metropolitano",
            title: "Actuemos frente al acoso en el Metropolitano",
            desc: "Iniciativa ciudadana que combate la indiferencia en buses congestionados y promueve redes de acompañamiento seguro.",
            embed: "https://www.youtube.com/embed/mKdGXQYSTgE?rel=0",
            url: "https://www.youtube.com/watch?v=mKdGXQYSTgE"
        }
    ];

    const FAQ_LIST = [
        {
            q: "¿Se guardan mis datos si me registro en WarmiKallpa?",
            a: "Sí. Tu cuenta, contactos, códigos de invitación, permisos, alertas e historial se guardan automáticamente en el almacenamiento local de tu navegador para que puedas cerrar sesión y volver a ingresar."
        },
        {
            q: "¿Cómo cambio o agrego otra cuenta?",
            a: "Toca el botón con tu nombre e ícono de persona (abajo en la barra lateral en laptop o arriba en celular) para abrir el gestor de cuentas, cambiar entre tus cuentas guardadas o agregar una nueva."
        },
        {
            q: "¿Cómo sé si los permisos de la app están activos?",
            a: "En Configuración cada permiso autorizado se muestra resaltado en verde con su insignia «Permitido». También puedes ver el estado de GPS en verde en la parte superior."
        },
        {
            q: "¿Cómo funciona el acceso como invitado con enlace?",
            a: "Desde Perfil → Contactos de confianza agregas a tu familiar, pareja o amistad y se genera un enlace con un código único. Esa persona entra en «Ingresar como invitado», valida su celular y queda vinculada."
        },
        {
            q: "¿Qué ocurre si pido ayuda y no tengo señal?",
            a: "La alerta queda guardada en cola en tu dispositivo y se envía automáticamente en cuanto recuperas conexión."
        }
    ];

    function createDefaultState() {
        return {
            session: {
                loggedIn: false,
                role: null,
                email: "",
                name: "",
                phone: "",
                contactId: null
            },
            primaryOwner: {
                email: "maria@warmikallpa.pe",
                name: "María",
                phone: "987654321"
            },
            users: [
                {
                    email: "maria@warmikallpa.pe",
                    pass: "Warmi2026!",
                    role: "s1",
                    name: "María",
                    phone: "987654321",
                    phoneVerified: true
                }
            ],
            loginAttempts: { count: 0, lockedUntil: 0 },
            onboardingDone: { s1: false, s2: false },
            permissions: { gps: "unset", notifications: "unset", contacts: "unset" },
            settings: {
                discreetMode: false,
                offlineSim: false,
                practiceMode: false,
                activationMode: "one_tap",
                proximityAlerts: true,
                cancelPin: "1234"
            },
            contacts: [
                {
                    id: "c-inicial",
                    name: "Contacto de confianza",
                    relation: "Familiar",
                    phone: "987112233",
                    inviteCode: "WK-INV-2026",
                    status: "Aceptado",
                    canAlert: true,
                    canTrip: true
                }
            ],
            activeAlert: null,
            activeTrip: null,
            alertCounter: 1,
            history: [
                {
                    id: "WK-2026-000",
                    type: "viaje",
                    title: "Viaje compartido · Est. Matellini → Est. Central",
                    date: "26/11/2026 07:42",
                    status: "Finalizado · Llegada confirmada",
                    location: "Metropolitano · Tramo Sur",
                    notes: "Trayecto completado sin incidentes."
                }
            ],
            reports: [
                {
                    id: "rep-1",
                    shortName: "Naranjal",
                    zone: "Estación Naranjal (Independencia / Comas)",
                    transport: "metropolitano",
                    slot: "manana",
                    level: "alto",
                    levelLabel: "Calor alto",
                    colorHalo: "#FB7185",
                    colorMedio: "#F43F5E",
                    color: "#BE123C",
                    lat: -11.9818,
                    lng: -77.0588,
                    incidentType: "Tocamientos y roces en embarque",
                    description: "Aglomeración intensa en puerta norte durante hora punta.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "25/11/2026 07:50",
                    confirmations: 4,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Personal ATU y Policía Nacional en ingreso norte"
                },
                {
                    id: "rep-2",
                    shortName: "Bayóvar (SJL)",
                    zone: "Estación Bayóvar (Metro Línea 1 · SJL)",
                    transport: "metro",
                    slot: "manana",
                    level: "alto",
                    levelLabel: "Calor alto",
                    colorHalo: "#FB7185",
                    colorMedio: "#F43F5E",
                    color: "#BE123C",
                    lat: -11.9585,
                    lng: -76.9936,
                    incidentType: "Roces no consentidos en andén",
                    description: "Ingreso saturado al tren rumbo al sur en primeras horas.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "26/11/2026 07:15",
                    confirmations: 3,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Seguridad Línea 1 y Módulo de Atención"
                },
                {
                    id: "rep-3",
                    shortName: "Gamarra",
                    zone: "Estación Gamarra · Av. Aviación (La Victoria)",
                    transport: "metro",
                    slot: "tarde",
                    level: "alto",
                    levelLabel: "Calor alto",
                    colorHalo: "#FB7185",
                    colorMedio: "#F43F5E",
                    color: "#BE123C",
                    lat: -12.0665,
                    lng: -77.0122,
                    incidentType: "Aglomeración, roces y acoso verbal",
                    description: "Alta concentración de peatones en accesos y escaleras.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "26/11/2026 16:40",
                    confirmations: 5,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría La Victoria y personal Línea 1"
                },
                {
                    id: "rep-4",
                    shortName: "Óv. Santa Anita / Ate",
                    zone: "Óvalo Santa Anita · Carretera Central (Ate)",
                    transport: "corredores",
                    slot: "noche",
                    level: "alto",
                    levelLabel: "Calor alto",
                    colorHalo: "#FB7185",
                    colorMedio: "#F43F5E",
                    color: "#BE123C",
                    lat: -12.0445,
                    lng: -76.9685,
                    incidentType: "Tocamientos y persecuciones en paradero",
                    description: "Paraderos congestionados al retorno laboral en Carretera Central.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "27/11/2026 19:15",
                    confirmations: 4,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría Santa Anita y Serenazgo Ate"
                },
                {
                    id: "rep-5",
                    shortName: "Ceres (Ate)",
                    zone: "Paradero Ceres · Av. Prolong. Javier Prado (Ate)",
                    transport: "corredores",
                    slot: "noche",
                    level: "medio",
                    levelLabel: "Moderado",
                    colorHalo: "#FDBA74",
                    colorMedio: "#FB923C",
                    color: "#C2410C",
                    lat: -12.0265,
                    lng: -76.9175,
                    incidentType: "Comentarios sexuales en paradero nocturno",
                    description: "Mayor vulnerabilidad al anochecer en zona de espera.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "26/11/2026 20:05",
                    confirmations: 2,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría de Vitarte (450 m) y módulo Serenazgo Ate"
                },
                {
                    id: "rep-6",
                    shortName: "Est. Central",
                    zone: "Estación Central · Centro de Lima",
                    transport: "metropolitano",
                    slot: "noche",
                    level: "medio",
                    levelLabel: "Moderado",
                    colorHalo: "#FDBA74",
                    colorMedio: "#FB923C",
                    color: "#C2410C",
                    lat: -12.0567,
                    lng: -77.0365,
                    incidentType: "Acoso verbal e invasión de espacio",
                    description: "Comentarios inapropiados en pasillos de transbordo.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "24/11/2026 19:20",
                    confirmations: 2,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría Alfonso Ugarte (350 m) y orientadores ATU"
                },
                {
                    id: "rep-7",
                    shortName: "Los Jardines",
                    zone: "Estación Los Jardines (Metro Línea 1 · SJL)",
                    transport: "metro",
                    slot: "manana",
                    level: "medio",
                    levelLabel: "Moderado",
                    colorHalo: "#FDBA74",
                    colorMedio: "#FB923C",
                    color: "#C2410C",
                    lat: -11.9990,
                    lng: -77.0085,
                    incidentType: "Empujones e invasión de espacio",
                    description: "Congestión durante el ingreso a trenes hacia el centro.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "25/11/2026 08:10",
                    confirmations: 2,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Orientadores Línea 1 y Comisaría La Huayrona"
                },
                {
                    id: "rep-8",
                    shortName: "Javier Prado",
                    zone: "Corredor Rojo · Av. Javier Prado (San Isidro)",
                    transport: "corredores",
                    slot: "tarde",
                    level: "medio",
                    levelLabel: "Moderado",
                    colorHalo: "#FDBA74",
                    colorMedio: "#FB923C",
                    color: "#C2410C",
                    lat: -12.0920,
                    lng: -77.0240,
                    incidentType: "Comentarios inapropiados en paradero",
                    description: "Flujo intenso en salida de oficinas.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "23/11/2026 18:10",
                    confirmations: 2,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Serenazgo San Isidro y módulo ATU"
                },
                {
                    id: "rep-9",
                    shortName: "Matellini",
                    zone: "Terminal Matellini (Chorrillos)",
                    transport: "metropolitano",
                    slot: "manana",
                    level: "medio",
                    levelLabel: "Moderado",
                    colorHalo: "#FDBA74",
                    colorMedio: "#FB923C",
                    color: "#C2410C",
                    lat: -12.1760,
                    lng: -77.0150,
                    incidentType: "Acoso verbal en colas y alimentadores",
                    description: "Congestión en horas punta de la mañana.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "25/11/2026 07:20",
                    confirmations: 1,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Personal ATU en terminal y Comisaría Villa Chorrillos"
                },
                {
                    id: "rep-10",
                    shortName: "Jesús María",
                    zone: "Av. Salaverry · Campo de Marte (Jesús María)",
                    transport: "corredores",
                    slot: "tarde",
                    level: "bajo",
                    levelLabel: "Bajo (más seguro)",
                    colorHalo: "#86EFAC",
                    colorMedio: "#4ADE80",
                    color: "#15803D",
                    lat: -12.0755,
                    lng: -77.0465,
                    incidentType: "Zona más tranquila · reportes aislados",
                    description: "Menor incidencia de reportes, buena iluminación y patrullaje constante.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "24/11/2026 15:30",
                    confirmations: 1,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría Jesús María y caseta Serenazgo Campo de Marte"
                },
                {
                    id: "rep-11",
                    shortName: "Miraflores",
                    zone: "Estación Ricardo Palma (Miraflores)",
                    transport: "metropolitano",
                    slot: "tarde",
                    level: "bajo",
                    levelLabel: "Bajo (más seguro)",
                    colorHalo: "#86EFAC",
                    colorMedio: "#4ADE80",
                    color: "#15803D",
                    lat: -12.1195,
                    lng: -77.0295,
                    incidentType: "Acoso expresivo aislado",
                    description: "Zona iluminada con presencia frecuente de vigilancia.",
                    anonymous: true,
                    authorEmail: "comunidad",
                    date: "22/11/2026 15:10",
                    confirmations: 1,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría Miraflores y Serenazgo 24 horas"
                },
                {
                    id: "rep-12",
                    shortName: "Huaycán (Ate)",
                    zone: "Entrada de Huaycán · Carretera Central (Ate Este)",
                    transport: "corredores",
                    slot: "noche",
                    level: "sindatos",
                    levelLabel: "Sin datos",
                    colorHalo: "#CBD5E1",
                    colorMedio: "#94A3B8",
                    color: "#64748B",
                    lat: -12.0110,
                    lng: -76.8260,
                    incidentType: "Sin suficientes reportes aún",
                    description: "Aún faltan registros en esta zona; la falta de datos no garantiza seguridad.",
                    anonymous: true,
                    authorEmail: "sistema",
                    date: "Actualizado Nov 2026",
                    confirmations: 0,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría de Huaycán (400 m)"
                }
            ],
            botMessages: [
                {
                    sender: "bot",
                    text: "Hola, soy tu asistente de WarmiKallpa. Puedo orientarte sobre alertas silenciosas, el mapa de calor, contactos de confianza o líneas oficiales (105 y 100). ¿En qué te ayudo?",
                    time: nowTime()
                }
            ],
            savedTips: [],
            lastLocation: {
                name: "Estación Central · Metropolitano",
                lat: -12.0567,
                lng: -77.0365
            }
        };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return createDefaultState();
            const parsed = JSON.parse(raw);
            return Object.assign(createDefaultState(), parsed);
        } catch (_) {
            return createDefaultState();
        }
    }

    let state = loadState();
    let currentTab = "inicio";
    let currentExplorarSubtab = "mapa";
    let currentAyudaSubtab = "videos";
    let historyFilter = "todos";
    let appMapFilterTransport = "todos";
    let appMapFilterSlot = "todos";
    let selectedRadarId = null;

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {}
        updateChrome();
    }

    const yearEl = $("wkYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ----------------------------------------------------------------------
       4. MOTOR DE BÚSQUEDA REAL (BARRA IZQUIERDA + LUPA MÓVIL/TABLET)
    ---------------------------------------------------------------------- */
    function buildSearchIndex() {
        const items = [];

        /* Zonas del mapa de calor */
        state.reports.forEach((rep) => {
            items.push({
                id: `zone-${rep.id}`,
                title: rep.zone,
                subtitle: `Mapa de calor · ${rep.levelLabel} · ${rep.helpPoint}`,
                keywords: `${rep.zone} ${rep.shortName} ${rep.levelLabel} ${rep.transport} ${rep.incidentType} ${rep.helpPoint} mapa calor zona riesgo`,
                icon: ICO.pin,
                action: () => {
                    selectedRadarId = rep.id;
                    appMapFilterTransport = "todos";
                    appMapFilterSlot = "todos";
                    currentExplorarSubtab = state.session.role === "s2" ? "mapa-general" : "mapa";
                    switchTab("explorar");
                    setTimeout(() => {
                        if (appMap) appMap.flyTo([rep.lat, rep.lng], 14, { duration: 0.8 });
                        renderZoneDetailCard(rep);
                    }, 260);
                }
            });
        });

        /* Contactos guardados */
        state.contacts.forEach((c) => {
            items.push({
                id: `contact-${c.id}`,
                title: c.name,
                subtitle: `Contacto de confianza · ${c.relation} · ${c.status}`,
                keywords: `${c.name} ${c.relation} ${c.phone} ${c.inviteCode} contacto confianza invitado enlace`,
                icon: ICO.users,
                action: () => switchTab("perfil")
            });
        });

        /* Videos de prevención */
        VIDEOS_LIST.forEach((v, idx) => {
            items.push({
                id: `video-${idx}`,
                title: v.title,
                subtitle: `Video · ${v.src}`,
                keywords: `${v.title} ${v.src} ${v.desc} video youtube prevencion acoso`,
                icon: ICO.play,
                action: () => {
                    currentAyudaSubtab = "videos";
                    switchTab("ayuda");
                }
            });
        });

        /* Preguntas frecuentes */
        FAQ_LIST.forEach((f, idx) => {
            items.push({
                id: `faq-${idx}`,
                title: f.q,
                subtitle: "Pregunta frecuente · Ayuda",
                keywords: `${f.q} ${f.a} pregunta frecuente faq ayuda`,
                icon: ICO.help,
                action: () => {
                    currentAyudaSubtab = "faq";
                    switchTab("ayuda");
                }
            });
        });

        /* Equipo Quiénes somos */
        TEAM_MEMBERS.forEach((m, idx) => {
            items.push({
                id: `team-${idx}`,
                title: m.name,
                subtitle: `Equipo AyniTech · ${m.role}`,
                keywords: `${m.name} ${m.role} ${m.career} quienes somos equipo aynitech upc`,
                icon: ICO.user,
                action: () => {
                    currentAyudaSubtab = "nosotros";
                    switchTab("ayuda");
                }
            });
        });

        /* Acciones y líneas oficiales */
        const actions = [
            {
                id: "act-sos",
                title: "Pedir ayuda / Alerta silenciosa",
                subtitle: "Inicio · Activar aviso discreto en 1 toque",
                keywords: "pedir ayuda sos alerta silenciosa emergencia peligro boton",
                icon: ICO.shieldAlert,
                action: () => switchTab("inicio")
            },
            {
                id: "act-trip",
                title: "Planifica y comparte tu viaje",
                subtitle: "Inicio · Compartir recorrido temporal",
                keywords: "planificar viaje compartir ruta trayecto origen destino",
                icon: ICO.route,
                action: () => {
                    switchTab("inicio");
                    if (state.session.role === "s1") openTripPlannerModal();
                }
            },
            {
                id: "act-report",
                title: "Reportar incidente en el mapa",
                subtitle: "Explorar · Reporte anónimo colaborativo",
                keywords: "reportar incidente denuncia anonimo mapa",
                icon: ICO.flag,
                action: () => {
                    currentExplorarSubtab = "reportar";
                    switchTab("explorar");
                }
            },
            {
                id: "act-105",
                title: "Policía Nacional del Perú (105)",
                subtitle: "Emergencias · Atención 24 horas",
                keywords: "105 policia pnp emergencia llamar denuncia comisaria",
                icon: ICO.phone,
                action: () => openCallDialog("Policía Nacional", "105", "emergency")
            },
            {
                id: "act-100",
                title: "Línea 100 · MIMP",
                subtitle: "Orientación legal y psicológica gratuita 24 h",
                keywords: "100 linea mimp mujer orientacion psicologica legal gratis cem",
                icon: ICO.phone,
                action: () => openCallDialog("Línea 100 · MIMP", "100", "orient")
            },
            {
                id: "act-atu",
                title: "Central ATU Lima y Callao",
                subtitle: "Protocolo en Metropolitano y corredores",
                keywords: "atu transporte metropolitano corredor orientador protocolo",
                icon: ICO.phone,
                action: () => openCallDialog("ATU Lima", "01 203 9000", "orient")
            },
            {
                id: "act-perm",
                title: "Permisos del dispositivo (GPS, Notificaciones, Contactos)",
                subtitle: "Configuración · Ver o activar permisos",
                keywords: "permisos gps ubicacion notificaciones contactos configuracion ajustes",
                icon: ICO.lock,
                action: () => switchTab("configuracion")
            },
            {
                id: "act-discreet",
                title: "Modo discreto",
                subtitle: "Configuración · Interfaz neutra sin alertas visibles",
                keywords: "modo discreto ocultar silencio neutro privacidad",
                icon: ICO.eyeOff,
                action: () => switchTab("configuracion")
            },
            {
                id: "act-bot",
                title: "Abrir asistente robot (Chatbot)",
                subtitle: "Chat de ayuda inmediata",
                keywords: "chatbot bot robot asistente chat ayuda mensaje",
                icon: ICO.robot,
                action: () => openMessengerWidget(true)
            },
            {
                id: "act-accounts",
                title: "Administrar o agregar cuenta",
                subtitle: "Cambiar entre cuentas guardadas o crear otra",
                keywords: "cuenta cambiar agregar perfil sesion cerrar invitado",
                icon: ICO.userPlus,
                action: () => openAccountMenuModal()
            }
        ];

        return items.concat(actions);
    }

    function runSearchQuery(rawQuery) {
        const q = normalizeText(rawQuery.trim());
        const index = buildSearchIndex();
        if (!q) {
            return index.filter((x) =>
                ["act-sos", "zone-rep-10", "zone-rep-4", "act-105", "act-perm", "act-bot"].includes(x.id)
            );
        }
        const terms = q.split(/\s+/).filter(Boolean);
        return index
            .filter((item) => {
                const hay = normalizeText(`${item.title} ${item.subtitle} ${item.keywords}`);
                return terms.every((t) => hay.includes(t));
            })
            .slice(0, 8);
    }

    function renderSearchResultsInto(container, query, onItemPicked) {
        if (!container) return;
        const matches = runSearchQuery(query);
        if (!matches.length) {
            container.innerHTML = `<div class="wk-search-empty">No encontramos resultados para «${esc(query)}». Prueba con «Ate», «Jesús María», «105», «Permisos» o «Videos».</div>`;
            return;
        }
        container.innerHTML = matches
            .map(
                (item, idx) => `
                <button type="button" class="wk-search-item" role="option" data-search-idx="${idx}">
                    <span class="wk-search-item-ico">${item.icon}</span>
                    <span class="wk-search-item-body">
                        <strong>${esc(item.title)}</strong>
                        <small>${esc(item.subtitle)}</small>
                    </span>
                </button>
            `
            )
            .join("");

        container.querySelectorAll("[data-search-idx]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const chosen = matches[Number(btn.dataset.searchIdx)];
                if (onItemPicked) onItemPicked();
                if (chosen && chosen.action) chosen.action();
            });
        });
    }

    /* Buscador de la barra lateral izquierda (Laptop / Desktop) */
    const sideSearchInput = $("wkSideSearchInput");
    const sideSearchClear = $("wkSideSearchClear");
    const sideSearchResults = $("wkSideSearchResults");
    const sideSearchBox = $("wkSideSearchBox");

    function closeSideSearch() {
        if (sideSearchResults) sideSearchResults.hidden = true;
    }

    function updateSideSearch() {
        if (!sideSearchInput || !sideSearchResults) return;
        const q = sideSearchInput.value;
        if (sideSearchClear) sideSearchClear.hidden = !q.length;
        renderSearchResultsInto(sideSearchResults, q, () => {
            sideSearchInput.value = "";
            if (sideSearchClear) sideSearchClear.hidden = true;
            closeSideSearch();
        });
        sideSearchResults.hidden = false;
    }

    sideSearchInput?.addEventListener("input", updateSideSearch);
    sideSearchInput?.addEventListener("focus", updateSideSearch);
    sideSearchInput?.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeSideSearch();
            sideSearchInput.blur();
        }
    });
    sideSearchClear?.addEventListener("click", () => {
        sideSearchInput.value = "";
        sideSearchClear.hidden = true;
        updateSideSearch();
        sideSearchInput.focus();
    });
    document.addEventListener("click", (e) => {
        if (sideSearchBox && !sideSearchBox.contains(e.target)) {
            closeSideSearch();
        }
    });

    /* Buscador rápido en celular / tablet (botón lupa en barra superior) */
    $("wkTopSearchBtn")?.addEventListener("click", () => {
        openGenericModal(
            "Buscar en WarmiKallpa",
            `
            <div class="wk-search-box" style="margin-bottom:8px;">
                <span class="wk-search-ico">${ICO.search}</span>
                <input id="wkModalSearchInput" type="search" autocomplete="off" placeholder="Busca zonas (Ate, Jesús María…), 105, videos…">
            </div>
            <div id="wkModalSearchList" style="display:flex;flex-direction:column;gap:4px;"></div>
            `
        );
        const inp = $("wkModalSearchInput");
        const list = $("wkModalSearchList");
        const refresh = () => renderSearchResultsInto(list, inp.value, closeGenericModal);
        inp?.addEventListener("input", refresh);
        refresh();
        inp?.focus();
    });

    /* ----------------------------------------------------------------------
       5. CHATBOT DESPLEGABLE ESTILO FACEBOOK MESSENGER CON ROBOT
    ---------------------------------------------------------------------- */
    const chatFab = $("wkChatFab");
    const chatWidget = $("wkChatWidget");
    const chatFeed = $("wkChatFeed");
    const chatForm = $("wkChatForm");
    const chatInput = $("wkChatInput");

    function getBotReply(query) {
        const q = normalizeText(query);
        if (/peligro|ahora|urgente|acoso|toc|sigu|miedo|ayuda ya/.test(q)) {
            return "Si estás en riesgo ahora, prioriza ponerte a salvo: acércate al personal de la estación, al conductor o a un lugar concurrido. Pulsa «Pedir ayuda» en Inicio o llama al 105 (Policía).";
        }
        if (/invit|enlace|codigo|contacto|pareja|vincul/.test(q)) {
            return "Agrega a tu persona de confianza en Perfil → Contactos de confianza. Se crea un código y enlace propio; al ingresar como invitado quedará conectada al instante.";
        }
        if (/mapa|calor|zona|riesgo|ate|jesus maria|estaci/.test(q)) {
            return "En Explorar tienes el mapa de calor con 12 zonas de Lima, incluyendo varios puntos en Ate y zonas más tranquilas como Jesús María y Miraflores. También puedes buscarlas directo en el buscador.";
        }
        if (/permiso|gps|ubicacion|notificacion|verde/.test(q)) {
            return "En Configuración puedes activar los permisos de GPS, Notificaciones y Contactos. Cada permiso activo se muestra en verde con su marca de verificación.";
        }
        if (/denunci|policia|105|100|atu|mimp|canal/.test(q)) {
            return "Canales oficiales en Perú: Policía Nacional (105, 24 h), Línea 100 del MIMP (orientación gratuita 24 h) y personal orientador de la ATU en estaciones.";
        }
        if (/discreto|ocult|pin|cancel/.test(q)) {
            return "Activa «Modo discreto» debajo del botón Pedir ayuda en Inicio para usar tonos neutros. El código predeterminado para finalizar una alerta es 1234.";
        }
        return "Puedo orientarte sobre alertas silenciosas, el mapa de calor, permisos de la app, contactos invitados o líneas oficiales (105 y Línea 100). ¿Qué deseas revisar?";
    }

    function pushBotConversation(userText) {
        const clean = userText.trim();
        if (!clean) return;
        state.botMessages.push({ sender: "user", text: clean, time: nowTime() });
        state.botMessages.push({ sender: "bot", text: getBotReply(clean), time: nowTime() });
        if (state.botMessages.length > 26) state.botMessages = state.botMessages.slice(-26);
        saveState();
        renderMessengerFeed();
        if (currentTab === "ayuda" && currentAyudaSubtab === "asistente") renderAyuda();
    }

    function renderMessengerFeed() {
        if (!chatFeed) return;
        chatFeed.innerHTML = state.botMessages
            .map(
                (m) => `
                <div class="wk-msg wk-msg-${m.sender}">
                    <div>${esc(m.text)}</div>
                    <span class="wk-msg-meta">${m.sender === "user" ? "Tú" : "Asistente WarmiKallpa"} · ${esc(m.time)}</span>
                </div>
            `
            )
            .join("");
        chatFeed.scrollTop = chatFeed.scrollHeight;
    }

    function openMessengerWidget(open) {
        if (!chatWidget || !chatFab) return;
        chatWidget.hidden = !open;
        chatFab.hidden = open;
        chatFab.setAttribute("aria-expanded", String(open));
        if (open) {
            renderMessengerFeed();
            setTimeout(() => chatInput?.focus(), 80);
        }
    }

    chatFab?.addEventListener("click", () => openMessengerWidget(true));
    $("wkChatMin")?.addEventListener("click", () => openMessengerWidget(false));
    $("wkChatClose")?.addEventListener("click", () => openMessengerWidget(false));

    $("wkChatChips")?.querySelectorAll("[data-widget-q]").forEach((btn) => {
        btn.addEventListener("click", () => pushBotConversation(btn.dataset.widgetQ));
    });

    chatForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!chatInput || !chatInput.value.trim()) return;
        pushBotConversation(chatInput.value);
        chatInput.value = "";
        chatInput.focus();
    });

    function renderChatbotInlineHtml(prefix) {
        const msgsHtml = state.botMessages
            .map(
                (m) => `
                <div class="wk-msg wk-msg-${m.sender}">
                    <div>${esc(m.text)}</div>
                    <span class="wk-msg-meta">${m.sender === "user" ? "Tú" : "Asistente WarmiKallpa"} · ${esc(m.time)}</span>
                </div>
            `
            )
            .join("");

        return `
            <div class="wk-info-note">${ICO.info}<span>Orientación inmediata guiada. Ante una emergencia real acude al personal autorizado o llama al 105.</span></div>
            <div class="wk-msg-feed" id="${prefix}Feed">${msgsHtml}</div>
            <div class="wk-quick-chips">
                <button type="button" class="wk-chip-btn" data-${prefix}-q="Estoy en peligro ahora">Necesito ayuda ahora</button>
                <button type="button" class="wk-chip-btn" data-${prefix}-q="¿Cómo invito a un contacto de confianza?">Invitar contacto</button>
                <button type="button" class="wk-chip-btn" data-${prefix}-q="¿Cómo uso el mapa de calor?">Mapa de calor</button>
                <button type="button" class="wk-chip-btn" data-${prefix}-q="Canales oficiales 105 y 100">Canales oficiales</button>
            </div>
            <form class="wk-inline-form" id="${prefix}Form">
                <label class="sr-only" for="${prefix}Input">Escribe tu consulta</label>
                <input id="${prefix}Input" type="text" maxlength="220" placeholder="Escribe tu pregunta…" required>
                <button type="submit" class="wk-btn wk-btn-primary wk-btn-sm">${ICO.send}<span>Enviar</span></button>
            </form>
        `;
    }

    function bindChatbotInlineEvents(container, prefix, onRefresh) {
        const feed = $(`${prefix}Feed`);
        if (feed) feed.scrollTop = feed.scrollHeight;
        container.querySelectorAll(`[data-${prefix}-q]`).forEach((btn) => {
            btn.addEventListener("click", () => {
                pushBotConversation(btn.getAttribute(`data-${prefix}-q`));
                onRefresh();
            });
        });
        $(`${prefix}Form`)?.addEventListener("submit", (e) => {
            e.preventDefault();
            const inp = $(`${prefix}Input`);
            if (!inp || !inp.value.trim()) return;
            pushBotConversation(inp.value);
            onRefresh();
        });
    }

    /* ----------------------------------------------------------------------
       6. UTILIDADES, TOAST, GESTOR DE CUENTAS Y SMS MODAL
    ---------------------------------------------------------------------- */
    let toastTimer = null;
    function showToast(message, isAlert = false) {
        const toast = $("wkToast");
        if (!toast) return;
        const text = state.settings.discreetMode && isAlert ? "Actividad actualizada." : message;
        toast.textContent = text;
        toast.classList.toggle("is-alert", isAlert && !state.settings.discreetMode);
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.hidden = true;
        }, 3400);
    }

    function getCurrentContactEntry() {
        if (!state.session.loggedIn || state.session.role !== "s2") return null;
        return (
            state.contacts.find((c) => c.id === state.session.contactId) ||
            state.contacts.find((c) => c.phone && c.phone === state.session.phone) ||
            null
        );
    }

    function isPermGranted(val) {
        return val === "always" || val === "when_in_use";
    }

    function updateChrome() {
        const root = $("wkPhone");
        const gpsEl = $("wkStatusGps");
        const netEl = $("wkStatusNet");
        const bellDot = $("wkBellDot");
        const sideRole = $("wkSideRole");
        const sideAcctName = $("wkSideAcctName");
        const sideAcctRole = $("wkSideAcctRole");
        const topAcctName = $("wkTopAcctName");
        const sideAvatar = document.querySelector("#btnSideAccount .wk-account-avatar");

        if (root) root.classList.toggle("is-discreet", Boolean(state.settings.discreetMode));

        if (gpsEl) {
            const gpsOn = isPermGranted(state.permissions.gps);
            gpsEl.innerHTML = gpsOn ? `${ICO.check}<span>GPS activo</span>` : "Sin GPS";
            gpsEl.classList.toggle("is-off", !gpsOn);
        }

        if (netEl) {
            netEl.textContent = state.settings.offlineSim ? "Sin señal" : "5G";
            netEl.classList.toggle("is-off", Boolean(state.settings.offlineSim));
        }

        if (state.session.loggedIn) {
            const firstName = state.session.name.split(" ")[0] || "Cuenta";
            const roleLabel = state.session.role === "s1" ? "Cuenta principal" : "Invitado";
            if (sideRole) sideRole.textContent = roleLabel;
            if (sideAcctName) sideAcctName.textContent = state.session.name;
            if (sideAcctRole) sideAcctRole.textContent = roleLabel;
            if (topAcctName) topAcctName.textContent = firstName;
            if (sideAvatar) sideAvatar.classList.toggle("is-guest", state.session.role === "s2");
        }

        const hasAlert = Boolean(state.activeAlert);
        document.querySelectorAll('[data-badge="inicio"]').forEach((badge) => {
            badge.hidden = !hasAlert;
            if (hasAlert) badge.textContent = String(state.activeAlert.messages.length || 1);
        });

        if (bellDot) {
            const hasPending = state.contacts.some((c) => c.status === "Invitado");
            bellDot.hidden = !(hasAlert || hasPending || Boolean(state.activeTrip));
        }
    }

    function openGenericModal(title, htmlContent) {
        $("wkGenTitle").textContent = title;
        $("wkGenBody").innerHTML = htmlContent;
        $("wkGenericModal").hidden = false;
    }

    function closeGenericModal() {
        $("wkGenericModal").hidden = true;
    }
    $("wkGenClose")?.addEventListener("click", closeGenericModal);

    /* Gestor de Cuentas estilo Instagram / Canva */
    function openAccountMenuModal() {
        const activeRole = state.session.role;
        const activeEmail = state.session.email;
        const activeContactId = state.session.contactId;

        const userRows = state.users
            .map((u) => {
                const isCurrent = activeRole === "s1" && u.email === activeEmail;
                return `
                    <button type="button" class="wk-acct-row ${isCurrent ? "is-current" : ""}" data-switch-user="${esc(u.email)}">
                        <span class="wk-account-avatar">${ICO.user}</span>
                        <span class="wk-account-meta">
                            <strong>${esc(u.name)}</strong>
                            <small>${esc(u.email)} · Cuenta principal</small>
                        </span>
                        ${isCurrent ? `<span class="wk-badge wk-badge-green">${ICO.check}<span>Activa</span></span>` : `<span class="wk-tile-chev">${ICO.chevron}</span>`}
                    </button>
                `;
            })
            .join("");

        const acceptedGuests = state.contacts.filter((c) => c.status === "Aceptado");
        const guestRows = acceptedGuests
            .map((c) => {
                const isCurrent = activeRole === "s2" && c.id === activeContactId;
                return `
                    <button type="button" class="wk-acct-row ${isCurrent ? "is-current" : ""}" data-switch-guest="${esc(c.id)}">
                        <span class="wk-account-avatar is-guest">${ICO.users}</span>
                        <span class="wk-account-meta">
                            <strong>${esc(c.name)}</strong>
                            <small>Contacto invitado · ${esc(c.phone)}</small>
                        </span>
                        ${isCurrent ? `<span class="wk-badge wk-badge-green">${ICO.check}<span>Activa</span></span>` : `<span class="wk-tile-chev">${ICO.chevron}</span>`}
                    </button>
                `;
            })
            .join("");

        openGenericModal(
            "Cuentas de WarmiKallpa",
            `
            <p style="font-size:13px;color:#5C5270;">
                Sesión actual: <strong>${esc(state.session.name)}</strong> (${activeRole === "s1" ? "Cuenta principal" : "Modo invitado"}).
            </p>
            <div class="wk-acct-list">
                ${userRows}
                ${guestRows}
            </div>
            <div class="wk-acct-divider"></div>
            <div class="wk-acct-list">
                <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-sm wk-btn-block" id="acctAddNew">
                    ${ICO.userPlus}<span>Agregar otra cuenta nueva</span>
                </button>
                <button type="button" class="wk-btn wk-btn-soft wk-btn-pill wk-btn-sm wk-btn-block" id="acctLoginOther">
                    ${ICO.login}<span>Iniciar sesión con otro correo</span>
                </button>
                <button type="button" class="wk-btn wk-btn-soft wk-btn-pill wk-btn-sm wk-btn-block" id="acctJoinGuest">
                    ${ICO.link}<span>Ingresar como invitado con enlace</span>
                </button>
                <button type="button" class="wk-btn wk-btn-danger wk-btn-pill wk-btn-sm wk-btn-block" id="acctLogoutNow">
                    ${ICO.logout}<span>Cerrar sesión</span>
                </button>
            </div>
            `
        );

        document.querySelectorAll("[data-switch-user]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const u = state.users.find((x) => x.email === btn.dataset.switchUser);
                closeGenericModal();
                if (!u) return;
                if (state.session.role === "s1" && state.session.email === u.email) return;
                signInUser(u, false);
                showToast(`Cambiaste a la cuenta de ${u.name}.`);
            });
        });

        document.querySelectorAll("[data-switch-guest]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const c = state.contacts.find((x) => x.id === btn.dataset.switchGuest);
                closeGenericModal();
                if (!c) return;
                if (state.session.role === "s2" && state.session.contactId === c.id) return;
                signInUser(
                    {
                        role: "s2",
                        name: c.name,
                        phone: c.phone,
                        email: `${c.id}@invitado.warmikallpa.pe`,
                        contactId: c.id
                    },
                    false
                );
                showToast(`Ahora estás en la cuenta invitada de ${c.name}.`);
            });
        });

        $("acctAddNew")?.addEventListener("click", () => {
            closeGenericModal();
            logoutToStep("register");
        });
        $("acctLoginOther")?.addEventListener("click", () => {
            closeGenericModal();
            logoutToStep("login");
        });
        $("acctJoinGuest")?.addEventListener("click", () => {
            closeGenericModal();
            logoutToStep("guest");
        });
        $("acctLogoutNow")?.addEventListener("click", () => {
            closeGenericModal();
            logoutToStep("menu");
            showToast("Sesión cerrada correctamente.");
        });
    }

    document.querySelectorAll("[data-open-account-menu]").forEach((btn) => {
        btn.addEventListener("click", openAccountMenuModal);
    });

    function logoutToStep(step = "menu") {
        openMessengerWidget(false);
        state.session = { loggedIn: false, role: null, email: "", name: "", phone: "", contactId: null };
        saveState();
        renderAppShell();
        showAuthStep(step);
    }

    /* Verificación de número celular por código SMS */
    let pendingSms = null;

    function generateSmsCode() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }

    function openSmsVerification({ phone, sourceInputId, onVerified }) {
        const code = generateSmsCode();
        pendingSms = { phone, code, sourceInputId, onVerified };

        $("wkSmsSubtitle").textContent = `Verifica que +51 ${phone} es tu número real ingresando el código de 6 dígitos.`;
        $("wkSmsPreview").innerHTML = `
            <small>SMS recibido en +51 ${esc(phone)}</small>
            Tu código de verificación WarmiKallpa es: <strong>${esc(code)}</strong>
        `;
        $("wkSmsInput").value = "";
        $("wkSmsError").hidden = true;
        $("wkSmsModal").hidden = false;
        $("wkSmsInput").focus();
    }

    $("wkSmsInput")?.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "").slice(0, 6);
    });

    $("wkSmsResend")?.addEventListener("click", () => {
        if (!pendingSms) return;
        pendingSms.code = generateSmsCode();
        $("wkSmsPreview").innerHTML = `
            <small>Nuevo SMS recibido en +51 ${esc(pendingSms.phone)}</small>
            Tu nuevo código de verificación WarmiKallpa es: <strong>${esc(pendingSms.code)}</strong>
        `;
        $("wkSmsError").hidden = true;
        $("wkSmsInput").value = "";
        $("wkSmsInput").focus();
        showToast("Nuevo código SMS enviado.");
    });

    $("wkSmsFixPhone")?.addEventListener("click", () => {
        $("wkSmsModal").hidden = true;
        const focusId = pendingSms?.sourceInputId;
        pendingSms = null;
        if (focusId && $(focusId)) {
            $(focusId).focus();
            $(focusId).select();
        }
        showToast("Corrige tu número de celular y vuelve a continuar.");
    });

    $("wkSmsForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!pendingSms) return;
        const entered = $("wkSmsInput").value.trim();
        if (entered !== pendingSms.code) {
            $("wkSmsError").textContent = "Código incorrecto. Revisa el SMS recibido o corrige tu número.";
            $("wkSmsError").hidden = false;
            $("wkSmsInput").focus();
            return;
        }
        const cb = pendingSms.onVerified;
        pendingSms = null;
        $("wkSmsModal").hidden = true;
        if (cb) cb();
    });

    /* Campana de notificaciones */
    $("wkAppBell")?.addEventListener("click", () => {
        const items = [];
        if (state.activeAlert) {
            items.push(`<li><strong>Alerta activa (${esc(state.activeAlert.id)}):</strong> ${esc(state.activeAlert.statusLabel)}</li>`);
        }
        if (state.activeTrip) {
            items.push(`<li><strong>Viaje compartido:</strong> ${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)}</li>`);
        }
        state.contacts
            .filter((c) => c.status === "Invitado")
            .forEach((c) => {
                items.push(`<li><strong>Invitación pendiente:</strong> ${esc(c.name)} (código <code>${esc(c.inviteCode)}</code>)</li>`);
            });
        if (!items.length) items.push("<li>No tienes avisos pendientes en este momento.</li>");
        openGenericModal(
            "Notificaciones",
            `<ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:#5C5270;">${items.join("")}</ul>`
        );
    });

    /* Modales de permisos con confirmación visual clara */
    const permissionMeta = {
        gps: {
            label: "Ubicación / GPS",
            icon: ICO.pin,
            title: "¿Permitir acceso a tu ubicación?",
            desc: "Se usa únicamente cuando activas una alerta silenciosa, consultas zonas cercanas o compartes un viaje.",
            impact: "Si eliges «Ahora no», podrás seguir usando la aplicación indicando zonas manualmente."
        },
        notifications: {
            label: "Notificaciones discretas",
            icon: ICO.bell,
            title: "¿Permitir notificaciones discretas?",
            desc: "Te avisarán de forma silenciosa cuando tus contactos respondan o te acerques a zonas con más reportes.",
            impact: "Si eliges «Ahora no», verás los avisos solo cuando abras la aplicación."
        },
        contacts: {
            label: "Contactos del teléfono",
            icon: ICO.users,
            title: "¿Permitir acceso a tus contactos?",
            desc: "Facilita invitar familiares o amistades de confianza sin escribir cada número manualmente.",
            impact: "Si eliges «Ahora no», podrás ingresar el nombre y número de forma manual."
        }
    };

    let permissionCallback = null;
    let activePermKey = null;

    function requestPermissionModal(key, onDone) {
        const meta = permissionMeta[key];
        const modal = $("wkPermissionModal");
        if (!meta || !modal) {
            if (onDone) onDone();
            return;
        }
        activePermKey = key;
        permissionCallback = onDone || null;
        $("wkPermIcon").innerHTML = meta.icon;
        $("wkPermTitle").textContent = meta.title;
        $("wkPermDesc").textContent = meta.desc;
        $("wkPermImpact").textContent = meta.impact;
        const btnUse = $("wkPermAllowUse");
        if (btnUse) btnUse.hidden = key !== "gps";
        modal.hidden = false;
    }

    function resolvePermission(value) {
        if (activePermKey) {
            const label = permissionMeta[activePermKey]?.label || "Permiso";
            state.permissions[activePermKey] = value;
            saveState();
            const mapTxt = {
                always: `${label}: Permitido siempre`,
                when_in_use: `${label}: Permitido al usar la app`,
                denied: `${label}: Desactivado (puedes activarlo luego en Configuración)`
            };
            showToast(mapTxt[value]);
        }
        $("wkPermissionModal").hidden = true;
        const cb = permissionCallback;
        permissionCallback = null;
        activePermKey = null;
        if (currentTab === "configuracion") renderConfig();
        if (cb) cb(value);
    }

    $("wkPermAllowAlways")?.addEventListener("click", () => resolvePermission("always"));
    $("wkPermAllowUse")?.addEventListener("click", () => resolvePermission("when_in_use"));
    $("wkPermDeny")?.addEventListener("click", () => resolvePermission("denied"));

    /* Bienvenida en 3 pasos */
    const onboardingStepsS1 = [
        { icon: ICO.shieldAlert, title: "Pide ayuda en un toque", desc: "Pulsa «Pedir ayuda» en Inicio para avisar en silencio a tus personas de confianza sin confrontación." },
        { icon: ICO.pin, title: "Rastrea el mapa de calor", desc: "En Explorar consulta 12 zonas de Lima con intensidad térmica, filtros y puntos de auxilio cercanos." },
        { icon: ICO.link, title: "Invita con un enlace", desc: "Agrega tus contactos en Perfil y compárteles su código para que ingresen como invitados." }
    ];

    const onboardingStepsS2 = [
        { icon: ICO.users, title: "Entraste como invitado", desc: "Estás vinculado como contacto de confianza para acompañar cuando sea necesario." },
        { icon: ICO.pin, title: "Ubicación solo autorizada", desc: "Verás la posición únicamente durante una alerta activa o un viaje compartido." },
        { icon: ICO.book, title: "Apoyo claro y sin pánico", desc: "Responde con mensajes rápidos y revisa las recomendaciones en Ayuda cuando lo necesites." }
    ];

    let onbIndex = 0;

    function openOnboarding(force = false) {
        const role = state.session.role || "s1";
        if (!force && state.onboardingDone[role]) return;
        onbIndex = 0;
        renderOnboardingStep();
        $("wkOnboardingModal").hidden = false;
    }

    function renderOnboardingStep() {
        const steps = state.session.role === "s2" ? onboardingStepsS2 : onboardingStepsS1;
        const step = steps[onbIndex];
        $("wkOnbStep").textContent = `Paso ${onbIndex + 1} de ${steps.length}`;
        $("wkOnbIcon").innerHTML = step.icon;
        $("wkOnbTitle").textContent = step.title;
        $("wkOnbDesc").textContent = step.desc;
        $("wkOnbNext").textContent = onbIndex === steps.length - 1 ? "Empezar ahora" : "Siguiente";
        $("wkOnbDots").innerHTML = steps
            .map((_, idx) => `<span class="wk-onb-dot ${idx === onbIndex ? "is-active" : ""}"></span>`)
            .join("");
    }

    function finishOnboarding(runPermissions) {
        const role = state.session.role || "s1";
        state.onboardingDone[role] = true;
        saveState();
        $("wkOnboardingModal").hidden = true;
        if (!runPermissions) return;
        if (state.permissions.gps === "unset" && role === "s1") {
            requestPermissionModal("gps", () => {
                if (state.permissions.notifications === "unset") requestPermissionModal("notifications");
            });
        } else if (state.permissions.notifications === "unset") {
            requestPermissionModal("notifications");
        }
    }

    $("wkOnbNext")?.addEventListener("click", () => {
        const steps = state.session.role === "s2" ? onboardingStepsS2 : onboardingStepsS1;
        if (onbIndex < steps.length - 1) {
            onbIndex += 1;
            renderOnboardingStep();
        } else {
            finishOnboarding(true);
        }
    });
    $("wkOnbSkip")?.addEventListener("click", () => finishOnboarding(false));

    /* ----------------------------------------------------------------------
       7. PANTALLA DE ACCESO CON VALIDACIONES EN VIVO
    ---------------------------------------------------------------------- */
    const authMenu = $("wkAuthMenu");
    const loginForm = $("wkLoginForm");
    const registerForm = $("wkRegisterForm");
    const guestForm = $("wkGuestForm");

    function updateGuestBanner() {
        const banner = $("guestInviteBanner");
        if (!banner) return;
        const ownerName = state.primaryOwner?.name || "tu persona de confianza";
        const latestPending = state.contacts.find((c) => c.status === "Invitado");
        const latestAny = latestPending || state.contacts[0];

        if (latestPending) {
            banner.innerHTML = `${ICO.link}<span><strong>Te enviaron un enlace de acompañamiento.</strong> ${esc(ownerName)} te invitó (${esc(latestPending.name)}). Código: <code>${esc(latestPending.inviteCode)}</code>.</span>`;
        } else if (latestAny) {
            banner.innerHTML = `${ICO.link}<span><strong>Acceso como invitado de ${esc(ownerName)}.</strong> Ingresa el enlace o código compartido (activo: <code>${esc(latestAny.inviteCode)}</code>).</span>`;
        } else {
            banner.innerHTML = `${ICO.link}<span>Si <strong>${esc(ownerName)}</strong> te compartió un enlace o código (ej. <code>WK-INV-2026</code>), ingrésalo aquí.</span>`;
        }
    }

    function showAuthStep(step) {
        if (authMenu) authMenu.hidden = step !== "menu";
        if (loginForm) loginForm.hidden = step !== "login";
        if (registerForm) registerForm.hidden = step !== "register";
        if (guestForm) guestForm.hidden = step !== "guest";
        if (step === "guest") updateGuestBanner();
    }

    document.querySelectorAll("[data-open-auth]").forEach((btn) => {
        btn.addEventListener("click", () => showAuthStep(btn.dataset.openAuth));
    });
    document.querySelectorAll("[data-back-auth]").forEach((btn) => {
        btn.addEventListener("click", () => showAuthStep("menu"));
    });

    const regNameEl = $("regName");
    const regEmailEl = $("regEmail");
    const regPhoneEl = $("regPhone");
    const regPhoneConfirmEl = $("regPhoneConfirm");
    const regPassEl = $("regPass");
    const regPassConfirmEl = $("regPassConfirm");

    regNameEl?.addEventListener("blur", () => {
        const val = regNameEl.value.trim();
        if (val.length < 2) setFieldState(regNameEl, $("regNameHint"), "err", "Ingresa tu nombre completo (mínimo 2 letras).");
        else setFieldState(regNameEl, $("regNameHint"), "ok", "Nombre válido.");
    });

    regEmailEl?.addEventListener("input", () => {
        const val = regEmailEl.value.trim().toLowerCase();
        if (!val) {
            setFieldState(regEmailEl, $("regEmailHint"), "", "");
            return;
        }
        if (!isValidEmail(val)) {
            setFieldState(regEmailEl, $("regEmailHint"), "err", "Ingresa un correo real, ej. lucia@gmail.com");
        } else if (state.users.some((u) => u.email.toLowerCase() === val)) {
            setFieldState(regEmailEl, $("regEmailHint"), "err", "Este correo ya está registrado. Inicia sesión.");
        } else {
            setFieldState(regEmailEl, $("regEmailHint"), "ok", "Correo válido y disponible.");
        }
    });

    function checkPhonePair(p1El, p2El, hintEl) {
        if (!p1El || !p2El) return false;
        p1El.value = p1El.value.replace(/\D/g, "").slice(0, 9);
        p2El.value = p2El.value.replace(/\D/g, "").slice(0, 9);
        const v1 = p1El.value;
        const v2 = p2El.value;

        if (!v1 && !v2) {
            setFieldState(p1El, hintEl, "", "");
            p2El.classList.remove("is-valid", "is-invalid");
            return false;
        }
        if (!isValidPhone(v1)) {
            setFieldState(p1El, hintEl, "err", "El celular en Perú debe tener 9 dígitos y empezar con 9.");
            p2El.classList.remove("is-valid", "is-invalid");
            return false;
        }
        if (!v2) {
            setFieldState(p1El, hintEl, "", "Ahora repite el número en «Confirmar celular».");
            return false;
        }
        if (v1 !== v2) {
            p1El.classList.add("is-valid");
            setFieldState(p2El, hintEl, "err", "Los números no coinciden. Revísalos para que te llegue el SMS.");
            return false;
        }
        p1El.classList.remove("is-invalid");
        p1El.classList.add("is-valid");
        setFieldState(p2El, hintEl, "ok", "Número confirmado. Te enviaremos un SMS de validación.");
        return true;
    }

    regPhoneEl?.addEventListener("input", () => checkPhonePair(regPhoneEl, regPhoneConfirmEl, $("regPhoneHint")));
    regPhoneConfirmEl?.addEventListener("input", () => checkPhonePair(regPhoneEl, regPhoneConfirmEl, $("regPhoneHint")));

    const guestPhoneEl = $("guestPhone");
    const guestPhoneConfirmEl = $("guestPhoneConfirm");
    guestPhoneEl?.addEventListener("input", () => checkPhonePair(guestPhoneEl, guestPhoneConfirmEl, $("guestPhoneHint")));
    guestPhoneConfirmEl?.addEventListener("input", () => checkPhonePair(guestPhoneEl, guestPhoneConfirmEl, $("guestPhoneHint")));

    function updatePasswordUI() {
        if (!regPassEl) return;
        const val = regPassEl.value;
        const { rules, score, isStrong } = evaluatePassword(val);

        document.querySelectorAll("#passRules li[data-rule]").forEach((li) => {
            li.classList.toggle("is-met", Boolean(rules[li.dataset.rule]));
        });

        const bar = $("passStrengthBar");
        const txt = $("passStrengthText");
        const widths = ["0%", "20%", "40%", "62%", "82%", "100%"];
        const colors = ["#E11D48", "#E11D48", "#EA580C", "#D97706", "#0E7C73", "#15803D"];
        const labels = ["Seguridad: pendiente", "Muy débil", "Débil", "Media", "Casi segura", "Contraseña segura"];

        if (bar) {
            bar.style.width = widths[score];
            bar.style.background = colors[score];
        }
        if (txt) {
            txt.textContent = labels[score];
            txt.style.color = score === 0 ? "#5C5270" : colors[score];
        }

        regPassEl.classList.toggle("is-valid", isStrong);
        regPassEl.classList.toggle("is-invalid", val.length > 0 && !isStrong);
        if (regPassConfirmEl && regPassConfirmEl.value) checkPassConfirm();
    }

    function checkPassConfirm() {
        if (!regPassEl || !regPassConfirmEl) return false;
        const v1 = regPassEl.value;
        const v2 = regPassConfirmEl.value;
        if (!v2) {
            setFieldState(regPassConfirmEl, $("regPassConfirmHint"), "", "");
            return false;
        }
        if (v1 !== v2) {
            setFieldState(regPassConfirmEl, $("regPassConfirmHint"), "err", "Las contraseñas no coinciden.");
            return false;
        }
        setFieldState(regPassConfirmEl, $("regPassConfirmHint"), "ok", "Las contraseñas coinciden.");
        return true;
    }

    regPassEl?.addEventListener("input", updatePasswordUI);
    regPassConfirmEl?.addEventListener("input", checkPassConfirm);

    const loginEmailEl = $("loginEmail");
    loginEmailEl?.addEventListener("blur", () => {
        const val = loginEmailEl.value.trim().toLowerCase();
        if (!val) setFieldState(loginEmailEl, $("loginEmailHint"), "", "");
        else if (!isValidEmail(val)) setFieldState(loginEmailEl, $("loginEmailHint"), "err", "Formato de correo inválido (ej. nombre@correo.pe).");
        else setFieldState(loginEmailEl, $("loginEmailHint"), "ok", "");
    });

    $("btnAuthAbout")?.addEventListener("click", () => {
        const teamHtml = TEAM_MEMBERS.map(
            (m) => `
            <div style="display:flex;align-items:center;gap:12px;padding:10px;border:1px solid #E4D4F2;border-radius:14px;background:#FBF6FF;">
                <img src="${esc(m.photo)}" alt="${esc(m.name)}" style="width:52px;height:52px;border-radius:12px;object-fit:cover;object-position:center top;flex-shrink:0;">
                <div>
                    <strong style="font-size:13.5px;color:#2C124C;display:block;">${esc(m.name)}</strong>
                    <small style="color:#0E7C73;font-weight:700;display:block;">${esc(m.role)}</small>
                    <small style="color:#5C5270;">${esc(m.career)}</small>
                </div>
            </div>
        `
        ).join("");

        openGenericModal(
            "Quiénes somos · AyniTech",
            `
            <p style="font-size:13.5px;color:#5C5270;">
                <strong>WarmiKallpa</strong> es una iniciativa de <strong>AyniTech</strong> (estudiantes de la UPC) creada para ofrecer alertas silenciosas, mapa de calor colaborativo y acompañamiento seguro en el transporte público de Lima Metropolitana.
            </p>
            <div style="display:flex;flex-direction:column;gap:8px;">${teamHtml}</div>
            <div class="wk-info-note" style="margin-top:4px;">
                ${ICO.phone}
                <span><strong>Canales oficiales 24 h:</strong> Policía Nacional <strong>105</strong> · Línea <strong>100</strong> (MIMP) · Personal ATU en estaciones.</span>
            </div>
            `
        );
    });

    function signInUser(userObj, triggerOnboarding = true) {
        state.session = {
            loggedIn: true,
            role: userObj.role,
            email: userObj.email || "",
            name: userObj.name,
            phone: userObj.phone || "",
            contactId: userObj.contactId || null
        };
        if (userObj.role === "s1") {
            state.primaryOwner = { email: userObj.email, name: userObj.name, phone: userObj.phone };
        }
        state.loginAttempts = { count: 0, lockedUntil: 0 };
        saveState();

        currentTab = "inicio";
        currentExplorarSubtab = userObj.role === "s2" ? "seguimiento" : "mapa";
        renderAppShell();

        if (triggerOnboarding && !state.onboardingDone[userObj.role]) {
            openOnboarding(false);
        }
    }

    $("btnFillDemo")?.addEventListener("click", () => {
        const primary = state.users.find((u) => u.role === "s1") || state.users[0];
        if (!primary) return;
        $("loginEmail").value = primary.email;
        $("loginPass").value = primary.pass;
        $("loginError").hidden = true;
        setFieldState(loginEmailEl, $("loginEmailHint"), "ok", "");
        showToast("Datos completados. Pulsa «Ingresar a mi cuenta».");
    });

    function prefillGuestInvite(specificContact = null) {
        const target =
            specificContact ||
            state.contacts.find((c) => c.status === "Invitado") ||
            state.contacts[0];

        if (target) {
            $("guestCode").value = target.inviteCode || "WK-INV-2026";
            $("guestName").value = target.name || "";
            $("guestPhone").value = target.phone || "";
            $("guestPhoneConfirm").value = target.phone || "";
            checkPhonePair($("guestPhone"), $("guestPhoneConfirm"), $("guestPhoneHint"));
        } else {
            $("guestCode").value = "WK-INV-2026";
            $("guestName").value = "";
            $("guestPhone").value = "";
            $("guestPhoneConfirm").value = "";
        }
        $("guestAdult").checked = true;
        $("guestError").hidden = true;
    }

    $("btnFillGuestInvite")?.addEventListener("click", () => {
        prefillGuestInvite();
        showToast("Invitación cargada. Confirma tus datos y valida tu número.");
    });

    loginForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("loginError");
        const now = Date.now();

        if (state.loginAttempts.lockedUntil > now) {
            const secs = Math.ceil((state.loginAttempts.lockedUntil - now) / 1000);
            err.textContent = `Acceso bloqueado por seguridad. Espera ${secs}s o recupera tu contraseña.`;
            err.hidden = false;
            return;
        }

        const email = $("loginEmail").value.trim().toLowerCase();
        const pass = $("loginPass").value;

        if (!isValidEmail(email)) {
            err.textContent = "Ingresa un correo electrónico con formato válido.";
            err.hidden = false;
            $("loginEmail").focus();
            return;
        }

        const found = state.users.find((u) => u.email.toLowerCase() === email && u.pass === pass);
        if (!found) {
            state.loginAttempts.count += 1;
            if (state.loginAttempts.count >= 3) {
                state.loginAttempts.lockedUntil = Date.now() + 30000;
                state.loginAttempts.count = 0;
                err.textContent = "Varios intentos fallidos. Espera 30 segundos para reintentar.";
            } else {
                err.textContent = "Correo o contraseña incorrectos.";
            }
            err.hidden = false;
            saveState();
            return;
        }

        err.hidden = true;
        loginForm.reset();
        setFieldState(loginEmailEl, $("loginEmailHint"), "", "");
        signInUser(found, true);
    });

    $("btnForgotPass")?.addEventListener("click", () => {
        openGenericModal(
            "Recuperar contraseña",
            `
            <p style="font-size:13.5px;color:#5C5270;">Ingresa tu correo registrado para recibir un enlace temporal de restablecimiento.</p>
            <form id="wkRecoverForm" class="wk-form">
                <div class="wk-field">
                    <label for="recEmail">Correo electrónico</label>
                    <input id="recEmail" type="email" placeholder="tu@correo.pe" required>
                </div>
                <div id="recMsg" class="wk-info-note" hidden></div>
                <button type="submit" class="wk-btn wk-btn-primary wk-btn-pill wk-btn-block">Enviar enlace</button>
            </form>
            `
        );
        $("wkRecoverForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = $("recEmail").value.trim().toLowerCase();
            const msg = $("recMsg");
            if (!isValidEmail(email)) {
                msg.textContent = "Ingresa un correo electrónico válido.";
                msg.hidden = false;
                return;
            }
            msg.textContent = `Si ${email} tiene cuenta, enviamos un enlace temporal vigente por 15 minutos.`;
            msg.hidden = false;
        });
    });

    registerForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("regError");
        const name = regNameEl.value.trim();
        const email = regEmailEl.value.trim().toLowerCase();
        const phone = regPhoneEl.value.trim();
        const phone2 = regPhoneConfirmEl.value.trim();
        const pass = regPassEl.value;
        const pass2 = regPassConfirmEl.value;
        const isAdult = $("regAdult").checked;

        if (name.length < 2) {
            err.textContent = "Ingresa tu nombre completo.";
            err.hidden = false;
            regNameEl.focus();
            return;
        }
        if (!isValidEmail(email)) {
            err.textContent = "Ingresa un correo electrónico válido (ej. lucia@gmail.com).";
            err.hidden = false;
            regEmailEl.focus();
            return;
        }
        if (state.users.some((u) => u.email.toLowerCase() === email)) {
            err.textContent = "Este correo ya está registrado. Intenta iniciar sesión.";
            err.hidden = false;
            regEmailEl.focus();
            return;
        }
        if (!isValidPhone(phone)) {
            err.textContent = "Ingresa un celular válido en Perú (9 dígitos, empieza con 9).";
            err.hidden = false;
            regPhoneEl.focus();
            return;
        }
        if (phone !== phone2) {
            err.textContent = "Los números de celular no coinciden. Corrígelos para recibir tu SMS.";
            err.hidden = false;
            regPhoneConfirmEl.focus();
            return;
        }
        if (!evaluatePassword(pass).isStrong) {
            err.textContent = "Tu contraseña debe cumplir los 5 requisitos de seguridad mostrados arriba.";
            err.hidden = false;
            regPassEl.focus();
            return;
        }
        if (pass !== pass2) {
            err.textContent = "La confirmación de contraseña no coincide.";
            err.hidden = false;
            regPassConfirmEl.focus();
            return;
        }
        if (!isAdult) {
            err.textContent = "WarmiKallpa está disponible solo para mayores de 18 años.";
            err.hidden = false;
            return;
        }

        err.hidden = true;

        openSmsVerification({
            phone,
            sourceInputId: "regPhone",
            onVerified: () => {
                const newUser = { email, pass, role: "s1", name, phone, phoneVerified: true };
                state.users.push(newUser);
                state.onboardingDone.s1 = false;
                registerForm.reset();
                updatePasswordUI();
                setFieldState(regNameEl, $("regNameHint"), "", "");
                setFieldState(regEmailEl, $("regEmailHint"), "", "");
                setFieldState(regPhoneEl, $("regPhoneHint"), "", "");
                setFieldState(regPassConfirmEl, $("regPassConfirmHint"), "", "");
                regPhoneConfirmEl.classList.remove("is-valid", "is-invalid");
                showToast(`Número verificado y cuenta guardada. ¡Bienvenida, ${name}!`);
                signInUser(newUser, true);
            }
        });
    });

    guestForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("guestError");
        const rawCode = $("guestCode").value.trim();
        const name = $("guestName").value.trim();
        const phone = guestPhoneEl.value.trim();
        const phone2 = guestPhoneConfirmEl.value.trim();
        const adult = $("guestAdult").checked;

        const matchCode = rawCode.match(/WK-[A-Z0-9-]+/i);
        const code = (matchCode ? matchCode[0] : rawCode).toUpperCase();

        if (!code || !code.startsWith("WK-")) {
            err.textContent = "Ingresa un enlace o código válido (ej. WK-INV-2026 o el código generado en Contactos).";
            err.hidden = false;
            $("guestCode").focus();
            return;
        }
        if (name.length < 2) {
            err.textContent = "Escribe tu nombre completo.";
            err.hidden = false;
            $("guestName").focus();
            return;
        }
        if (!isValidPhone(phone)) {
            err.textContent = "Ingresa un celular peruano válido (9 dígitos, empieza con 9).";
            err.hidden = false;
            guestPhoneEl.focus();
            return;
        }
        if (phone !== phone2) {
            err.textContent = "Los números de celular no coinciden. Revísalos antes de validar.";
            err.hidden = false;
            guestPhoneConfirmEl.focus();
            return;
        }
        if (!adult) {
            err.textContent = "Confirma que eres mayor de 18 años para continuar.";
            err.hidden = false;
            return;
        }

        err.hidden = true;

        openSmsVerification({
            phone,
            sourceInputId: "guestPhone",
            onVerified: () => {
                let contact =
                    state.contacts.find((c) => (c.inviteCode || "").toUpperCase() === code) ||
                    state.contacts.find((c) => c.phone === phone);

                if (contact) {
                    contact.name = name;
                    contact.phone = phone;
                    contact.status = "Aceptado";
                    contact.canAlert = true;
                    contact.canTrip = true;
                } else {
                    contact = {
                        id: `c-${Date.now()}`,
                        name,
                        relation: "Contacto invitado",
                        phone,
                        inviteCode: code,
                        status: "Aceptado",
                        canAlert: true,
                        canTrip: true
                    };
                    state.contacts.unshift(contact);
                }

                guestForm.reset();
                setFieldState(guestPhoneEl, $("guestPhoneHint"), "", "");
                guestPhoneConfirmEl.classList.remove("is-valid", "is-invalid");
                showToast(`Número validado. Entraste como invitado de ${state.primaryOwner.name}.`);
                signInUser(
                    {
                        role: "s2",
                        name: contact.name,
                        phone: contact.phone,
                        email: `${contact.id}@invitado.warmikallpa.pe`,
                        contactId: contact.id
                    },
                    true
                );
            }
        });
    });

    /* ----------------------------------------------------------------------
       8. NAVEGACIÓN UNIFICADA
    ---------------------------------------------------------------------- */
    const allNavButtons = document.querySelectorAll("[data-tab]");

    function switchTab(tabName) {
        currentTab = tabName;
        ["inicio", "explorar", "ayuda", "configuracion", "perfil"].forEach((v) => {
            const el = document.querySelector(`[data-app-view="${v}"]`);
            if (el) el.hidden = v !== tabName;
        });

        allNavButtons.forEach((btn) => {
            const active = btn.dataset.tab === tabName;
            btn.classList.toggle("is-active", active);
            if (active) btn.setAttribute("aria-current", "page");
            else btn.removeAttribute("aria-current");
        });

        const showLogo = tabName === "inicio";
        if ($("wkHeaderLogo")) $("wkHeaderLogo").hidden = !showLogo;
        if ($("wkHeaderTitleWrap")) $("wkHeaderTitleWrap").hidden = showLogo;

        const titles = {
            inicio: "Inicio",
            explorar: state.session.role === "s1" ? "Mapa de calor" : "Ubicación en vivo",
            ayuda: "Ayuda y recursos",
            configuracion: "Configuración",
            perfil: "Mi perfil"
        };
        if ($("wkHeaderKicker")) {
            $("wkHeaderKicker").textContent = state.settings.discreetMode
                ? "MODO DISCRETO"
                : state.session.role === "s1"
                ? "WARMIKALLPA"
                : "MODO INVITADO";
        }
        if ($("wkHeaderTitle")) $("wkHeaderTitle").textContent = titles[tabName] || "WarmiKallpa";

        if (tabName === "inicio") renderInicio();
        if (tabName === "explorar") renderExplorar();
        if (tabName === "ayuda") renderAyuda();
        if (tabName === "configuracion") renderConfig();
        if (tabName === "perfil") renderPerfil();

        window.scrollTo({ top: 0, behavior: "instant" });
    }

    allNavButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (!state.session.loggedIn) return;
            switchTab(btn.dataset.tab);
        });
    });

    document.querySelectorAll("[data-jump-ayuda]").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (!state.session.loggedIn) return;
            currentAyudaSubtab = btn.dataset.jumpAyuda;
            switchTab("ayuda");
        });
    });

    function renderAppShell() {
        const logged = state.session.loggedIn;
        if ($("wkViewAuth")) $("wkViewAuth").hidden = logged;
        if ($("wkWorkspace")) $("wkWorkspace").hidden = !logged;

        if (!logged) {
            showAuthStep("menu");
            openMessengerWidget(false);
        } else {
            renderMessengerFeed();
            switchTab(currentTab);
        }
        updateChrome();
    }

    /* ----------------------------------------------------------------------
       9. PANTALLA INICIO
    ---------------------------------------------------------------------- */
    function activateSilentAlert(forceOnlineDemo = false) {
        if (state.settings.practiceMode && !forceOnlineDemo) {
            showToast("Modo práctica: alerta simulada sin avisar a tus contactos.");
            return;
        }

        const authorized = state.contacts.filter((c) => c.status === "Aceptado" && c.canAlert);
        const gpsAllowed = forceOnlineDemo || isPermGranted(state.permissions.gps);

        const code = `WK-2026-${String(state.alertCounter).padStart(3, "0")}`;
        state.alertCounter += 1;
        const isOffline = !forceOnlineDemo && Boolean(state.settings.offlineSim);
        const timestamp = nowDateTime();
        const shortTime = nowTime();

        const alertObj = {
            id: code,
            ownerName: state.primaryOwner.name,
            startedAt: timestamp,
            shortTime,
            status: isOffline ? "en_cola" : "enviada",
            statusLabel: isOffline
                ? "Sin señal · se enviará automáticamente al reconectarte"
                : authorized.length
                ? `Enviada a ${authorized.map((c) => c.name).join(", ")}`
                : "Alerta registrada (aún sin contactos aceptados)",
            locationName: gpsAllowed ? state.lastLocation.name : "Ubicación no autorizada",
            lat: gpsAllowed ? state.lastLocation.lat : null,
            lng: gpsAllowed ? state.lastLocation.lng : null,
            gpsAuthorized: gpsAllowed,
            seenByContact: false,
            messages: [
                {
                    sender: "sys",
                    author: "WarmiKallpa",
                    text: isOffline
                        ? `Alerta ${code} guardada localmente sin señal.`
                        : `Alerta silenciosa ${code} enviada desde ${gpsAllowed ? state.lastLocation.name : "ubicación privada"}.`,
                    time: shortTime
                }
            ]
        };

        state.activeAlert = alertObj;
        state.history.unshift({
            id: code,
            type: "alerta",
            title: `Alerta silenciosa · ${alertObj.locationName}`,
            date: timestamp,
            status: isOffline ? "En cola (sin señal)" : "Activa",
            location: alertObj.locationName,
            notes: ""
        });

        saveState();
        renderInicio();
        showToast(
            isOffline
                ? "Sin señal. Tu alerta saldrá en cuanto recuperes conexión."
                : `Alerta ${code} enviada en silencio.`,
            true
        );
    }

    function sendAlertMessage(senderRole, text) {
        const clean = text.trim();
        if (!clean || !state.activeAlert) return;
        state.activeAlert.messages.push({
            sender: senderRole,
            author: state.session.name,
            text: clean,
            time: nowTime()
        });
        if (senderRole === "s2") {
            state.activeAlert.seenByContact = true;
            state.activeAlert.status = "recibida_s2";
            state.activeAlert.statusLabel = `Respondida por ${state.session.name}`;
        }
        saveState();
        renderInicio();
        showToast("Mensaje enviado.");
    }

    function openPinModal() {
        $("wkPinInput").value = "";
        $("wkPinError").hidden = true;
        $("wkPinModal").hidden = false;
        $("wkPinInput").focus();
    }

    $("wkPinClose")?.addEventListener("click", () => {
        $("wkPinModal").hidden = true;
    });

    $("wkPinForm")?.addEventListener("submit", (event) => {
        event.preventDefault();
        if ($("wkPinInput").value.trim() !== state.settings.cancelPin) {
            $("wkPinError").textContent = "Código incorrecto. La alerta continúa activa.";
            $("wkPinError").hidden = false;
            return;
        }
        if (state.activeAlert) {
            const hist = state.history.find((h) => h.id === state.activeAlert.id);
            if (hist) hist.status = `Finalizada (${nowTime()})`;
            state.activeAlert = null;
            saveState();
            $("wkPinModal").hidden = true;
            renderInicio();
            showToast("Alerta finalizada. Avisamos discretamente a tus contactos.");

            openGenericModal(
                "Alerta finalizada",
                `
                <p style="font-size:13.5px;color:#5C5270;">Dejamos de compartir tu ubicación y avisamos a tu red de confianza que estás a salvo.</p>
                <div class="wk-info-note">${ICO.book}<span>Cuando estés en un lugar seguro puedes revisar la guía «Qué hacer después» en Ayuda.</span></div>
                <div class="wk-modal-row" style="margin-top:8px;">
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill" id="btnGuideLater">Más tarde</button>
                    <button type="button" class="wk-btn wk-btn-primary wk-btn-pill" id="btnGuideNow">Ir a Ayuda</button>
                </div>
                `
            );
            $("btnGuideLater")?.addEventListener("click", closeGenericModal);
            $("btnGuideNow")?.addEventListener("click", () => {
                closeGenericModal();
                currentAyudaSubtab = "canales";
                switchTab("ayuda");
            });
        }
    });

    function openCallDialog(label, number, type) {
        openGenericModal(
            `${type === "emergency" ? "Emergencia" : "Orientación"} · ${label}`,
            `
            <p style="font-size:13.5px;color:#5C5270;">Se abrirá el marcador de tu teléfono con el número listo. Tú decides si realizas la llamada.</p>
            <div style="text-align:center;padding:14px;background:#FBF6FF;border-radius:16px;">
                <strong style="font-size:26px;color:#5A1E8A;">${esc(number)}</strong>
                <div style="font-size:12.5px;color:#5C5270;">${esc(label)}</div>
            </div>
            <div class="wk-modal-row" style="margin-top:8px;">
                <button type="button" class="wk-btn wk-btn-outline wk-btn-pill" id="btnCopyNum">Copiar</button>
                <a class="wk-btn wk-btn-fucsia wk-btn-pill" href="tel:${esc(number.replace(/\s+/g, ""))}">${ICO.phone}<span>Llamar</span></a>
            </div>
            `
        );
        $("btnCopyNum")?.addEventListener("click", () => {
            if (navigator.clipboard) navigator.clipboard.writeText(number).catch(() => {});
            showToast(`Número ${number} copiado.`);
            closeGenericModal();
        });
    }

    function openTripPlannerModal() {
        const tripContacts = state.contacts.filter((c) => c.status === "Aceptado" && c.canTrip);
        openGenericModal(
            "Planifica y comparte tu viaje",
            `
            <form id="modalTripForm" class="wk-form">
                <div class="wk-field">
                    <label for="mTripOrigin">Origen</label>
                    <input id="mTripOrigin" value="Estación Matellini (Chorrillos)" required>
                </div>
                <div class="wk-field">
                    <label for="mTripDest">Destino</label>
                    <input id="mTripDest" value="Estación Central (Lima)" required>
                </div>
                <div class="wk-field">
                    <label for="mTripEta">Hora estimada de llegada</label>
                    <input id="mTripEta" type="time" value="08:30" required>
                </div>
                <div>
                    <span class="wk-mini-label">Compartir ubicación con:</span>
                    ${
                        tripContacts.length
                            ? tripContacts
                                  .map(
                                      (c) => `
                                <label class="wk-check-row">
                                    <input type="checkbox" name="mTripContacts" value="${esc(c.id)}" checked>
                                    <span>${esc(c.name)} (${esc(c.relation)})</span>
                                </label>
                            `
                                  )
                                  .join("")
                            : `<p style="font-size:13px;color:#5C5270;">Agrega y vincula al menos un contacto en Perfil para compartir viajes.</p>`
                    }
                </div>
                <button type="submit" class="wk-btn wk-btn-teal wk-btn-pill wk-btn-block">${ICO.route}<span>Iniciar viaje compartido</span></button>
            </form>
            `
        );

        $("modalTripForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const checked = [...document.querySelectorAll('input[name="mTripContacts"]:checked')].map((i) => i.value);
            if (!checked.length) {
                showToast("Selecciona al menos un contacto de confianza aceptado.");
                return;
            }
            const origin = $("mTripOrigin").value.trim();
            const destination = $("mTripDest").value.trim();
            const eta = $("mTripEta").value;
            const names = state.contacts.filter((c) => checked.includes(c.id)).map((c) => c.name);

            const startTrip = () => {
                state.activeTrip = {
                    id: `VJ-${Date.now()}`,
                    ownerName: state.primaryOwner.name,
                    origin,
                    destination,
                    eta,
                    startedAt: nowTime(),
                    contactIds: checked,
                    contactNames: names,
                    lat: state.lastLocation.lat,
                    lng: state.lastLocation.lng
                };
                state.history.unshift({
                    id: state.activeTrip.id,
                    type: "viaje",
                    title: `Viaje compartido · ${origin} → ${destination}`,
                    date: nowDateTime(),
                    status: "En curso",
                    location: `${origin} → ${destination}`,
                    notes: `Compartido con: ${names.join(", ")}`
                });
                saveState();
                closeGenericModal();
                renderInicio();
                showToast("Viaje compartido iniciado.");
            };

            if (state.permissions.gps === "unset") {
                closeGenericModal();
                requestPermissionModal("gps", startTrip);
            } else {
                startTrip();
            }
        });
    }

    function renderInicio() {
        const container = $("wkViewInicio");
        if (!container) return;
        if (state.session.role === "s1") renderInicioS1(container);
        else renderInicioS2(container);
    }

    function renderInicioS1(container) {
        const firstName = state.session.name.split(" ")[0] || "Hola";
        const alert = state.activeAlert;
        const trip = state.activeTrip;

        let html = `<div class="wk-home-shell">
            <div class="wk-home-hero-row">
                <div>
                    <div class="wk-greeting-hi">Hola, ${esc(firstName)}</div>
                    <div class="wk-greeting-title">${state.settings.discreetMode ? "Resumen de hoy." : "Estamos contigo."}</div>
                    <div class="wk-greeting-sub">¿Qué necesitas hacer hoy?</div>
                </div>
                <div class="wk-hero-emblem" aria-hidden="true">${ICO.shield}</div>
            </div>
        `;

        if (state.settings.practiceMode) {
            html += `<div class="wk-info-note" style="background:#FEF3DC;color:#9A5B06;">${ICO.info}<span><strong>Modo práctica activo:</strong> al pulsar el botón solo ensayarás sin avisar a tus contactos.</span></div>`;
        }

        if (!alert) {
            html += `
                <button type="button" class="wk-pill-sos" id="btnAppSosTrigger">
                    ${ICO.heart}
                    <span>${state.settings.discreetMode ? "Guardar nota rápida" : "Pedir ayuda"}</span>
                </button>

                <label class="wk-discreet-pill" for="wkHomeDiscreetToggle">
                    ${ICO.eyeOff}
                    <span>Modo discreto</span>
                    <span class="wk-toggle">
                        <input type="checkbox" id="wkHomeDiscreetToggle" ${state.settings.discreetMode ? "checked" : ""}>
                        <span class="wk-toggle-track"></span>
                    </span>
                </label>
            `;
        } else {
            const msgsHtml = alert.messages
                .map(
                    (m) => `
                    <div class="wk-msg wk-msg-${m.sender}">
                        <div>${esc(m.text)}</div>
                        <span class="wk-msg-meta">${esc(m.author)} · ${esc(m.time)}</span>
                    </div>
                `
                )
                .join("");

            html += `
                <div class="wk-card wk-card-alert">
                    <div class="wk-card-head">
                        <span class="wk-badge wk-badge-pink">${esc(alert.id)}</span>
                        <span class="wk-badge ${alert.status === "en_cola" ? "wk-badge-amber" : "wk-badge-green"}">
                            ${alert.status === "en_cola" ? "En cola" : alert.seenByContact ? "Respondida" : "Enviada"}
                        </span>
                    </div>
                    <h4>${ICO.shieldAlert}<span>${state.settings.discreetMode ? "Registro en curso" : "Alerta silenciosa activa"}</span></h4>
                    <p>
                        <strong>Estado:</strong> ${esc(alert.statusLabel)}<br>
                        <strong>Ubicación:</strong> ${esc(alert.locationName)} · ${esc(alert.shortTime)}
                    </p>
                    ${alert.status === "en_cola" ? `<button type="button" class="wk-btn wk-btn-teal wk-btn-sm" id="btnReconnectNow">Reconectar y enviar ahora</button>` : ""}

                    <div class="wk-msg-feed" id="s1MsgFeed">${msgsHtml}</div>

                    <div class="wk-quick-chips">
                        <button type="button" class="wk-chip-btn" data-quick-msg="Bus lleno, estoy incómoda pero alerta.">Bus lleno</button>
                        <button type="button" class="wk-chip-btn" data-quick-msg="Bajo en la siguiente estación.">Bajo en sig. estación</button>
                        <button type="button" class="wk-chip-btn" data-quick-msg="Por favor llámame ahora.">Llámame ahora</button>
                    </div>

                    <form class="wk-inline-form" id="s1MsgForm">
                        <label class="sr-only" for="s1MsgInput">Mensaje rápido</label>
                        <input id="s1MsgInput" type="text" maxlength="180" placeholder="Escribe un aviso discreto…" required>
                        <button type="submit" class="wk-btn wk-btn-primary wk-btn-sm">${ICO.send}<span>Enviar</span></button>
                    </form>

                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-block" id="btnCancelAlertPin">
                        ${ICO.lock}<span>Finalizar alerta con código</span>
                    </button>
                </div>
            `;
        }

        if (trip) {
            html += `
                <div class="wk-card wk-card-trip">
                    <div class="wk-card-head">
                        <h4>${ICO.route}<span>Viaje compartido activo</span></h4>
                        <span class="wk-badge wk-badge-green">En curso</span>
                    </div>
                    <p><strong>${esc(trip.origin)} → ${esc(trip.destination)}</strong> · Est. ${esc(trip.eta)} · Con: ${esc(trip.contactNames.join(", "))}</p>
                    <button type="button" class="wk-btn wk-btn-green wk-btn-pill wk-btn-block" id="btnFinishTripSafe">
                        ${ICO.check}<span>Llegué a salvo (dejar de compartir)</span>
                    </button>
                </div>
            `;
        }

        html += `
            <div class="wk-home-grid">
                <button type="button" class="wk-home-tile" id="tileMap">
                    <span class="wk-tile-ico pink">${ICO.pin}</span>
                    <span class="wk-tile-label">Mapa de riesgo</span>
                    <span class="wk-tile-chev">${ICO.chevron}</span>
                </button>

                <button type="button" class="wk-home-tile" id="tileContacts">
                    <span class="wk-tile-ico purple">${ICO.users}</span>
                    <span class="wk-tile-label">Contactos de confianza</span>
                    <span class="wk-tile-chev">${ICO.chevron}</span>
                </button>

                <button type="button" class="wk-home-tile" id="tileTrip">
                    <span class="wk-tile-ico pink">${ICO.route}</span>
                    <span class="wk-tile-label">Planifica tu viaje</span>
                    <span class="wk-tile-chev">${ICO.chevron}</span>
                </button>

                <button type="button" class="wk-home-tile" id="tileResources">
                    <span class="wk-tile-ico purple">${ICO.book}</span>
                    <span class="wk-tile-label">Ayuda y videos</span>
                    <span class="wk-tile-chev">${ICO.chevron}</span>
                </button>
            </div>

            <div class="wk-card">
                <h4>${ICO.phone}<span>Líneas oficiales de apoyo</span></h4>
                <div class="wk-emg-grid">
                    <button type="button" class="wk-emg-btn is-emergency" data-call-label="Policía Nacional" data-call-num="105" data-call-type="emergency">
                        <strong>105</strong><small>Policía</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Línea 100 · MIMP" data-call-num="100" data-call-type="orient">
                        <strong>100</strong><small>Orientación</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="ATU Lima" data-call-num="01 203 9000" data-call-type="orient">
                        <strong>ATU</strong><small>Transporte</small>
                    </button>
                </div>
            </div>
        </div>`;

        container.innerHTML = html;

        $("btnAppSosTrigger")?.addEventListener("click", () => {
            if (state.permissions.gps === "unset") {
                requestPermissionModal("gps", () => activateSilentAlert(false));
            } else {
                activateSilentAlert(false);
            }
        });

        $("wkHomeDiscreetToggle")?.addEventListener("change", (e) => {
            state.settings.discreetMode = e.target.checked;
            saveState();
            renderInicio();
            showToast(e.target.checked ? "Modo discreto activado." : "Modo discreto desactivado.");
        });

        $("tileMap")?.addEventListener("click", () => {
            currentExplorarSubtab = "mapa";
            switchTab("explorar");
        });
        $("tileContacts")?.addEventListener("click", () => switchTab("perfil"));
        $("tileTrip")?.addEventListener("click", openTripPlannerModal);
        $("tileResources")?.addEventListener("click", () => {
            currentAyudaSubtab = "videos";
            switchTab("ayuda");
        });

        $("btnReconnectNow")?.addEventListener("click", () => {
            state.settings.offlineSim = false;
            if (state.activeAlert && state.activeAlert.status === "en_cola") {
                state.activeAlert.status = "enviada";
                state.activeAlert.statusLabel = "Conexión recuperada · Alerta enviada";
                state.activeAlert.messages.push({
                    sender: "sys",
                    author: "WarmiKallpa",
                    text: "Señal recuperada. Tu alerta pendiente fue enviada.",
                    time: nowTime()
                });
            }
            saveState();
            renderInicio();
            showToast("Conexión recuperada: alerta enviada.");
        });

        container.querySelectorAll("[data-quick-msg]").forEach((btn) => {
            btn.addEventListener("click", () => sendAlertMessage("s1", btn.dataset.quickMsg));
        });

        $("s1MsgForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const inp = $("s1MsgInput");
            sendAlertMessage("s1", inp.value);
            inp.value = "";
        });

        $("btnCancelAlertPin")?.addEventListener("click", openPinModal);

        $("btnFinishTripSafe")?.addEventListener("click", () => {
            if (!state.activeTrip) return;
            const hist = state.history.find((h) => h.id === state.activeTrip.id);
            if (hist) hist.status = `Finalizado · Llegó a salvo (${nowTime()})`;
            state.activeTrip = null;
            saveState();
            renderInicio();
            showToast("Aviso de llegada enviado. Ubicación detenida.");
        });

        container.querySelectorAll("[data-call-num]").forEach((btn) => {
            btn.addEventListener("click", () =>
                openCallDialog(btn.dataset.callLabel, btn.dataset.callNum, btn.dataset.callType)
            );
        });

        const feed = $("s1MsgFeed");
        if (feed) feed.scrollTop = feed.scrollHeight;
    }

    function renderInicioS2(container) {
        const myContact = getCurrentContactEntry();
        const linked = Boolean(myContact && myContact.status === "Aceptado");
        const ownerName = state.primaryOwner?.name || "tu persona de confianza";
        const firstName = state.session.name.split(" ")[0] || "Hola";

        const canSeeAlert =
            linked &&
            myContact.canAlert &&
            state.activeAlert &&
            state.activeAlert.status !== "en_cola";
        const canSeeTrip =
            linked &&
            myContact.canTrip &&
            state.activeTrip &&
            state.activeTrip.contactIds.includes(myContact.id);

        let html = `<div class="wk-home-shell">
            <div class="wk-home-hero-row">
                <div>
                    <div class="wk-greeting-hi">Hola, ${esc(firstName)}</div>
                    <div class="wk-greeting-title">Modo invitado</div>
                    <div class="wk-greeting-sub">Acompañamiento vinculado con <strong>${esc(ownerName)}</strong></div>
                </div>
                <div class="wk-hero-emblem" aria-hidden="true">${ICO.users}</div>
            </div>
        `;

        if (!linked) {
            html += `
                <div class="wk-card">
                    <h4>${ICO.info}<span>Sin vinculación activa</span></h4>
                    <p>Tu vinculación con ${esc(ownerName)} fue finalizada. Ya no recibes alertas ni ubicaciones.</p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-pill wk-btn-block" id="btnRelinkDemo">
                        ${ICO.link}<span>Volver a vincularme con ${esc(ownerName)}</span>
                    </button>
                </div>
            `;
        } else if (canSeeAlert) {
            const alert = state.activeAlert;
            const msgsHtml = alert.messages
                .map(
                    (m) => `
                    <div class="wk-msg wk-msg-${m.sender}">
                        <div>${esc(m.text)}</div>
                        <span class="wk-msg-meta">${esc(m.author)} · ${esc(m.time)}</span>
                    </div>
                `
                )
                .join("");

            html += `
                <div class="wk-card wk-card-alert">
                    <div class="wk-card-head">
                        <span class="wk-badge wk-badge-pink">Alerta recibida</span>
                        <span class="wk-badge wk-badge-purple">${esc(alert.id)}</span>
                    </div>
                    <h4>${ICO.shieldAlert}<span>${esc(ownerName)} pidió apoyo</span></h4>
                    <p>
                        <strong>Hora:</strong> ${esc(alert.startedAt)}<br>
                        <strong>Ubicación autorizada:</strong> ${
                            alert.gpsAuthorized ? esc(alert.locationName) : "Ubicación no compartida."
                        }
                    </p>
                    <button type="button" class="wk-btn wk-btn-fucsia wk-btn-pill wk-btn-block" id="s2SeeMapBtn">
                        ${ICO.pin}<span>Localizar alerta en el mapa</span>
                    </button>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="s2SeeGuideBtn">
                        ${ICO.book}<span>Ver recomendaciones: ¿Cómo ayudar?</span>
                    </button>

                    <div class="wk-msg-feed" id="s2MsgFeed">${msgsHtml}</div>

                    <div class="wk-quick-chips">
                        <button type="button" class="wk-chip-btn" data-s2-msg="Recibí tu alerta, estoy atento. Acércate al personal de estación.">Estoy atento</button>
                        <button type="button" class="wk-chip-btn" data-s2-msg="Te llamo ahora, mantén la calma.">Te llamo ahora</button>
                        <button type="button" class="wk-chip-btn" data-s2-msg="Voy en camino hacia tu ubicación.">Voy en camino</button>
                    </div>

                    <form class="wk-inline-form" id="s2MsgForm">
                        <label class="sr-only" for="s2MsgInput">Responder</label>
                        <input id="s2MsgInput" type="text" maxlength="180" placeholder="Escribe un mensaje de apoyo…" required>
                        <button type="submit" class="wk-btn wk-btn-teal wk-btn-sm">${ICO.send}<span>Responder</span></button>
                    </form>
                </div>
            `;
        } else {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>${ICO.shield}<span>Vinculado con ${esc(ownerName)}</span></h4>
                        <span class="wk-badge wk-badge-green">${ICO.check}<span>Activo</span></span>
                    </div>
                    <p>No hay alertas activas en este momento. Puedes probar cómo verías una alerta entrante y localizarla en el mapa:</p>
                    <button type="button" class="wk-btn wk-btn-fucsia wk-btn-pill wk-btn-block" id="btnSimReceiveAlert">
                        ${ICO.bell}<span>Simular alerta recibida</span>
                    </button>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-block" id="s2GoGuideIdle">
                        ${ICO.book}<span>Recomendaciones para ofrecer apoyo</span>
                    </button>
                </div>
            `;
        }

        if (canSeeTrip) {
            html += `
                <div class="wk-card wk-card-trip">
                    <div class="wk-card-head">
                        <h4>${ICO.route}<span>Viaje compartido en curso</span></h4>
                        <span class="wk-badge wk-badge-green">En trayecto</span>
                    </div>
                    <p><strong>${esc(ownerName)}:</strong> ${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)} (Est. ${esc(state.activeTrip.eta)})</p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-pill wk-btn-block" id="s2SeeTripMap">
                        ${ICO.pin}<span>Localizar viaje en el mapa</span>
                    </button>
                </div>
            `;
        }

        if (linked) {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>${ICO.lock}<span>¿Qué información recibes?</span></h4>
                        <span class="wk-badge wk-badge-purple">Privacidad</span>
                    </div>
                    <p>
                        • <strong>Alertas silenciosas:</strong> hora y ubicación solo mientras la alerta siga activa.<br>
                        • <strong>Viajes compartidos:</strong> trayecto temporal hasta confirmar su llegada.<br>
                        • <strong>Sin rastreo continuo:</strong> fuera de esos momentos su ubicación es privada.
                    </p>
                    <button type="button" class="wk-btn wk-btn-danger wk-btn-sm" id="s2QuickUnlink">
                        ${ICO.trash}<span>Finalizar vinculación</span>
                    </button>
                </div>
            `;
        }

        html += `
            <div class="wk-card">
                <h4>${ICO.phone}<span>Líneas oficiales</span></h4>
                <div class="wk-emg-grid">
                    <button type="button" class="wk-emg-btn is-emergency" data-call-label="Policía Nacional" data-call-num="105" data-call-type="emergency">
                        <strong>105</strong><small>Policía</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Línea 100 · MIMP" data-call-num="100" data-call-type="orient">
                        <strong>100</strong><small>Orientación</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="ATU Lima" data-call-num="01 203 9000" data-call-type="orient">
                        <strong>ATU</strong><small>Transporte</small>
                    </button>
                </div>
            </div>
        </div>`;

        container.innerHTML = html;

        $("btnSimReceiveAlert")?.addEventListener("click", () => {
            activateSilentAlert(true);
            showToast("Alerta recibida para revisión.", true);
        });

        $("btnRelinkDemo")?.addEventListener("click", () => {
            const newC = {
                id: `c-${Date.now()}`,
                name: state.session.name,
                relation: "Contacto invitado",
                phone: state.session.phone,
                inviteCode: generateInviteCode(),
                status: "Aceptado",
                canAlert: true,
                canTrip: true
            };
            state.contacts.unshift(newC);
            state.session.contactId = newC.id;
            saveState();
            renderInicio();
            showToast("Vinculación reactivada.");
        });

        $("s2QuickUnlink")?.addEventListener("click", openUnlinkConfirmModal);
        $("s2SeeMapBtn")?.addEventListener("click", () => {
            currentExplorarSubtab = "seguimiento";
            switchTab("explorar");
        });
        $("s2SeeTripMap")?.addEventListener("click", () => {
            currentExplorarSubtab = "seguimiento";
            switchTab("explorar");
        });
        $("s2SeeGuideBtn")?.addEventListener("click", () => {
            currentAyudaSubtab = "canales";
            switchTab("ayuda");
        });
        $("s2GoGuideIdle")?.addEventListener("click", () => {
            currentAyudaSubtab = "canales";
            switchTab("ayuda");
        });

        container.querySelectorAll("[data-s2-msg]").forEach((btn) => {
            btn.addEventListener("click", () => sendAlertMessage("s2", btn.dataset.s2Msg));
        });

        $("s2MsgForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const inp = $("s2MsgInput");
            sendAlertMessage("s2", inp.value);
            inp.value = "";
        });

        container.querySelectorAll("[data-call-num]").forEach((btn) => {
            btn.addEventListener("click", () =>
                openCallDialog(btn.dataset.callLabel, btn.dataset.callNum, btn.dataset.callType)
            );
        });

        const feed = $("s2MsgFeed");
        if (feed) feed.scrollTop = feed.scrollHeight;
    }

    function openUnlinkConfirmModal() {
        const ownerName = state.primaryOwner?.name || "la usuaria";
        openGenericModal(
            "Finalizar vinculación",
            `
            <p style="font-size:13.5px;color:#5C5270;">Al finalizar tu vinculación con <strong>${esc(ownerName)}</strong>, dejarás de recibir sus alertas y su ubicación compartida.</p>
            <div class="wk-modal-row" style="margin-top:10px;">
                <button type="button" class="wk-btn wk-btn-outline wk-btn-pill" id="cancelUnlink">Cancelar</button>
                <button type="button" class="wk-btn wk-btn-danger wk-btn-pill" id="confirmUnlink">Desvincular</button>
            </div>
            `
        );
        $("cancelUnlink")?.addEventListener("click", closeGenericModal);
        $("confirmUnlink")?.addEventListener("click", () => {
            const myC = getCurrentContactEntry();
            if (myC) state.contacts = state.contacts.filter((c) => c.id !== myC.id);
            saveState();
            closeGenericModal();
            if (currentTab === "inicio") renderInicio();
            if (currentTab === "perfil") renderPerfil();
            showToast("Vinculación finalizada.");
        });
    }

    /* ----------------------------------------------------------------------
       10. PANTALLA EXPLORAR (MAPA DE CALOR 12 ZONAS + REPORTAR)
    ---------------------------------------------------------------------- */
    let appMap = null;
    let appMapLayer = null;

    function initAppMap() {
        const el = $("wkAppMap");
        if (!el || typeof L === "undefined") return;

        if (!appMap) {
            appMap = L.map("wkAppMap", { zoomControl: true }).setView([-12.055, -76.995], 11);
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "&copy; OpenStreetMap",
                maxZoom: 19
            }).addTo(appMap);
            appMapLayer = L.layerGroup().addTo(appMap);

            appMap.on("click", (ev) => {
                if (state.session.role !== "s1") return;
                state.lastLocation = {
                    name: `Punto marcado (${ev.latlng.lat.toFixed(4)}, ${ev.latlng.lng.toFixed(4)})`,
                    lat: ev.latlng.lat,
                    lng: ev.latlng.lng
                };
                saveState();
                renderAppMapMarkers();
                showToast("Ubicación de referencia actualizada.");
            });
        }

        renderAppMapMarkers();
        setTimeout(() => appMap.invalidateSize(), 180);
    }

    function renderAppZoneRadar(filteredReports) {
        const radar = $("wkAppZoneRadar");
        if (!radar) return;
        const showZones = state.session.role === "s1" || currentExplorarSubtab === "mapa-general";
        if (!showZones) {
            radar.hidden = true;
            return;
        }
        radar.hidden = false;
        radar.innerHTML = filteredReports
            .map(
                (r) => `
                <button type="button" class="wk-radar-chip ${selectedRadarId === r.id ? "is-active" : ""}" data-app-radar="${esc(r.id)}">
                    <span class="wk-radar-dot" style="background:${selectedRadarId === r.id ? "#FFFFFF" : r.color}"></span>
                    <span>${esc(r.shortName || r.zone)}</span>
                </button>
            `
            )
            .join("");

        radar.querySelectorAll("[data-app-radar]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const rep = state.reports.find((x) => x.id === btn.dataset.appRadar);
                if (!rep || !appMap) return;
                selectedRadarId = rep.id;
                renderAppZoneRadar(filteredReports);
                appMap.flyTo([rep.lat, rep.lng], 14, { duration: 0.75 });
                renderZoneDetailCard(rep);
            });
        });
    }

    function renderAppMapMarkers() {
        if (!appMap || !appMapLayer || typeof L === "undefined") return;
        appMapLayer.clearLayers();
        const detailBox = $("wkAppZoneDetail");
        const ownerName = state.primaryOwner?.name || "la usuaria";

        if (state.session.role === "s2" && currentExplorarSubtab === "seguimiento") {
            renderAppZoneRadar([]);
            const myC = getCurrentContactEntry();
            const linked = Boolean(myC && myC.status === "Aceptado");
            const hasAlertGps =
                linked &&
                myC.canAlert &&
                state.activeAlert &&
                state.activeAlert.status !== "en_cola" &&
                state.activeAlert.gpsAuthorized &&
                state.activeAlert.lat;
            const hasTrip =
                linked && myC.canTrip && state.activeTrip && state.activeTrip.contactIds.includes(myC.id);

            if (hasAlertGps) {
                const pos = [state.activeAlert.lat, state.activeAlert.lng];
                L.circle(pos, { radius: 420, stroke: false, fillColor: "#FB7185", fillOpacity: 0.35 }).addTo(appMapLayer);
                L.circleMarker(pos, { radius: 11, color: "#BE123C", fillColor: "#E11D48", fillOpacity: 0.9 })
                    .bindPopup(`<strong>Alerta de ${esc(ownerName)}</strong><br>${esc(state.activeAlert.locationName)}`)
                    .addTo(appMapLayer)
                    .openPopup();
                appMap.flyTo(pos, 14, { duration: 0.7 });
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-alert">
                            <h4>${ICO.pin}<span>Ubicación autorizada por alerta</span></h4>
                            <p>${esc(state.activeAlert.locationName)} · Actualizado: ${esc(state.activeAlert.shortTime)}</p>
                            <small style="color:#5C5270;">Dejará de mostrarse al finalizar la alerta.</small>
                        </div>
                    `;
                }
            } else if (hasTrip) {
                const pos = [state.activeTrip.lat, state.activeTrip.lng];
                L.circle(pos, { radius: 360, stroke: false, fillColor: "#5EEAD4", fillOpacity: 0.35 }).addTo(appMapLayer);
                L.circleMarker(pos, { radius: 10, color: "#0E7C73", fillColor: "#0E7C73", fillOpacity: 0.9 })
                    .bindPopup(`<strong>Viaje de ${esc(ownerName)}</strong><br>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)}`)
                    .addTo(appMapLayer)
                    .openPopup();
                appMap.flyTo(pos, 13, { duration: 0.7 });
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-trip">
                            <h4>${ICO.route}<span>Viaje compartido en curso</span></h4>
                            <p>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)} (Est. ${esc(state.activeTrip.eta)})</p>
                        </div>
                    `;
                }
            } else {
                appMap.setView([-12.0567, -77.0365], 12);
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card">
                            <h4>${ICO.lock}<span>Ubicación privada por el momento</span></h4>
                            <p>${esc(ownerName)} no tiene una alerta ni un viaje compartido activo contigo ahora.</p>
                        </div>
                    `;
                }
            }
            return;
        }

        const filtered = state.reports.filter((r) => {
            const okT = appMapFilterTransport === "todos" || r.transport === appMapFilterTransport;
            const okS = appMapFilterSlot === "todos" || r.slot === appMapFilterSlot;
            return okT && okS;
        });

        renderAppZoneRadar(filtered);

        filtered.forEach((rep) => {
            const esSinDatos = rep.level === "sindatos";
            const baseR = rep.level === "alto" ? 1050 : rep.level === "medio" ? 880 : 760;

            if (!esSinDatos) {
                L.circle([rep.lat, rep.lng], {
                    radius: baseR,
                    stroke: false,
                    fillColor: rep.colorHalo || rep.color,
                    fillOpacity: 0.27,
                    interactive: false
                }).addTo(appMapLayer);

                L.circle([rep.lat, rep.lng], {
                    radius: baseR * 0.62,
                    stroke: false,
                    fillColor: rep.colorMedio || rep.color,
                    fillOpacity: 0.42,
                    interactive: false
                }).addTo(appMapLayer);
            }

            const core = L.circle([rep.lat, rep.lng], {
                radius: esSinDatos ? 520 : baseR * 0.34,
                color: rep.color,
                fillColor: rep.color,
                fillOpacity: esSinDatos ? 0.22 : 0.65,
                weight: 2,
                dashArray: esSinDatos ? "5 5" : null
            });

            core.bindTooltip(`${rep.shortName || rep.levelLabel}`, {
                permanent: true,
                direction: "top",
                offset: [0, -6],
                className: "zona-etiqueta"
            });

            core.on("click", () => {
                selectedRadarId = rep.id;
                renderAppZoneRadar(filtered);
                renderZoneDetailCard(rep);
            });
            core.addTo(appMapLayer);
        });

        if (state.lastLocation && state.lastLocation.lat) {
            L.marker([state.lastLocation.lat, state.lastLocation.lng], { alt: state.lastLocation.name })
                .bindPopup(`<strong>Tu punto actual</strong><br>${esc(state.lastLocation.name)}`)
                .addTo(appMapLayer);
        }

        if (detailBox) {
            if (!filtered.length) {
                detailBox.innerHTML = `<div class="wk-card"><p>Sin reportes para estos filtros.</p></div>`;
            } else {
                const chosen = filtered.find((x) => x.id === selectedRadarId) || filtered[0];
                renderZoneDetailCard(chosen);
            }
        }
    }

    function renderZoneDetailCard(rep) {
        const detailBox = $("wkAppZoneDetail");
        if (!detailBox) return;

        const alreadyConfirmed = rep.confirmedBy.includes(state.session.email);
        const isOwn = rep.authorEmail === state.session.email;

        detailBox.innerHTML = `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>${esc(rep.zone)}</h4>
                    <span class="wk-badge" style="background:${rep.color}20;color:${rep.color};">
                        ${esc(rep.levelLabel)}
                    </span>
                </div>
                <p>
                    <strong>Situación:</strong> ${esc(rep.incidentType)}<br>
                    <strong>Detalle:</strong> ${esc(rep.description)}<br>
                    <strong>Punto de auxilio:</strong> ${esc(rep.helpPoint)}
                </p>
                <small style="color:#5C5270;">Registro colaborativo (${esc(rep.date)}) · ${rep.confirmations} confirmación(es) · Anónimo.</small>
                <div class="wk-modal-row">
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="btnConfirmRep" ${alreadyConfirmed || isOwn ? "disabled" : ""}>
                        ${isOwn ? "Tu reporte" : alreadyConfirmed ? "Confirmado" : "Confirmar"}
                    </button>
                    <button type="button" class="wk-btn wk-btn-ghost wk-btn-sm" id="btnFlagRep">
                        ${rep.flagged ? "En revisión" : "Reportar error"}
                    </button>
                </div>
            </div>
        `;

        $("btnConfirmRep")?.addEventListener("click", () => {
            if (rep.confirmedBy.includes(state.session.email) || isOwn) return;
            rep.confirmations += 1;
            rep.confirmedBy.push(state.session.email);
            saveState();
            renderZoneDetailCard(rep);
            showToast("Confirmación registrada de forma anónima.");
        });

        $("btnFlagRep")?.addEventListener("click", () => {
            rep.flagged = true;
            saveState();
            renderZoneDetailCard(rep);
            showToast("Reporte enviado a revisión.");
        });
    }

    $("wkAppLocateBtn")?.addEventListener("click", () => {
        const doLocate = () => {
            if (!navigator.geolocation) {
                appMap?.flyTo([-12.0567, -77.0365], 14, { duration: 0.7 });
                showToast("Centrado en Estación Central.");
                return;
            }
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    state.lastLocation = {
                        name: "Tu ubicación GPS actual",
                        lat: pos.coords.latitude,
                        lng: pos.coords.longitude
                    };
                    saveState();
                    appMap?.flyTo([pos.coords.latitude, pos.coords.longitude], 15, { duration: 0.8 });
                    renderAppMapMarkers();
                    showToast("Mapa centrado en tu ubicación.");
                },
                () => {
                    state.lastLocation = { name: "Estación Central · Lima", lat: -12.0567, lng: -77.0365 };
                    saveState();
                    appMap?.flyTo([-12.0567, -77.0365], 14, { duration: 0.8 });
                    renderAppMapMarkers();
                    showToast("Mapa centrado en Estación Central.");
                }
            );
        };

        if (!isPermGranted(state.permissions.gps)) {
            requestPermissionModal("gps", (val) => {
                if (isPermGranted(val)) doLocate();
            });
        } else {
            doLocate();
        }
    });

    function renderExplorar() {
        const tabsEl = $("wkExplorarTabs");
        const mapPanel = $("wkExplorarMapPanel");
        const subContent = $("wkExplorarSubContent");
        const filtersEl = $("wkAppMapFilters");
        if (!tabsEl || !mapPanel || !subContent) return;

        const tabs =
            state.session.role === "s1"
                ? [
                      { id: "mapa", label: "Mapa de calor", ico: ICO.flame },
                      { id: "reportar", label: "Reportar zona", ico: ICO.flag }
                  ]
                : [
                      { id: "seguimiento", label: "Ubicación en vivo", ico: ICO.pin },
                      { id: "mapa-general", label: "Mapa de Lima", ico: ICO.flame }
                  ];

        if (!tabs.some((t) => t.id === currentExplorarSubtab)) currentExplorarSubtab = tabs[0].id;

        tabsEl.innerHTML = tabs
            .map(
                (t) => `
                <button type="button" class="wk-subtab ${t.id === currentExplorarSubtab ? "is-active" : ""}" data-subtab="${t.id}">
                    ${t.ico}<span>${esc(t.label)}</span>
                </button>
            `
            )
            .join("");

        tabsEl.querySelectorAll("[data-subtab]").forEach((btn) => {
            btn.addEventListener("click", () => {
                currentExplorarSubtab = btn.dataset.subtab;
                renderExplorar();
            });
        });

        const isMap =
            currentExplorarSubtab === "mapa" ||
            currentExplorarSubtab === "seguimiento" ||
            currentExplorarSubtab === "mapa-general";
        mapPanel.hidden = !isMap;
        subContent.hidden = isMap;

        if (isMap) {
            if (filtersEl) {
                const showFilters = state.session.role === "s1" || currentExplorarSubtab === "mapa-general";
                filtersEl.hidden = !showFilters;
                if (showFilters) {
                    filtersEl.innerHTML = `
                        <select id="appFilterTrans" aria-label="Filtrar por transporte">
                            <option value="todos" ${appMapFilterTransport === "todos" ? "selected" : ""}>Todo transporte</option>
                            <option value="metropolitano" ${appMapFilterTransport === "metropolitano" ? "selected" : ""}>Metropolitano</option>
                            <option value="metro" ${appMapFilterTransport === "metro" ? "selected" : ""}>Metro Línea 1</option>
                            <option value="corredores" ${appMapFilterTransport === "corredores" ? "selected" : ""}>Corredores</option>
                        </select>
                        <select id="appFilterSlot" aria-label="Filtrar por horario">
                            <option value="todos" ${appMapFilterSlot === "todos" ? "selected" : ""}>Todo horario</option>
                            <option value="manana" ${appMapFilterSlot === "manana" ? "selected" : ""}>Mañana (6-9h)</option>
                            <option value="tarde" ${appMapFilterSlot === "tarde" ? "selected" : ""}>Tarde (13-17h)</option>
                            <option value="noche" ${appMapFilterSlot === "noche" ? "selected" : ""}>Noche (18-22h)</option>
                        </select>
                    `;
                    $("appFilterTrans")?.addEventListener("change", (e) => {
                        appMapFilterTransport = e.target.value;
                        renderAppMapMarkers();
                    });
                    $("appFilterSlot")?.addEventListener("change", (e) => {
                        appMapFilterSlot = e.target.value;
                        renderAppMapMarkers();
                    });
                }
            }
            initAppMap();
            return;
        }

        subContent.innerHTML = `
            <div class="wk-home-shell">
                <div class="wk-card">
                    <h4>${ICO.flag}<span>Reportar incidente en el mapa</span></h4>
                    <p>Tu reporte ayuda a otras pasajeras a planificar sus trayectos. Puedes enviarlo de forma anónima.</p>
                    <form id="wkReportForm" class="wk-form" novalidate>
                        <div class="wk-field">
                            <label for="repType">¿Qué ocurrió? *</label>
                            <select id="repType" required>
                                <option value="">Selecciona una opción…</option>
                                <option value="Tocamientos o roces no consentidos">Tocamientos o roces no consentidos</option>
                                <option value="Acoso verbal / comentarios sexuales">Acoso verbal / comentarios sexuales</option>
                                <option value="Persecución en estación o paradero">Persecución en estación o paradero</option>
                                <option value="Exhibicionismo o gestos obscenos">Exhibicionismo o gestos obscenos</option>
                            </select>
                        </div>
                        <div class="wk-field">
                            <label for="repZone">Estación o paradero *</label>
                            <input id="repZone" type="text" value="${esc(state.lastLocation.name)}" required>
                        </div>
                        <div class="wk-field">
                            <label for="repTrans">Sistema de transporte</label>
                            <select id="repTrans">
                                <option value="metropolitano">Metropolitano</option>
                                <option value="metro">Metro de Lima (Línea 1)</option>
                                <option value="corredores">Corredores complementarios</option>
                            </select>
                        </div>
                        <div class="wk-field">
                            <label for="repDesc">Detalles (opcional)</label>
                            <textarea id="repDesc" placeholder="Ej. Ocurrió al abordar en hora punta."></textarea>
                        </div>
                        <label class="wk-check-row">
                            <input type="checkbox" id="repAnon" checked>
                            <span>Publicar de forma anónima (sin mostrar mi nombre).</span>
                        </label>
                        <div id="repErr" class="wk-form-error" hidden></div>
                        <button type="submit" class="wk-btn wk-btn-primary wk-btn-pill wk-btn-block">Enviar reporte</button>
                    </form>
                </div>
            </div>
        `;

        $("wkReportForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const type = $("repType").value;
            const zone = $("repZone").value.trim();
            const transport = $("repTrans").value;
            const desc = $("repDesc").value.trim() || "Incidente reportado por pasajera.";
            const anon = $("repAnon").checked;
            const err = $("repErr");

            if (!type || !zone) {
                err.textContent = "Indica qué ocurrió y la estación o paradero.";
                err.hidden = false;
                return;
            }

            const repId = `REP-${Date.now().toString().slice(-4)}`;
            state.reports.unshift({
                id: repId,
                shortName: zone.slice(0, 15),
                zone,
                transport,
                slot: "manana",
                level: "alto",
                levelLabel: "Calor alto",
                colorHalo: "#FB7185",
                colorMedio: "#F43F5E",
                color: "#BE123C",
                lat: state.lastLocation.lat + (Math.random() - 0.5) * 0.012,
                lng: state.lastLocation.lng + (Math.random() - 0.5) * 0.012,
                incidentType: type,
                description: desc,
                anonymous: anon,
                authorEmail: state.session.email,
                date: nowDateTime(),
                confirmations: 0,
                confirmedBy: [],
                flagged: false,
                helpPoint: "Personal de estación o Comisaría cercana"
            });
            selectedRadarId = repId;
            state.history.unshift({
                id: repId,
                type: "reporte",
                title: `Reporte ${anon ? "(Anónimo)" : ""} · ${zone}`,
                date: nowDateTime(),
                status: "Recibido",
                location: zone,
                notes: `${type}. ${desc}`
            });
            saveState();
            showToast("Reporte registrado y visible en el mapa de calor.");
            currentExplorarSubtab = "mapa";
            renderExplorar();
        });
    }

    /* ----------------------------------------------------------------------
       11. PANTALLA AYUDA (VIDEOS, TABLA DE CANALES, ASISTENTE, FAQ, EQUIPO)
    ---------------------------------------------------------------------- */
    function renderAyuda() {
        const container = $("wkViewAyuda");
        if (!container) return;

        const tabs = [
            { id: "videos", label: "Videos", ico: ICO.play },
            { id: "canales", label: "Guía y canales", ico: ICO.book },
            { id: "asistente", label: "Asistente", ico: ICO.robot },
            { id: "faq", label: "Preguntas", ico: ICO.help },
            { id: "nosotros", label: "Quiénes somos", ico: ICO.users }
        ];

        const tabsHtml = `
            <div class="wk-subtabs" role="tablist" aria-label="Secciones de Ayuda">
                ${tabs
                    .map(
                        (t) => `
                    <button type="button" class="wk-subtab ${t.id === currentAyudaSubtab ? "is-active" : ""}" data-ayuda-tab="${t.id}">
                        ${t.ico}<span>${esc(t.label)}</span>
                    </button>
                `
                    )
                    .join("")}
            </div>
        `;

        let bodyHtml = "";

        if (currentAyudaSubtab === "videos") {
            bodyHtml = `
                <div class="wk-videos-grid">
                    ${VIDEOS_LIST.map(
                        (v) => `
                        <article class="wk-video-card">
                            <div class="wk-video-frame">
                                <iframe
                                    src="${esc(v.embed)}"
                                    title="${esc(v.title)}"
                                    loading="lazy"
                                    referrerpolicy="strict-origin-when-cross-origin"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowfullscreen
                                ></iframe>
                            </div>
                            <div class="wk-video-body">
                                <span class="wk-video-src">${esc(v.src)}</span>
                                <h4>${esc(v.title)}</h4>
                                <p>${esc(v.desc)}</p>
                                <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="wk-link-btn">Ver en YouTube ↗</a>
                            </div>
                        </article>
                    `
                    ).join("")}
                </div>
            `;
        } else if (currentAyudaSubtab === "canales") {
            const tips = [
                { id: "tip-1", title: "Antes de salir", text: "Consulta el mapa de calor según tu horario y mantén actualizada tu red de confianza." },
                { id: "tip-2", title: "Durante el viaje", text: "Ten el botón «Pedir ayuda» listo en Inicio y prioriza viajar cerca de puertas o zonas visibles." },
                { id: "tip-3", title: "En la estación", text: "Ubica al personal orientador de la ATU o efectivos policiales en los accesos." }
            ];

            bodyHtml = `
                <div class="wk-two-col">
                    <div class="wk-card">
                        <h4>${ICO.book}<span>${state.session.role === "s2" ? "Cómo responder a una alerta" : "Qué hacer después de un incidente"}</span></h4>
                        ${
                            state.session.role === "s2"
                                ? `
                            <ol style="padding-left:18px;font-size:13.5px;color:#5C5270;display:flex;flex-direction:column;gap:8px;">
                                <li><strong>Confirma con calma:</strong> envía un mensaje breve desde Inicio sin exigirle hablar en voz alta.</li>
                                <li><strong>Oriéntala a un lugar seguro:</strong> sugiérele bajar en una estación con personal ATU o policía.</li>
                                <li><strong>Respeta sus decisiones:</strong> pregunta si prefiere una llamada, acompañamiento o aviso al 105.</li>
                                <li><strong>Escúchala después:</strong> acompáñala sin culpabilizarla y revisen los canales oficiales.</li>
                            </ol>
                        `
                                : `
                            <ol style="padding-left:18px;font-size:13.5px;color:#5C5270;display:flex;flex-direction:column;gap:8px;">
                                <li><strong>Ponte a salvo:</strong> baja en un espacio concurrido y acércate al personal autorizado. No es tu culpa.</li>
                                <li><strong>Pide compañía:</strong> avisa a tu red de confianza desde Inicio.</li>
                                <li><strong>Guarda detalles luego:</strong> cuando estés segura, anota hora, estación o placa en tu Historial.</li>
                                <li><strong>Conoce tus derechos:</strong> la Ley N.° 30314 sanciona el acoso sexual en espacios públicos y transporte.</li>
                            </ol>
                        `
                        }
                    </div>

                    <div class="wk-card">
                        <h4>${ICO.phone}<span>Directorio oficial (Perú)</span></h4>
                        <div class="wk-table-wrap">
                            <table class="wk-table">
                                <thead>
                                    <tr>
                                        <th>Institución</th>
                                        <th>Contacto</th>
                                        <th>Horario</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Policía Nacional (PNP)</strong></td>
                                        <td>105</td>
                                        <td>24 horas</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Línea 100 · MIMP</strong></td>
                                        <td>100</td>
                                        <td>24 horas (Gratis)</td>
                                    </tr>
                                    <tr>
                                        <td><strong>ATU Lima y Callao</strong></td>
                                        <td>(01) 203-9000</td>
                                        <td>Operación diaria</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Centros Emergencia Mujer</strong></td>
                                        <td>Presencial / CEM</td>
                                        <td>Atención gratuita</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="wk-emg-grid" style="margin-top:4px;">
                            <button type="button" class="wk-emg-btn is-emergency" data-ayuda-call="Policía Nacional" data-num="105" data-ctype="emergency"><strong>105</strong><small>Policía</small></button>
                            <button type="button" class="wk-emg-btn is-orient" data-ayuda-call="Línea 100 · MIMP" data-num="100" data-ctype="orient"><strong>100</strong><small>MIMP 24h</small></button>
                            <button type="button" class="wk-emg-btn is-orient" data-ayuda-call="ATU Lima" data-num="01 203 9000" data-ctype="orient"><strong>ATU</strong><small>Transporte</small></button>
                        </div>
                    </div>

                    <div class="wk-card">
                        <h4>${ICO.bookmark}<span>Consejos de prevención</span></h4>
                        ${tips
                            .map((tip) => {
                                const saved = state.savedTips.includes(tip.id);
                                return `
                                <div class="wk-switch-row">
                                    <div><strong>${esc(tip.title)}</strong><small>${esc(tip.text)}</small></div>
                                    <button type="button" class="wk-chip-btn" data-save-tip="${tip.id}">
                                        ${ICO.bookmark}<span>${saved ? "Guardado" : "Guardar"}</span>
                                    </button>
                                </div>
                            `;
                            })
                            .join("")}
                    </div>
                </div>
            `;
        } else if (currentAyudaSubtab === "asistente") {
            bodyHtml = `<div class="wk-home-shell"><div class="wk-card"><h4>${ICO.robot}<span>Asistente de apoyo</span></h4>${renderChatbotInlineHtml("ayudaBot")}</div></div>`;
        } else if (currentAyudaSubtab === "faq") {
            bodyHtml = `
                <div class="wk-home-shell">
                    <div class="wk-card">
                        <h4>${ICO.help}<span>Preguntas frecuentes</span></h4>
                        <p>Respuestas directas sobre cómo funciona WarmiKallpa y cómo protegemos tu privacidad.</p>
                    </div>
                    ${FAQ_LIST.map(
                        (f, i) => `
                        <details class="wk-faq-item" ${i === 0 ? "open" : ""}>
                            <summary><span>${esc(f.q)}</span>${ICO.chevronDown}</summary>
                            <p>${esc(f.a)}</p>
                        </details>
                    `
                    ).join("")}
                </div>
            `;
        } else if (currentAyudaSubtab === "nosotros") {
            bodyHtml = `
                <div class="wk-card" style="text-align:center;">
                    <h3 style="justify-content:center;font-size:20px;">AyniTech · Equipo WarmiKallpa</h3>
                    <p style="max-width:650px;margin:0 auto;">
                        Somos un equipo multidisciplinario de la Universidad Peruana de Ciencias Aplicadas (UPC) enfocado en diseñar soluciones digitales claras, accesibles y respetuosas con la privacidad para las mujeres que se movilizan por Lima Metropolitana.
                    </p>
                </div>
                <div class="wk-team-grid">
                    ${TEAM_MEMBERS.map(
                        (m) => `
                        <article class="wk-member-card">
                            <div class="wk-member-photo-box">
                                <img src="${esc(m.photo)}" alt="${esc(m.name)}" class="wk-member-photo" loading="lazy">
                                ${m.tag ? `<span class="wk-member-tag">${esc(m.tag)}</span>` : ""}
                            </div>
                            <div class="wk-member-body">
                                <span class="wk-member-role">${esc(m.role)}</span>
                                <h4>${esc(m.name)}</h4>
                                <span class="wk-member-career">${esc(m.career)}</span>
                                <p class="wk-member-desc">${esc(m.desc)}</p>
                            </div>
                        </article>
                    `
                    ).join("")}
                </div>
            `;
        }

        container.innerHTML = tabsHtml + bodyHtml;

        container.querySelectorAll("[data-ayuda-tab]").forEach((btn) => {
            btn.addEventListener("click", () => {
                currentAyudaSubtab = btn.dataset.ayudaTab;
                renderAyuda();
            });
        });

        container.querySelectorAll("[data-ayuda-call]").forEach((btn) => {
            btn.addEventListener("click", () =>
                openCallDialog(btn.dataset.ayudaCall, btn.dataset.num, btn.dataset.ctype)
            );
        });

        container.querySelectorAll("[data-save-tip]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.saveTip;
                if (state.savedTips.includes(id)) state.savedTips = state.savedTips.filter((x) => x !== id);
                else state.savedTips.push(id);
                saveState();
                renderAyuda();
            });
        });

        if (currentAyudaSubtab === "asistente") {
            bindChatbotInlineEvents(container, "ayudaBot", renderAyuda);
        }
    }

    /* ----------------------------------------------------------------------
       12. PANTALLA CONFIGURACIÓN (PERMISOS EN VERDE TIPO APP NATIVA)
    ---------------------------------------------------------------------- */
    function renderPermItemHtml(key, title, iconSvg) {
        const val = state.permissions[key];
        const granted = isPermGranted(val);
        const denied = val === "denied";

        const statusClass = granted ? "is-granted" : denied ? "is-denied" : "";
        const pillText =
            val === "always"
                ? `${ICO.check}<span>Permitido siempre</span>`
                : val === "when_in_use"
                ? `${ICO.check}<span>Permitido al usar la app</span>`
                : denied
                ? `${ICO.xCircle}<span>No permitido</span>`
                : "<span>Sin configurar</span>";
        const btnLabel = granted ? "Cambiar" : "Permitir";

        return `
            <div class="wk-perm-item ${statusClass}">
                <div class="wk-perm-left">
                    <span class="wk-perm-dot-ico">${granted ? ICO.checkCircle : iconSvg}</span>
                    <div>
                        <strong>${esc(title)}</strong>
                        <span class="wk-perm-pill ${statusClass}">${pillText}</span>
                    </div>
                </div>
                <button type="button" class="wk-perm-action-btn" data-req-perm="${key}">
                    ${btnLabel}
                </button>
            </div>
        `;
    }

    function renderConfig() {
        const container = $("wkViewConfig");
        if (!container) return;

        const permKeys = ["gps", "notifications", "contacts"];
        const grantedCount = permKeys.filter((k) => isPermGranted(state.permissions[k])).length;
        const allOk = grantedCount === permKeys.length;

        container.innerHTML = `
            <div class="wk-two-col">
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>${ICO.lock}<span>Permisos del dispositivo</span></h4>
                        <span class="wk-badge ${allOk ? "wk-badge-green" : "wk-badge-purple"}">
                            ${allOk ? ICO.check : ""}<span>${grantedCount} de 3 activos</span>
                        </span>
                    </div>

                    <div class="wk-perm-summary ${allOk ? "is-all-ok" : ""}">
                        ${allOk ? ICO.checkCircle : ICO.info}
                        <span>
                            ${allOk
                                ? "Todos los permisos están permitidos y activos en tu dispositivo."
                                : "Activa los permisos que necesites; se resaltarán en verde al otorgarlos."}
                        </span>
                    </div>

                    ${renderPermItemHtml("gps", "Ubicación / GPS", ICO.pin)}
                    ${renderPermItemHtml("notifications", "Notificaciones discretas", ICO.bell)}
                    ${renderPermItemHtml("contacts", "Contactos del teléfono", ICO.users)}

                    ${
                        !allOk
                            ? `<button type="button" class="wk-btn wk-btn-green wk-btn-pill wk-btn-sm wk-btn-block" id="btnAllowAllPerms">${ICO.check}<span>Permitir todos ahora</span></button>`
                            : ""
                    }
                </div>

                <div class="wk-card">
                    <h4>${ICO.eyeOff}<span>Privacidad y discreción</span></h4>
                    <div class="wk-switch-row">
                        <div><strong>Modo discreto</strong><small>Cambia la pantalla a tonos neutros y oculta mensajes llamativos.</small></div>
                        <label class="wk-toggle">
                            <input type="checkbox" id="cfgDiscreet" ${state.settings.discreetMode ? "checked" : ""}>
                            <span class="wk-toggle-track"></span>
                        </label>
                    </div>
                    <div class="wk-switch-row">
                        <div><strong>Simular sin señal</strong><small>Comprueba cómo la alerta queda en cola cuando no hay internet.</small></div>
                        <label class="wk-toggle">
                            <input type="checkbox" id="cfgOffline" ${state.settings.offlineSim ? "checked" : ""}>
                            <span class="wk-toggle-track"></span>
                        </label>
                    </div>
                </div>

                ${
                    state.session.role === "s1"
                        ? `
                <div class="wk-card">
                    <h4>${ICO.shieldAlert}<span>Opciones de alerta</span></h4>
                    <div class="wk-field">
                        <label for="cfgActivation">Forma de activación</label>
                        <select id="cfgActivation">
                            <option value="one_tap" ${state.settings.activationMode === "one_tap" ? "selected" : ""}>Botón «Pedir ayuda» en Inicio (1 toque)</option>
                            <option value="triple_volume" ${state.settings.activationMode === "triple_volume" ? "selected" : ""}>Gesto discreto: 3 toques botón volumen</option>
                        </select>
                    </div>
                    <div class="wk-switch-row">
                        <div><strong>Modo de práctica</strong><small>Ensaya la alerta sin avisar a tus contactos reales.</small></div>
                        <label class="wk-toggle">
                            <input type="checkbox" id="cfgPractice" ${state.settings.practiceMode ? "checked" : ""}>
                            <span class="wk-toggle-track"></span>
                        </label>
                    </div>
                    <div class="wk-switch-row">
                        <div><strong>Avisos de zonas con calor alto</strong><small>Notificación silenciosa al acercarte a estaciones con más reportes.</small></div>
                        <label class="wk-toggle">
                            <input type="checkbox" id="cfgProximity" ${state.settings.proximityAlerts ? "checked" : ""}>
                            <span class="wk-toggle-track"></span>
                        </label>
                    </div>
                </div>
                `
                        : ""
                }

                <div class="wk-card">
                    <h4>${ICO.info}<span>Guía y equipo</span></h4>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-block" id="btnReopenOnboarding">
                        Ver bienvenida de 3 pasos
                    </button>
                    <button type="button" class="wk-btn wk-btn-soft wk-btn-pill wk-btn-block" id="btnCfgTeam">
                        ${ICO.users}<span>Conoce al equipo AyniTech</span>
                    </button>
                </div>
            </div>
        `;

        container.querySelectorAll("[data-req-perm]").forEach((btn) => {
            btn.addEventListener("click", () => requestPermissionModal(btn.dataset.reqPerm));
        });

        $("btnAllowAllPerms")?.addEventListener("click", () => {
            state.permissions.gps = "always";
            state.permissions.notifications = "always";
            state.permissions.contacts = "always";
            saveState();
            renderConfig();
            showToast("Todos los permisos fueron permitidos y activados.");
        });

        $("cfgDiscreet")?.addEventListener("change", (e) => {
            state.settings.discreetMode = e.target.checked;
            saveState();
            renderAppShell();
            showToast(e.target.checked ? "Modo discreto activado." : "Modo discreto desactivado.");
        });
        $("cfgOffline")?.addEventListener("change", (e) => {
            state.settings.offlineSim = e.target.checked;
            saveState();
            showToast(e.target.checked ? "Sin señal simulado." : "Conexión restaurada.");
        });
        $("cfgActivation")?.addEventListener("change", (e) => {
            state.settings.activationMode = e.target.value;
            saveState();
            showToast("Preferencia guardada.");
        });
        $("cfgPractice")?.addEventListener("change", (e) => {
            state.settings.practiceMode = e.target.checked;
            saveState();
            showToast(e.target.checked ? "Modo práctica activado." : "Modo práctica desactivado.");
        });
        $("cfgProximity")?.addEventListener("change", (e) => {
            state.settings.proximityAlerts = e.target.checked;
            saveState();
        });
        $("btnReopenOnboarding")?.addEventListener("click", () => openOnboarding(true));
        $("btnCfgTeam")?.addEventListener("click", () => {
            currentAyudaSubtab = "nosotros";
            switchTab("ayuda");
        });
    }

    /* ----------------------------------------------------------------------
       13. PANTALLA PERFIL
    ---------------------------------------------------------------------- */
    function openSummaryModal(item) {
        openGenericModal(
            "Resumen personal del caso",
            `
            <p style="font-size:13px;color:#5C5270;">Elige qué datos incluir en tu resumen descargable.</p>
            <div class="wk-form">
                <label class="wk-check-row"><input type="checkbox" id="sumDate" checked> <span>Fecha y hora (${esc(item.date)})</span></label>
                <label class="wk-check-row"><input type="checkbox" id="sumLoc" checked> <span>Ubicación (${esc(item.location)})</span></label>
                <label class="wk-check-row"><input type="checkbox" id="sumNotes" checked> <span>Notas y descripción</span></label>
                <div class="wk-field">
                    <label for="sumAddNotes">Añadir o editar detalles</label>
                    <textarea id="sumAddNotes" placeholder="Ej. Número de bus o detalles útiles…">${esc(item.notes || "")}</textarea>
                </div>
                <div class="wk-info-note">${ICO.info}<span>Este resumen organiza información personal; no reemplaza una denuncia formal.</span></div>
                <button type="button" class="wk-btn wk-btn-primary wk-btn-pill wk-btn-block" id="btnDownloadSummary">${ICO.download}<span>Descargar resumen</span></button>
            </div>
            `
        );

        $("btnDownloadSummary")?.addEventListener("click", () => {
            const notesVal = $("sumAddNotes").value.trim();
            item.notes = notesVal;
            saveState();

            const lines = [
                "RESUMEN PERSONAL — WARMIKALLPA",
                "==============================",
                `Código: ${item.id}`,
                `Tipo: ${item.type.toUpperCase()} · Estado: ${item.status}`,
                $("sumDate").checked ? `Fecha y hora: ${item.date}` : "",
                $("sumLoc").checked ? `Ubicación: ${item.location}` : "",
                $("sumNotes").checked ? `Notas: ${notesVal || "Sin notas"}` : "",
                "",
                "Documento personal de apoyo. No constituye una denuncia automática."
            ].filter(Boolean);

            const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `Resumen-${item.id}.txt`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            showToast(`Resumen ${item.id} descargado.`);
            closeGenericModal();
            renderPerfil();
        });
    }

    function renderPerfil() {
        const container = $("wkViewPerfil");
        if (!container) return;

        const isS1 = state.session.role === "s1";
        let html = `<div class="wk-two-col">
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>${ICO.user}<span>Mis datos</span></h4>
                    <span class="wk-badge ${isS1 ? "wk-badge-purple" : "wk-badge-teal"}">
                        ${isS1 ? "Cuenta principal" : "Modo invitado"}
                    </span>
                </div>
                <form id="wkProfileForm" class="wk-form">
                    <div class="wk-field">
                        <label for="profName">Nombre</label>
                        <input id="profName" type="text" value="${esc(state.session.name)}" required>
                    </div>
                    <div class="wk-field">
                        <label for="profPhone">Celular verificado (9 dígitos)</label>
                        <input id="profPhone" type="tel" maxlength="9" value="${esc(state.session.phone)}" required>
                    </div>
                    <button type="submit" class="wk-btn wk-btn-primary wk-btn-pill wk-btn-sm">Guardar cambios</button>
                </form>
            </div>
        `;

        if (isS1) {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>${ICO.users}<span>Contactos de confianza (${state.contacts.length}/5)</span></h4>
                        <span class="wk-badge wk-badge-green">Enlace activo</span>
                    </div>
                    ${
                        state.contacts.length
                            ? state.contacts
                                  .map(
                                      (c) => `
                                <div style="padding:12px;border:1px solid #E4D4F2;border-radius:16px;display:flex;flex-direction:column;gap:8px;background:#FBF6FF;">
                                    <div class="wk-card-head">
                                        <div>
                                            <strong style="font-size:14.5px;color:#2C124C;">${esc(c.name)}</strong>
                                            <small style="display:block;color:#5C5270;">${esc(c.relation)} · ${esc(c.phone)}</small>
                                            <small style="display:block;color:#15803D;font-weight:700;">${esc(c.status)} · Código: <code>${esc(c.inviteCode)}</code></small>
                                        </div>
                                        <button type="button" class="wk-chip-btn" data-del-contact="${esc(c.id)}">${ICO.trash}<span>Quitar</span></button>
                                    </div>
                                    <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;">
                                        <label class="wk-check-row" style="min-height:30px;">
                                            <input type="checkbox" data-perm-alert="${esc(c.id)}" ${c.canAlert ? "checked" : ""}>
                                            <span>Alertas</span>
                                        </label>
                                        <label class="wk-check-row" style="min-height:30px;">
                                            <input type="checkbox" data-perm-trip="${esc(c.id)}" ${c.canTrip ? "checked" : ""}>
                                            <span>Viaje compartido</span>
                                        </label>
                                    </div>
                                    <div class="wk-modal-row">
                                        <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" data-copy-invite="${esc(c.id)}">${ICO.link}<span>Copiar enlace</span></button>
                                        <button type="button" class="wk-btn wk-btn-teal wk-btn-sm" data-open-as-contact="${esc(c.id)}">Aceptar como ${esc(c.name.split(" ")[0])}</button>
                                    </div>
                                </div>
                            `
                                  )
                                  .join("")
                            : `<p>Aún no tienes contactos. Agrega a una persona abajo para generar su enlace de invitación.</p>`
                    }

                    <form id="wkAddContactForm" class="wk-form" style="margin-top:6px;">
                        <span class="wk-mini-label">Invitar nuevo contacto de confianza</span>
                        <div class="wk-field">
                            <label for="newCName">Nombre</label>
                            <input id="newCName" placeholder="Ej. Carlos, Andrea, Mamá…" required>
                        </div>
                        <div class="wk-field">
                            <label for="newCRel">Parentesco / relación</label>
                            <input id="newCRel" placeholder="Ej. Pareja, Hermano, Amiga" required>
                        </div>
                        <div class="wk-field">
                            <label for="newCPhone">Celular (9 dígitos)</label>
                            <input id="newCPhone" type="tel" maxlength="9" placeholder="912345678" required>
                        </div>
                        <button type="submit" class="wk-btn wk-btn-teal wk-btn-pill wk-btn-sm">${ICO.plus}<span>Crear enlace de invitación</span></button>
                    </form>
                </div>
            `;

            const filteredHist = state.history.filter(
                (h) => historyFilter === "todos" || h.type === historyFilter
            );

            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Mi historial privado</h4>
                        <select id="wkHistFilter" aria-label="Filtrar historial" style="min-height:34px;border-radius:8px;border:1px solid #E4D4F2;padding:2px 8px;font-size:12px;">
                            <option value="todos" ${historyFilter === "todos" ? "selected" : ""}>Todos</option>
                            <option value="alerta" ${historyFilter === "alerta" ? "selected" : ""}>Alertas</option>
                            <option value="viaje" ${historyFilter === "viaje" ? "selected" : ""}>Viajes</option>
                            <option value="reporte" ${historyFilter === "reporte" ? "selected" : ""}>Reportes</option>
                        </select>
                    </div>
                    ${
                        filteredHist.length
                            ? filteredHist
                                  .map(
                                      (h) => `
                                <div style="padding:10px;border:1px solid #EFE2FA;border-radius:12px;display:flex;flex-direction:column;gap:4px;">
                                    <div class="wk-card-head">
                                        <strong style="font-size:13px;color:#2C124C;">${esc(h.title)}</strong>
                                        <span class="wk-badge wk-badge-gray">${esc(h.id)}</span>
                                    </div>
                                    <small style="color:#5C5270;">${esc(h.date)} · ${esc(h.status)}</small>
                                    <button type="button" class="wk-link-btn" style="text-align:left;" data-open-summary="${esc(h.id)}">
                                        Ver o descargar resumen →
                                    </button>
                                </div>
                            `
                                  )
                                  .join("")
                            : `<p>Aún no hay actividad para este filtro.</p>`
                    }
                </div>
            `;
        } else {
            const myEntry = getCurrentContactEntry();
            const ownerName = state.primaryOwner?.name || "Usuaria";

            html += `
                <div class="wk-card">
                    <h4>${ICO.link}<span>Vinculación activa</span></h4>
                    ${
                        myEntry
                            ? `
                        <div style="padding:12px;border:1px solid #E4D4F2;border-radius:14px;">
                            <strong style="color:#2C124C;">${esc(ownerName)}</strong>
                            <p style="margin:4px 0 10px;">
                                Estado: <strong>${esc(myEntry.status)}</strong><br>
                                Permisos: ${myEntry.canAlert ? "Alertas" : ""}${myEntry.canAlert && myEntry.canTrip ? " y " : ""}${myEntry.canTrip ? "Viajes compartidos" : ""}${!myEntry.canAlert && !myEntry.canTrip ? "Ninguno" : ""}
                            </p>
                            <button type="button" class="wk-btn wk-btn-danger wk-btn-sm" id="btnUnlinkS2">
                                ${ICO.trash}<span>Finalizar vinculación</span>
                            </button>
                        </div>
                    `
                            : `<p>No tienes vinculaciones activas.</p>`
                    }
                </div>
            `;
        }

        html += `
            <div class="wk-card">
                <h4>${ICO.lock}<span>Tu cuenta y datos</span></h4>
                <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-sm" id="btnOpenAccountsFromProfile">
                    ${ICO.userPlus}<span>Administrar o agregar cuenta</span>
                </button>
                <button type="button" class="wk-btn wk-btn-soft wk-btn-pill wk-btn-sm" id="btnExportMyData">
                    ${ICO.download}<span>Descargar copia de mis datos</span>
                </button>
                <button type="button" class="wk-btn wk-btn-danger wk-btn-pill wk-btn-sm" id="btnLogoutApp">
                    ${ICO.logout}<span>Cerrar sesión</span>
                </button>
            </div>
        </div>`;

        container.innerHTML = html;

        $("wkProfileForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = $("profName").value.trim();
            const phone = $("profPhone").value.trim();
            if (name.length < 2 || !isValidPhone(phone)) {
                showToast("Ingresa tu nombre y un celular válido de 9 dígitos.");
                return;
            }
            const applySave = () => {
                state.session.name = name;
                state.session.phone = phone;
                if (state.session.role === "s1") {
                    state.primaryOwner.name = name;
                    state.primaryOwner.phone = phone;
                    const u = state.users.find((x) => x.email === state.session.email);
                    if (u) {
                        u.name = name;
                        u.phone = phone;
                    }
                } else {
                    const myC = getCurrentContactEntry();
                    if (myC) {
                        myC.name = name;
                        myC.phone = phone;
                    }
                }
                saveState();
                showToast("Datos guardados correctamente.");
            };

            if (phone !== state.session.phone) {
                openSmsVerification({ phone, sourceInputId: "profPhone", onVerified: applySave });
            } else {
                applySave();
            }
        });

        container.querySelectorAll("[data-perm-alert]").forEach((cb) => {
            cb.addEventListener("change", () => {
                const c = state.contacts.find((x) => x.id === cb.dataset.permAlert);
                if (c) {
                    c.canAlert = cb.checked;
                    saveState();
                    showToast(`Permisos actualizados para ${c.name}.`);
                }
            });
        });

        container.querySelectorAll("[data-perm-trip]").forEach((cb) => {
            cb.addEventListener("change", () => {
                const c = state.contacts.find((x) => x.id === cb.dataset.permTrip);
                if (c) {
                    c.canTrip = cb.checked;
                    saveState();
                    showToast(`Permisos actualizados para ${c.name}.`);
                }
            });
        });

        container.querySelectorAll("[data-copy-invite]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const c = state.contacts.find((x) => x.id === btn.dataset.copyInvite);
                if (!c) return;
                const base = window.location.href.split("#")[0].split("?")[0];
                const link = `${base}?modo=invitado&codigo=${encodeURIComponent(c.inviteCode)}`;
                if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
                showToast(`Enlace copiado (código ${c.inviteCode}).`);
            });
        });

        container.querySelectorAll("[data-open-as-contact]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const c = state.contacts.find((x) => x.id === btn.dataset.openAsContact);
                if (!c) return;
                if (c.status === "Invitado") {
                    logoutToStep("guest");
                    prefillGuestInvite(c);
                    showToast(`Enlace abierto para ${c.name}. Valida el celular para vincular.`);
                } else {
                    signInUser(
                        {
                            role: "s2",
                            name: c.name,
                            phone: c.phone,
                            email: `${c.id}@invitado.warmikallpa.pe`,
                            contactId: c.id
                        },
                        false
                    );
                    showToast(`Ahora estás viendo la app como ${c.name}.`);
                }
            });
        });

        container.querySelectorAll("[data-del-contact]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const c = state.contacts.find((x) => x.id === btn.dataset.delContact);
                if (!c) return;
                openGenericModal(
                    "Quitar contacto",
                    `
                    <p style="font-size:13.5px;color:#5C5270;">¿Seguro que deseas quitar a <strong>${esc(c.name)}</strong>? Dejará de recibir tus alertas y viajes al instante.</p>
                    <div class="wk-modal-row" style="margin-top:10px;">
                        <button type="button" class="wk-btn wk-btn-outline wk-btn-pill" id="cancelDelC">Cancelar</button>
                        <button type="button" class="wk-btn wk-btn-danger wk-btn-pill" id="confirmDelC">Sí, quitar</button>
                    </div>
                    `
                );
                $("cancelDelC")?.addEventListener("click", closeGenericModal);
                $("confirmDelC")?.addEventListener("click", () => {
                    state.contacts = state.contacts.filter((x) => x.id !== c.id);
                    saveState();
                    closeGenericModal();
                    renderPerfil();
                    showToast(`${c.name} fue retirado de tu red.`);
                });
            });
        });

        $("wkAddContactForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            if (state.contacts.length >= 5) {
                showToast("Puedes registrar hasta 5 contactos de confianza.");
                return;
            }
            const name = $("newCName").value.trim();
            const relation = $("newCRel").value.trim();
            const phone = $("newCPhone").value.trim().replace(/\D/g, "");
            if (name.length < 2 || !relation || !isValidPhone(phone)) {
                showToast("Completa nombre, parentesco y un celular peruano válido (9 dígitos).");
                return;
            }
            const newCode = generateInviteCode();
            state.contacts.unshift({
                id: `c-${Date.now()}`,
                name,
                relation,
                phone,
                inviteCode: newCode,
                status: "Invitado",
                canAlert: true,
                canTrip: true
            });
            saveState();
            renderPerfil();
            showToast(`Enlace creado para ${name} (código ${newCode}).`);
        });

        $("wkHistFilter")?.addEventListener("change", (e) => {
            historyFilter = e.target.value;
            renderPerfil();
        });

        container.querySelectorAll("[data-open-summary]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const item = state.history.find((h) => h.id === btn.dataset.openSummary);
                if (item) openSummaryModal(item);
            });
        });

        $("btnUnlinkS2")?.addEventListener("click", openUnlinkConfirmModal);
        $("btnOpenAccountsFromProfile")?.addEventListener("click", openAccountMenuModal);

        $("btnExportMyData")?.addEventListener("click", () => {
            const payload = {
                perfil: state.session,
                permisos: state.permissions,
                contactos: state.contacts,
                historial: state.history,
                exportadoEl: nowDateTime()
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "mis-datos-warmikallpa.json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            showToast("Copia de datos descargada.");
        });

        $("btnLogoutApp")?.addEventListener("click", () => {
            logoutToStep("menu");
            showToast("Sesión cerrada.");
        });
    }

    /* Reiniciar datos locales */
    $("btnQuickReset")?.addEventListener("click", () => {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        state = createDefaultState();
        currentTab = "inicio";
        currentExplorarSubtab = "mapa";
        currentAyudaSubtab = "videos";
        selectedRadarId = null;
        saveState();
        renderAppShell();
        showToast("Aplicación restablecida.");
    });

    /* Arranque inicial (soporta enlaces directos ?modo=invitado&codigo=WK-XXXX) */
    const params = new URLSearchParams(window.location.search);
    const modoParam = params.get("modo");
    const codigoParam = params.get("codigo");

    if (modoParam === "invitado") {
        logoutToStep("guest");
        if (codigoParam) {
            const matched = state.contacts.find(
                (c) => (c.inviteCode || "").toUpperCase() === codigoParam.toUpperCase()
            );
            if (matched) prefillGuestInvite(matched);
            else if ($("guestCode")) $("guestCode").value = codigoParam.toUpperCase();
        }
    } else {
        renderAppShell();
    }
});
