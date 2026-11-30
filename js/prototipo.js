/* ==========================================================================
   WARMIKALLPA — APLICACIÓN COMPLETA RESPONSIVE (CELULAR, TABLET Y LAPTOP)
   - Sin cuentas de ejemplo precargadas ni simulaciones
   - Buscador en tiempo real (barra lateral en laptop + lupa en móvil)
   - Chatbot Messenger inteligente con detección de zonas e intenciones
   - Invitaciones con mensaje listo para compartir (enlace + código)
   - Vista de invitado enfocada en la ubicación de la usuaria que invitó
   - Permisos con estado visual en verde y validaciones en vivo
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "wk_app_full_v9";
    const $ = (id) => document.getElementById(id);

    /* ----------------------------------------------------------------------
       1. ÍCONOS SVG VECTORIALES Y UTILIDADES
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
        robot: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="4"/><line x1="12" y1="8" x2="12" y2="4"/><circle cx="12" cy="3" r="1.2" fill="currentColor"/><circle cx="9" cy="14" r="1.2" fill="currentColor"/><circle cx="15" cy="14" r="1.2" fill="currentColor"/><line x1="9.5" y1="17.5" x2="14.5" y2="17.5"/></svg>`,
        help: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        search: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
        flame: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
        flag: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
        lock: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        download: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
        logout: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
        login: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
        info: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
        trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
        send: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
        eye: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
        eyeOff: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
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

    function extractInviteCode(raw) {
        const clean = String(raw || "").trim();
        const match = clean.match(/WK-[A-Z0-9-]+/i);
        return match ? match[0].toUpperCase() : "";
    }

    function copyTextToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        }
        return Promise.resolve(fallbackCopy(text));
    }

    function fallbackCopy(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try {
            document.execCommand("copy");
        } catch (_) {}
        document.body.removeChild(ta);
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
       3. ESTADO PERSISTENTE LIMPIO (SIN CUENTA DE EJEMPLO PRECARGADA)
    ---------------------------------------------------------------------- */
    function createDefaultState() {
        return {
            session: {
                loggedIn: false,
                role: null,
                email: "",
                name: "",
                phone: "",
                contactId: null,
                linkedOwnerEmail: "",
                linkedOwnerName: ""
            },
            users: [],
            loginAttempts: { count: 0, lockedUntil: 0 },
            onboardingDone: { s1: false, s2: false },
            permissions: { gps: "unset", notifications: "unset", contacts: "unset" },
            settings: {
                discreetMode: false,
                activationMode: "one_tap",
                proximityAlerts: true,
                cancelPin: "1234"
            },
            contacts: [],
            activeAlert: null,
            activeTrip: null,
            alertCounter: 1,
            history: [],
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
                    text: "Hola, soy el asistente de WarmiKallpa. Puedes preguntarme cómo usar la app paso a paso, consultar zonas del mapa (por ejemplo Gamarra, Ate o Miraflores), cómo invitar contactos, permisos, modo discreto o líneas oficiales (105 y 100).",
                    time: nowTime()
                }
            ],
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

    function getMyContacts() {
        if (state.session.role !== "s1") return [];
        return state.contacts.filter((c) => !c.ownerEmail || c.ownerEmail === state.session.email);
    }

    function getCurrentContactEntry() {
        if (!state.session.loggedIn || state.session.role !== "s2") return null;
        return (
            state.contacts.find((c) => c.id === state.session.contactId) ||
            state.contacts.find((c) => c.phone && c.phone === state.session.phone) ||
            null
        );
    }

    function getLinkedOwnerForGuest() {
        const myC = getCurrentContactEntry();
        if (myC && myC.ownerEmail) {
            const u = state.users.find((x) => x.email === myC.ownerEmail);
            return {
                email: myC.ownerEmail,
                name: (u && u.name) || myC.ownerName || "tu persona de confianza"
            };
        }
        if (state.session.linkedOwnerName) {
            return {
                email: state.session.linkedOwnerEmail || "",
                name: state.session.linkedOwnerName
            };
        }
        const firstUser = state.users[0];
        return {
            email: firstUser ? firstUser.email : "",
            name: firstUser ? firstUser.name : "la usuaria que te invitó"
        };
    }

    /* ----------------------------------------------------------------------
       4. MOTOR DE BÚSQUEDA REAL (BARRA IZQUIERDA + LUPA MÓVIL)
    ---------------------------------------------------------------------- */
    function buildSearchIndex() {
        const items = [];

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

        getMyContacts().forEach((c) => {
            items.push({
                id: `contact-${c.id}`,
                title: c.name,
                subtitle: `Contacto de confianza · ${c.relation} · ${c.status}`,
                keywords: `${c.name} ${c.relation} ${c.phone} ${c.inviteCode} contacto confianza invitado enlace`,
                icon: ICO.users,
                action: () => switchTab("perfil")
            });
        });

        const actions = [
            {
                id: "act-guia",
                title: "Guía paso a paso de WarmiKallpa",
                subtitle: "Cómo usar cada función de la app",
                keywords: "guia paso a paso tutorial como usar funciona ayuda recursos",
                icon: ICO.book,
                action: () => { window.location.href = "recursos.html#guia-app"; }
            },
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
                    if (state.session.role === "s1") {
                        currentExplorarSubtab = "reportar";
                        switchTab("explorar");
                    } else {
                        currentExplorarSubtab = "mapa-general";
                        switchTab("explorar");
                    }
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
                id: "act-videos",
                title: "Videos de prevención",
                subtitle: "Recursos · ATU, Poder Judicial y Calandria",
                keywords: "videos prevencion youtube derechos metropolitano",
                icon: ICO.play,
                action: () => { window.location.href = "recursos.html#videos-prevencion"; }
            },
            {
                id: "act-faq",
                title: "Preguntas frecuentes",
                subtitle: "Recursos · Dudas sobre privacidad y uso",
                keywords: "preguntas frecuentes faq dudas",
                icon: ICO.help,
                action: () => { window.location.href = "recursos.html#preguntas-frecuentes"; }
            },
            {
                id: "act-team",
                title: "Quiénes somos · Equipo AyniTech",
                subtitle: "Recursos · Integrantes y propósito",
                keywords: "quienes somos equipo aynitech upc creadores",
                icon: ICO.users,
                action: () => { window.location.href = "recursos.html#quienes-somos"; }
            },
            {
                id: "act-perm",
                title: "Permisos del dispositivo",
                subtitle: "Configuración · Ver o activar permisos",
                keywords: "permisos gps ubicacion notificaciones contactos configuracion ajustes",
                icon: ICO.lock,
                action: () => switchTab("configuracion")
            },
            {
                id: "act-bot",
                title: "Abrir asistente robot (Chatbot)",
                subtitle: "Chat de orientación inmediata",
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
                ["act-guia", "act-sos", "zone-rep-10", "zone-rep-4", "act-105", "act-perm"].includes(x.id)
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
            container.innerHTML = `<div class="wk-search-empty">No encontramos resultados para «${esc(query)}». Prueba con «Guía», «Ate», «Gamarra», «105» o «Permisos».</div>`;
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
        if (sideSearchBox && !sideSearchBox.contains(e.target)) closeSideSearch();
    });

    $("wkTopSearchBtn")?.addEventListener("click", () => {
        openGenericModal(
            "Buscar en WarmiKallpa",
            `
            <div class="wk-search-box" style="margin-bottom:8px;">
                <span class="wk-search-ico">${ICO.search}</span>
                <input id="wkModalSearchInput" type="search" autocomplete="off" placeholder="Busca zonas (Ate, Gamarra…), guía, 105…">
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
       5. CHATBOT INTELIGENTE ESTILO MESSENGER CON RESPUESTAS PRECISAS
    ---------------------------------------------------------------------- */
    const chatFab = $("wkChatFab");
    const chatWidget = $("wkChatWidget");
    const chatFeed = $("wkChatFeed");
    const chatForm = $("wkChatForm");
    const chatInput = $("wkChatInput");

    function findMentionedZone(qNorm) {
        const aliases = [
            { id: "rep-1", keys: ["naranjal", "independencia", "comas"] },
            { id: "rep-2", keys: ["bayovar", "sjl", "san juan de lurigancho"] },
            { id: "rep-3", keys: ["gamarra", "aviacion", "victoria"] },
            { id: "rep-4", keys: ["santa anita", "ovalo santa anita", "carretera central"] },
            { id: "rep-5", keys: ["ceres", "vitarte"] },
            { id: "rep-6", keys: ["estacion central", "centro de lima", "alfonso ugarte"] },
            { id: "rep-7", keys: ["los jardines", "jardines"] },
            { id: "rep-8", keys: ["javier prado", "san isidro", "corredor rojo"] },
            { id: "rep-9", keys: ["matellini", "chorrillos"] },
            { id: "rep-10", keys: ["jesus maria", "salaverry", "campo de marte"] },
            { id: "rep-11", keys: ["miraflores", "ricardo palma"] },
            { id: "rep-12", keys: ["huaycan"] }
        ];

        for (const a of aliases) {
            if (a.keys.some((k) => qNorm.includes(k))) {
                return state.reports.find((r) => r.id === a.id) || null;
            }
        }
        if (qNorm.includes("ate")) {
            return {
                multi: state.reports.filter((r) => normalizeText(r.zone).includes("ate"))
            };
        }
        return null;
    }

    function getBotReply(query) {
        const q = normalizeText(query).trim();
        if (!q) return "Escribe tu consulta y con gusto te ayudo.";

        /* 1. Emergencia inmediata (máxima prioridad) */
        if (/\b(peligro|socorro|auxilio|emergencia|urgente|me estan acosando|me acosan|me tocan|tocamiento|tocamientos|me sigue|me siguen|tengo miedo|ayuda ahora|necesito ayuda ahora)\b/.test(q)) {
            return "Si estás en riesgo en este momento:\n1) Aléjate hacia una zona iluminada, al conductor, personal de estación o efectivo policial.\n2) Pulsa «Pedir ayuda» en Inicio para avisar en silencio a tus contactos.\n3) Si necesitas intervención inmediata, llama al 105 (Policía Nacional) o acude al orientador ATU más cercano.";
        }

        /* 2. Consulta sobre una zona específica de Lima */
        const zoneHit = findMentionedZone(q);
        if (zoneHit) {
            if (zoneHit.multi) {
                const lines = zoneHit.multi.map(
                    (z) => `• ${z.shortName}: ${z.levelLabel} (${z.incidentType}). Auxilio: ${z.helpPoint}.`
                );
                return `En Ate tenemos registradas estas zonas en el mapa de calor:\n${lines.join("\n")}\nPuedes verlas y filtrarlas en Explorar → Mapa de calor.`;
            }
            return `${zoneHit.zone} figura con nivel «${zoneHit.levelLabel}».\n• Situación reportada: ${zoneHit.incidentType}.\n• Punto de auxilio cercano: ${zoneHit.helpPoint}.\nPuedes ubicarla rápido desde el buscador o en Explorar.`;
        }

        /* 3. Saludos, identidad, qué puedes hacer */
        if (/^(hola|holi|buenas|buenos dias|buenas tardes|buenas noches|hey|que tal)\b/.test(q) && q.length < 35) {
            return "¡Hola! Soy el asistente de WarmiKallpa. Puedo explicarte paso a paso cómo usar la app, darte detalles de zonas del mapa de calor, ayudarte con invitaciones, permisos, modo discreto o canales oficiales (105 y 100). ¿Qué necesitas saber?";
        }
        if (/\b(gracias|muchas gracias|te agradezco|genial|perfecto|listo)\b/.test(q) && q.length < 40) {
            return "¡Con gusto! Si tienes otra duda sobre alguna función o zona de viaje, escríbeme cuando quieras.";
        }
        if (/\b(quien eres|que eres|que puedes hacer|para que sirves|en que me ayudas)\b/.test(q)) {
            return "Soy el asistente de orientación de WarmiKallpa. Puedo responderte sobre:\n• Paso a paso de cada función de la app.\n• Alertas silenciosas, código de cancelación y viajes compartidos.\n• Cómo invitar y vincular contactos de confianza.\n• Estado de zonas del mapa de calor en Lima.\n• Permisos, modo discreto y canales oficiales (105, Línea 100 y ATU).";
        }

        /* 4. Guía paso a paso / cómo funciona la app */
        if (/\b(paso a paso|guia|como funciona|como se usa|como usar|tutorial|instrucciones|empezar|que hago primero)\b/.test(q)) {
            return "Así funciona WarmiKallpa paso a paso:\n1) Crea tu cuenta y valida tu celular por SMS.\n2) En Perfil → Contactos de confianza agrega a tus personas cercanas y compárteles el mensaje con el enlace y código.\n3) En Configuración activa tus permisos (GPS y Notificaciones).\n4) Al viajar, revisa el Mapa de calor en Explorar, comparte tu viaje desde «Planifica tu viaje» o pulsa «Pedir ayuda» en 1 toque si necesitas apoyo silencioso.\nTambién tienes la guía detallada en la pestaña «Guía y Recursos».";
        }

        /* 5. Invitar contactos / enlace / código / modo invitado / ubicación del invitado */
        if (/\b(invitad|invitar|enlace|link|codigo de invitacion|contacto de confianza|contactos|vincular|desvincular|pareja|familiar)\b/.test(q)) {
            if (/\b(ubicacion|gps|mapa|ver|donde)\b/.test(q)) {
                return "En el modo invitado NO se rastrea al invitado: el mapa está diseñado para mostrar únicamente la ubicación de la usuaria que envió la invitación, y solo mientras ella tenga una alerta silenciosa o un viaje compartido activo contigo.";
            }
            if (/\b(quitar|eliminar|desvincular|dejar de)\b/.test(q)) {
                return "Para quitar un contacto (como usuaria principal) entra a Perfil → Contactos de confianza y pulsa «Quitar». Si eres invitado y deseas salir de la red, entra a Inicio o Perfil y selecciona «Finalizar vinculación».";
            }
            return "Para vincular a un contacto de confianza:\n1) La usuaria principal entra a Perfil → Contactos de confianza y registra nombre, parentesco y celular.\n2) Pulsa «Copiar invitación»: se copiará un mensaje listo para enviar con el enlace y el código (ej. WK-4821).\n3) La persona invitada abre «Ingresar como invitado», pega ese mensaje o código, confirma su celular por SMS y queda vinculada.";
        }

        /* 6. Alerta silenciosa / pedir ayuda / cancelar / PIN */
        if (/\b(pedir ayuda|alerta|sos|pin|cancelar|finalizar alerta|1234|codigo discreto|boton rojo|volumen)\b/.test(q)) {
            if (/\b(pin|cancelar|finalizar|detener|apagar|1234|codigo)\b/.test(q)) {
                return "Para finalizar una alerta activa, pulsa «Finalizar alerta con código» en Inicio e ingresa tu PIN de 4 dígitos (el predeterminado es 1234). Al confirmarlo, se deja de compartir tu ubicación y se avisa a tus contactos que estás a salvo.";
            }
            return "Al pulsar «Pedir ayuda» en Inicio se envía una alerta silenciosa a tus contactos aceptados junto con tu ubicación actual (si autorizaste el GPS) y se abre un chat rápido con respuestas cortas. Además, puedes activar la opción de 3 toques de volumen en Configuración.";
        }

        /* 7. Viaje compartido / planificar viaje */
        if (/\b(viaje|viajar|planifica|trayecto|ruta|llegue a salvo|origen|destino|acompanamiento)\b/.test(q)) {
            return "Para compartir un viaje:\n1) En Inicio toca «Planifica tu viaje».\n2) Indica origen, destino, hora estimada de llegada y elige qué contactos aceptados podrán verlo.\n3) Al iniciar, ellos verán tu trayecto en su mapa hasta que pulses «Llegué a salvo» para detener la ubicación.";
        }

        /* 8. Mapa de calor / reportes / zonas */
        if (/\b(mapa|calor|reportar|reporte|anonimo|zona|zonas|riesgo|segura|seguro|metropolitano|metro|corredor|bus|estacion|paradero)\b/.test(q)) {
            if (/\b(reportar|reporte|anonimo)\b/.test(q)) {
                return "Para reportar una zona entra a Explorar → «Reportar zona», selecciona el tipo de incidente, la estación o paradero y el transporte. Por defecto se publica de forma anónima sin mostrar tu nombre ni celular.";
            }
            return "En Explorar → Mapa de calor puedes consultar 12 zonas de Lima Metropolitana clasificadas en Calor alto (rojo), Moderado (naranja), Bajo/más seguro (verde) y Sin datos (gris). Puedes filtrar por transporte y horario, o preguntarme directamente por una estación como Naranjal, Gamarra, Ate, Estación Central, Jesús María o Miraflores.";
        }

        /* 9. Modo discreto / privacidad / historial / exportar datos */
        if (/\b(discreto|ocultar|privacidad|rastreo|historial|resumen|descargar|datos|exportar)\b/.test(q)) {
            if (/\b(historial|resumen|descargar|constancia|exportar)\b/.test(q)) {
                return "En Perfil → «Mi historial privado» quedan registradas tus alertas, viajes y reportes. Desde ahí puedes generar y descargar un resumen en texto (.txt) o bajar una copia completa de tus datos en JSON.";
            }
            return "El «Modo discreto» (disponible en Inicio y Configuración) cambia la app a tonos neutros y oculta mensajes llamativos. Respecto a tu privacidad, tu ubicación jamás se comparte de forma continua: solo cuando tú activas una alerta o un viaje compartido.";
        }

        /* 10. Permisos (GPS, notificaciones, contactos) */
        if (/\b(permiso|permisos|gps|ubicacion|notificacion|notificaciones|verde)\b/.test(q)) {
            return "En Configuración → «Permisos del dispositivo» puedes autorizar o cambiar Ubicación/GPS, Notificaciones y Contactos cuando desees. Cada permiso activo se resalta en verde con el estado «Permitido». Si entras como invitado, solo necesitas notificaciones (no tu GPS).";
        }

        /* 11. Cuenta, registro, inicio de sesión, contraseña, SMS */
        if (/\b(cuenta|registrar|registro|iniciar sesion|login|contrasena|contraseña|clave|olvide|sms|celular|numero|cambiar cuenta|cerrar sesion)\b/.test(q)) {
            if (/\b(contrasena|contraseña|clave|segura)\b/.test(q)) {
                return "Tu contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo (ej. !@#$%). Si la olvidaste, en «Iniciar sesión» usa la opción «¿Olvidaste tu contraseña?».";
            }
            if (/\b(cambiar|agregar|otra cuenta|cerrar sesion)\b/.test(q)) {
                return "Para cambiar de cuenta, agregar otra o cerrar sesión, toca el botón con tu nombre e ícono de usuario (abajo en la barra lateral en laptop o arriba a la derecha en celular).";
            }
            return "Para crear una cuenta nueva pulsa «Crear cuenta nueva», completa tu nombre, correo, celular de Perú (9 dígitos empezando con 9) y una contraseña segura. Luego validas tu número con el código SMS de 6 dígitos.";
        }

        /* 12. Canales oficiales, policía, Línea 100, ATU, ley y denuncias */
        if (/\b(105|100|policia|pnp|mimp|cem|atu|denuncia|denunciar|ley|30314|derechos|psicolog|legal|comisaria|canal|canales|linea|lineas|telefono|llamar)\b/.test(q)) {
            return "Canales oficiales en el Perú:\n• Policía Nacional (PNP): 105 (emergencias 24 h).\n• Línea 100 · MIMP: marca 100 (orientación legal y psicológica gratuita 24 h).\n• ATU Lima y Callao: (01) 203-9000 y orientadores en estaciones.\n• Marco legal: la Ley N.° 30314 sanciona el acoso sexual en espacios públicos y transporte. WarmiKallpa acompaña, pero no reemplaza la denuncia formal.";
        }

        /* 13. Equipo / AyniTech / qué es WarmiKallpa */
        if (/\b(warmikallpa|aynitech|equipo|quienes somos|creadores|upc|luciana|shaell|kevin|joaquin|josue)\b/.test(q)) {
            return "WarmiKallpa («fuerza de mujer») es un proyecto creado por AyniTech, un equipo de cinco estudiantes de la UPC en Lima, enfocado en ofrecer alerta silenciosa, mapa de calor colaborativo y red de confianza para el transporte público. Puedes conocer al equipo en «Guía y Recursos» → Quiénes somos.";
        }

        /* 14. Videos / recursos */
        if (/\b(video|videos|youtube|recurso|recursos)\b/.test(q)) {
            return "En la sección «Guía y Recursos» encontrarás la guía paso a paso de la app, directorio de canales oficiales, videos de prevención de ATU, Poder Judicial y Calandria, preguntas frecuentes y datos del equipo.";
        }

        /* Respuesta orientadora si la consulta no coincide con un tema específico */
        return "No estoy seguro de haber entendido del todo tu pregunta, pero puedo ayudarte con precisión si me indicas qué tema buscas:\n• «Cómo funciona la app paso a paso»\n• «Cómo invitar a un contacto» o «modo invitado»\n• «Pedir ayuda», «PIN 1234» o «Planifica tu viaje»\n• Alguna estación o distrito (ej. «Gamarra», «Ate», «Naranjal», «Miraflores»)\n• «Permisos», «modo discreto» o «líneas 105 y 100»";
    }

    function pushBotConversation(userText) {
        const clean = userText.trim();
        if (!clean) return;
        state.botMessages.push({ sender: "user", text: clean, time: nowTime() });
        state.botMessages.push({ sender: "bot", text: getBotReply(clean), time: nowTime() });
        if (state.botMessages.length > 30) state.botMessages = state.botMessages.slice(-30);
        saveState();
        renderMessengerFeed();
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
        }, 3600);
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
            if (state.session.role === "s2") {
                gpsEl.hidden = true;
            } else {
                gpsEl.hidden = false;
                const gpsOn = isPermGranted(state.permissions.gps);
                gpsEl.innerHTML = gpsOn ? `${ICO.check}<span>GPS activo</span>` : "Sin GPS";
                gpsEl.classList.toggle("is-off", !gpsOn);
            }
        }

        if (netEl) {
            const isOnline = navigator.onLine !== false;
            netEl.textContent = isOnline ? "En línea" : "Sin señal";
            netEl.classList.toggle("is-off", !isOnline);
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
            const hasPending = getMyContacts().some((c) => c.status === "Invitado");
            bellDot.hidden = !(hasAlert || hasPending || Boolean(state.activeTrip));
        }
    }

    window.addEventListener("online", updateChrome);
    window.addEventListener("offline", updateChrome);

    function openGenericModal(title, htmlContent) {
        $("wkGenTitle").textContent = title;
        $("wkGenBody").innerHTML = htmlContent;
        $("wkGenericModal").hidden = false;
    }

    function closeGenericModal() {
        $("wkGenericModal").hidden = true;
    }
    $("wkGenClose")?.addEventListener("click", closeGenericModal);

    /* Gestor de Cuentas */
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
                            <small>Invitado de ${esc(c.ownerName || "usuaria")} · ${esc(c.phone)}</small>
                        </span>
                        ${isCurrent ? `<span class="wk-badge wk-badge-green">${ICO.check}<span>Activa</span></span>` : `<span class="wk-tile-chev">${ICO.chevron}</span>`}
                    </button>
                `;
            })
            .join("");

        openGenericModal(
            "Cuentas de WarmiKallpa",
            `
            <p style="font-size:13.5px;color:#5C5270;">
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
                        contactId: c.id,
                        linkedOwnerEmail: c.ownerEmail || "",
                        linkedOwnerName: c.ownerName || ""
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
        state.session = {
            loggedIn: false,
            role: null,
            email: "",
            name: "",
            phone: "",
            contactId: null,
            linkedOwnerEmail: "",
            linkedOwnerName: ""
        };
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
        getMyContacts()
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

    /* Modales de permisos */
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
            desc: "Te avisarán de forma silenciosa cuando recibas alertas, respuestas de tus contactos o avisos de zona.",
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

    /* Guía rápida paso a paso al ingresar por primera vez */
    const onboardingStepsS1 = [
        { icon: ICO.users, title: "1. Arma tu red de confianza", desc: "Ve a Perfil → Contactos de confianza, agrega a tus personas cercanas y compárteles el mensaje con enlace y código." },
        { icon: ICO.shieldAlert, title: "2. Pide ayuda en 1 toque", desc: "En Inicio, pulsa «Pedir ayuda» para enviar una alerta silenciosa con tu ubicación. Se finaliza solo con tu PIN discreto (1234)." },
        { icon: ICO.route, title: "3. Comparte tus viajes", desc: "Desde «Planifica tu viaje» indica origen, destino y hora estimada para que tus contactos acompañen tu trayecto hasta llegar a salvo." },
        { icon: ICO.pin, title: "4. Consulta el mapa de calor", desc: "En Explorar revisa las 12 zonas de Lima, filtra por transporte u horario y reporta incidentes de forma anónima." }
    ];

    const onboardingStepsS2 = [
        { icon: ICO.users, title: "1. Vinculado como invitado", desc: "Ya eres contacto de confianza. Recibirás avisos cuando la usuaria que te invitó active una alerta o comparta un viaje." },
        { icon: ICO.pin, title: "2. Ubicación de quien te invitó", desc: "En Explorar → «Ubicación en vivo» verás únicamente la ubicación de ella durante una alerta o viaje activo (tu GPS no se rastrea)." },
        { icon: ICO.book, title: "3. Acompañamiento en calma", desc: "Usa las respuestas rápidas del chat para confirmar que estás atento y consulta la sección «Guía y Recursos» ante cualquier duda." }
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
        if (role === "s1") {
            if (state.permissions.gps === "unset") {
                requestPermissionModal("gps", () => {
                    if (state.permissions.notifications === "unset") requestPermissionModal("notifications");
                });
            } else if (state.permissions.notifications === "unset") {
                requestPermissionModal("notifications");
            }
        } else {
            /* Al invitado solo se le piden notificaciones, nunca GPS */
            if (state.permissions.notifications === "unset") {
                requestPermissionModal("notifications");
            }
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

    function showAuthStep(step) {
        if (authMenu) authMenu.hidden = step !== "menu";
        if (loginForm) loginForm.hidden = step !== "login";
        if (registerForm) registerForm.hidden = step !== "register";
        if (guestForm) guestForm.hidden = step !== "guest";
        if (step === "login" && $("loginError")) $("loginError").hidden = true;
        if (step === "register" && $("regError")) $("regError").hidden = true;
        if (step === "guest" && $("guestError")) $("guestError").hidden = true;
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

    const guestCodeEl = $("guestCode");
    const guestPhoneEl = $("guestPhone");
    const guestPhoneConfirmEl = $("guestPhoneConfirm");

    guestCodeEl?.addEventListener("input", () => {
        const raw = guestCodeEl.value.trim();
        const hint = $("guestCodeHint");
        if (!raw) {
            setFieldState(guestCodeEl, hint, "", "");
            return;
        }
        const extracted = extractInviteCode(raw);
        if (extracted) {
            setFieldState(guestCodeEl, hint, "ok", `Código detectado: ${extracted}`);
        } else {
            setFieldState(guestCodeEl, hint, "err", "Pega el mensaje/enlace completo o un código con formato WK-XXXX.");
        }
    });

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

    function signInUser(userObj, triggerOnboarding = true) {
        state.session = {
            loggedIn: true,
            role: userObj.role,
            email: userObj.email || "",
            name: userObj.name,
            phone: userObj.phone || "",
            contactId: userObj.contactId || null,
            linkedOwnerEmail: userObj.linkedOwnerEmail || "",
            linkedOwnerName: userObj.linkedOwnerName || ""
        };
        state.loginAttempts = { count: 0, lockedUntil: 0 };
        saveState();

        currentTab = "inicio";
        currentExplorarSubtab = userObj.role === "s2" ? "seguimiento" : "mapa";
        renderAppShell();

        if (triggerOnboarding && !state.onboardingDone[userObj.role]) {
            openOnboarding(false);
        }
    }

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

        if (!state.users.length) {
            err.textContent = "Aún no tienes una cuenta registrada en este dispositivo. Vuelve atrás y elige «Crear cuenta nueva».";
            err.hidden = false;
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
                showToast(`Número verificado y cuenta creada. ¡Bienvenida, ${name}!`);
                signInUser(newUser, true);
            }
        });
    });

    guestForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("guestError");
        const rawCode = guestCodeEl.value.trim();
        const name = $("guestName").value.trim();
        const phone = guestPhoneEl.value.trim();
        const phone2 = guestPhoneConfirmEl.value.trim();
        const adult = $("guestAdult").checked;

        const code = extractInviteCode(rawCode);

        if (!code) {
            err.textContent = "Pega el mensaje, enlace o código válido que te enviaron (formato WK-XXXX).";
            err.hidden = false;
            guestCodeEl.focus();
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

        const matchedContact = state.contacts.find((c) => (c.inviteCode || "").toUpperCase() === code);
        if (!matchedContact) {
            err.textContent = "No encontramos una invitación activa con ese código. Pide a tu persona de confianza que cree el enlace en Perfil → Contactos de confianza.";
            err.hidden = false;
            guestCodeEl.focus();
            return;
        }

        err.hidden = true;

        openSmsVerification({
            phone,
            sourceInputId: "guestPhone",
            onVerified: () => {
                matchedContact.name = name;
                matchedContact.phone = phone;
                matchedContact.status = "Aceptado";
                matchedContact.canAlert = true;
                matchedContact.canTrip = true;

                const ownerName = matchedContact.ownerName || (state.users[0] && state.users[0].name) || "tu persona de confianza";

                guestForm.reset();
                setFieldState(guestCodeEl, $("guestCodeHint"), "", "");
                setFieldState(guestPhoneEl, $("guestPhoneHint"), "", "");
                guestPhoneConfirmEl.classList.remove("is-valid", "is-invalid");

                showToast(`Número validado. Quedaste vinculado con ${ownerName}.`);
                signInUser(
                    {
                        role: "s2",
                        name: matchedContact.name,
                        phone: matchedContact.phone,
                        email: `${matchedContact.id}@invitado.warmikallpa.pe`,
                        contactId: matchedContact.id,
                        linkedOwnerEmail: matchedContact.ownerEmail || "",
                        linkedOwnerName: ownerName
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
        ["inicio", "explorar", "configuracion", "perfil"].forEach((v) => {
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
       9. PANTALLA INICIO (USUARIA PRINCIPAL E INVITADO)
    ---------------------------------------------------------------------- */
    function activateSilentAlert() {
        const authorized = getMyContacts().filter((c) => c.status === "Aceptado" && c.canAlert);
        const gpsAllowed = isPermGranted(state.permissions.gps);

        const code = `WK-2026-${String(state.alertCounter).padStart(3, "0")}`;
        state.alertCounter += 1;
        const isOffline = navigator.onLine === false;
        const timestamp = nowDateTime();
        const shortTime = nowTime();

        const alertObj = {
            id: code,
            ownerEmail: state.session.email,
            ownerName: state.session.name,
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
            ownerEmail: state.session.email,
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
                <div class="wk-info-note">${ICO.book}<span>Cuando estés en un lugar seguro puedes revisar la guía «Qué hacer después» en Guía y Recursos.</span></div>
                <div class="wk-modal-row" style="margin-top:8px;">
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill" id="btnGuideLater">Más tarde</button>
                    <a href="recursos.html#guia-pasos" class="wk-btn wk-btn-primary wk-btn-pill">Ir a la guía</a>
                </div>
                `
            );
            $("btnGuideLater")?.addEventListener("click", closeGenericModal);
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
            copyTextToClipboard(number).then(() => {
                showToast(`Número ${number} copiado.`);
                closeGenericModal();
            });
        });
    }

    function openTripPlannerModal() {
        const tripContacts = getMyContacts().filter((c) => c.status === "Aceptado" && c.canTrip);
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
                            : `<p style="font-size:13px;color:#5C5270;">Agrega y vincula al menos un contacto en Perfil → Contactos de confianza para compartir viajes.</p>`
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
                showToast("Necesitas al menos un contacto de confianza aceptado.");
                return;
            }
            const origin = $("mTripOrigin").value.trim();
            const destination = $("mTripDest").value.trim();
            const eta = $("mTripEta").value;
            const names = getMyContacts().filter((c) => checked.includes(c.id)).map((c) => c.name);

            const startTrip = () => {
                state.activeTrip = {
                    id: `VJ-${Date.now()}`,
                    ownerEmail: state.session.email,
                    ownerName: state.session.name,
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
                    ownerEmail: state.session.email,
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
        const alert = state.activeAlert && state.activeAlert.ownerEmail === state.session.email ? state.activeAlert : null;
        const trip = state.activeTrip && state.activeTrip.ownerEmail === state.session.email ? state.activeTrip : null;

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
                    ${alert.status === "en_cola" ? `<button type="button" class="wk-btn wk-btn-teal wk-btn-sm" id="btnReconnectNow">Reintentar envío ahora</button>` : ""}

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
                    <span class="wk-tile-label">Mapa de calor</span>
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

                <a href="recursos.html#guia-app" class="wk-home-tile">
                    <span class="wk-tile-ico purple">${ICO.book}</span>
                    <span class="wk-tile-label">Guía paso a paso</span>
                    <span class="wk-tile-chev">${ICO.chevron}</span>
                </a>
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
                requestPermissionModal("gps", () => activateSilentAlert());
            } else {
                activateSilentAlert();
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

        $("btnReconnectNow")?.addEventListener("click", () => {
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
            showToast("Alerta enviada.");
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
        const owner = getLinkedOwnerForGuest();
        const ownerName = owner.name;
        const firstName = state.session.name.split(" ")[0] || "Hola";

        const alertBelongsToOwner =
            state.activeAlert &&
            (!owner.email || !state.activeAlert.ownerEmail || state.activeAlert.ownerEmail === owner.email);

        const tripBelongsToOwner =
            state.activeTrip &&
            (!owner.email || !state.activeTrip.ownerEmail || state.activeTrip.ownerEmail === owner.email);

        const canSeeAlert =
            linked &&
            myContact.canAlert &&
            alertBelongsToOwner &&
            state.activeAlert.status !== "en_cola";

        const canSeeTrip =
            linked &&
            myContact.canTrip &&
            tripBelongsToOwner &&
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
                    <p>Tu vinculación con <strong>${esc(ownerName)}</strong> fue finalizada. Ya no recibes sus alertas ni su ubicación compartida.</p>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-block" id="btnGuestEnterNewCode">
                        ${ICO.link}<span>Ingresar con otro código de invitación</span>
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
                        <strong>Ubicación de ${esc(ownerName)}:</strong> ${
                            alert.gpsAuthorized ? esc(alert.locationName) : "Ubicación no compartida."
                        }
                    </p>
                    <button type="button" class="wk-btn wk-btn-fucsia wk-btn-pill wk-btn-block" id="s2SeeMapBtn">
                        ${ICO.pin}<span>Ver ubicación de ${esc(ownerName.split(" ")[0])} en el mapa</span>
                    </button>
                    <a href="recursos.html#guia-pasos" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-sm">
                        ${ICO.book}<span>Guía: ¿Cómo acompañar en calma?</span>
                    </a>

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
                        <span class="wk-badge wk-badge-green">${ICO.check}<span>En calma</span></span>
                    </div>
                    <p>
                        Por el momento <strong>${esc(ownerName)}</strong> no tiene ninguna alerta activa.
                        Cuando ella active «Pedir ayuda» o comparta un viaje contigo, aquí aparecerá el aviso y podrás ver <strong>su ubicación</strong> en tiempo real en Explorar.
                    </p>
                    <a href="recursos.html#guia-app" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-block">
                        ${ICO.book}<span>Ver guía paso a paso de la app</span>
                    </a>
                </div>
            `;
        }

        if (canSeeTrip) {
            html += `
                <div class="wk-card wk-card-trip">
                    <div class="wk-card-head">
                        <h4>${ICO.route}<span>Viaje compartido de ${esc(ownerName)}</span></h4>
                        <span class="wk-badge wk-badge-green">En trayecto</span>
                    </div>
                    <p><strong>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)}</strong> (Est. ${esc(state.activeTrip.eta)})</p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-pill wk-btn-block" id="s2SeeTripMap">
                        ${ICO.pin}<span>Ver ubicación del viaje en el mapa</span>
                    </button>
                </div>
            `;
        }

        if (linked) {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>${ICO.lock}<span>¿Qué ves como invitado?</span></h4>
                        <span class="wk-badge wk-badge-purple">Privacidad</span>
                    </div>
                    <p>
                        • <strong>Ubicación de ${esc(ownerName)}:</strong> visible únicamente mientras ella mantenga activa una alerta o viaje compartido.<br>
                        • <strong>Tu ubicación:</strong> WarmiKallpa no rastrea ni solicita el GPS de los contactos invitados.<br>
                        • <strong>Sin rastreo continuo:</strong> al finalizar la alerta o el viaje, el mapa vuelve a modo privado.
                    </p>
                    <button type="button" class="wk-btn wk-btn-danger wk-btn-pill wk-btn-sm" id="s2QuickUnlink">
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

        $("btnGuestEnterNewCode")?.addEventListener("click", () => logoutToStep("guest"));
        $("s2QuickUnlink")?.addEventListener("click", openUnlinkConfirmModal);
        $("s2SeeMapBtn")?.addEventListener("click", () => {
            currentExplorarSubtab = "seguimiento";
            switchTab("explorar");
        });
        $("s2SeeTripMap")?.addEventListener("click", () => {
            currentExplorarSubtab = "seguimiento";
            switchTab("explorar");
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
        const ownerName = getLinkedOwnerForGuest().name;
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
       10. PANTALLA EXPLORAR (MAPA DE CALOR + UBICACIÓN DE LA USUARIA EN INVITADOS)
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
                /* Solo la usuaria principal puede marcar su punto de ubicación */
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
        const locateBtn = $("wkAppLocateBtn");
        const locateLbl = $("wkAppLocateLabel");
        const legendEl = $("wkAppMapLegend");

        /* MODO INVITADO -> SEGUIMIENTO: muestra únicamente la ubicación de la usuaria que invitó */
        if (state.session.role === "s2" && currentExplorarSubtab === "seguimiento") {
            renderAppZoneRadar([]);
            if (legendEl) legendEl.hidden = true;

            const owner = getLinkedOwnerForGuest();
            const ownerName = owner.name;
            const ownerFirst = ownerName.split(" ")[0] || "ella";
            const myC = getCurrentContactEntry();
            const linked = Boolean(myC && myC.status === "Aceptado");

            const alertBelongs =
                state.activeAlert &&
                (!owner.email || !state.activeAlert.ownerEmail || state.activeAlert.ownerEmail === owner.email);
            const tripBelongs =
                state.activeTrip &&
                (!owner.email || !state.activeTrip.ownerEmail || state.activeTrip.ownerEmail === owner.email);

            const hasAlertGps =
                linked &&
                myC.canAlert &&
                alertBelongs &&
                state.activeAlert.status !== "en_cola" &&
                state.activeAlert.gpsAuthorized &&
                state.activeAlert.lat;

            const hasTrip =
                linked && myC.canTrip && tripBelongs && state.activeTrip.contactIds.includes(myC.id);

            if (hasAlertGps) {
                const pos = [state.activeAlert.lat, state.activeAlert.lng];
                L.circle(pos, { radius: 420, stroke: false, fillColor: "#FB7185", fillOpacity: 0.35 }).addTo(appMapLayer);
                L.circleMarker(pos, { radius: 11, color: "#BE123C", fillColor: "#E11D48", fillOpacity: 0.9 })
                    .bindPopup(`<strong>Ubicación de ${esc(ownerName)} (Alerta activa)</strong><br>${esc(state.activeAlert.locationName)}`)
                    .addTo(appMapLayer)
                    .openPopup();
                appMap.flyTo(pos, 14, { duration: 0.7 });

                if (locateBtn && locateLbl) {
                    locateBtn.hidden = false;
                    locateLbl.textContent = `Centrar en ${ownerFirst}`;
                }
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-alert">
                            <h4>${ICO.pin}<span>Ubicación en vivo de ${esc(ownerName)}</span></h4>
                            <p>${esc(state.activeAlert.locationName)} · Actualizado: ${esc(state.activeAlert.shortTime)}</p>
                            <small style="color:#5C5270;">Solo visible mientras la alerta siga activa.</small>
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

                if (locateBtn && locateLbl) {
                    locateBtn.hidden = false;
                    locateLbl.textContent = `Centrar en ${ownerFirst}`;
                }
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-trip">
                            <h4>${ICO.route}<span>Viaje compartido de ${esc(ownerName)}</span></h4>
                            <p>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)} (Est. ${esc(state.activeTrip.eta)})</p>
                        </div>
                    `;
                }
            } else {
                appMap.setView([-12.0567, -77.0365], 12);
                if (locateBtn) locateBtn.hidden = true;
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card">
                            <h4>${ICO.lock}<span>Ubicación de ${esc(ownerName)} en modo privado</span></h4>
                            <p>En este momento ${esc(ownerName)} no tiene una alerta ni un viaje compartido activo contigo. Cuando active uno, su ubicación aparecerá aquí automáticamente.</p>
                        </div>
                    `;
                }
            }
            return;
        }

        /* MAPA DE CALOR DE LIMA (USUARIA PRINCIPAL O MAPA GENERAL PARA INVITADO) */
        if (legendEl) legendEl.hidden = false;
        if (locateBtn && locateLbl) {
            if (state.session.role === "s1") {
                locateBtn.hidden = false;
                locateLbl.textContent = "Mi ubicación";
            } else {
                /* El invitado no usa ni comparte su propia ubicación en el mapa */
                locateBtn.hidden = true;
            }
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

        /* El marcador de punto actual solo se muestra a la usuaria principal */
        if (state.session.role === "s1" && state.lastLocation && state.lastLocation.lat) {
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
        /* Si es invitado, solo centra en la ubicación de la usuaria que lo invitó */
        if (state.session.role === "s2") {
            if (state.activeAlert && state.activeAlert.gpsAuthorized && state.activeAlert.lat) {
                appMap?.flyTo([state.activeAlert.lat, state.activeAlert.lng], 15, { duration: 0.7 });
                showToast(`Centrado en la alerta de ${getLinkedOwnerForGuest().name}.`);
            } else if (state.activeTrip && state.activeTrip.lat) {
                appMap?.flyTo([state.activeTrip.lat, state.activeTrip.lng], 14, { duration: 0.7 });
                showToast(`Centrado en el viaje de ${getLinkedOwnerForGuest().name}.`);
            }
            return;
        }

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
                ownerEmail: state.session.email,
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
       11. PANTALLA CONFIGURACIÓN (SIN OPCIONES DE SIMULACIÓN)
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

        const isS1 = state.session.role === "s1";
        const permKeys = isS1 ? ["gps", "notifications", "contacts"] : ["notifications"];
        const grantedCount = permKeys.filter((k) => isPermGranted(state.permissions[k])).length;
        const allOk = grantedCount === permKeys.length;

        container.innerHTML = `
            <div class="wk-two-col">
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>${ICO.lock}<span>Permisos del dispositivo</span></h4>
                        <span class="wk-badge ${allOk ? "wk-badge-green" : "wk-badge-purple"}">
                            ${allOk ? ICO.check : ""}<span>${grantedCount} de ${permKeys.length} activo(s)</span>
                        </span>
                    </div>

                    <div class="wk-perm-summary ${allOk ? "is-all-ok" : ""}">
                        ${allOk ? ICO.checkCircle : ICO.info}
                        <span>
                            ${
                                allOk
                                    ? isS1
                                        ? "Todos tus permisos están activos en este dispositivo."
                                        : "Tus notificaciones están activas para recibir alertas de tu persona de confianza."
                                    : isS1
                                    ? "Activa los permisos que necesites; se resaltarán en verde al otorgarlos."
                                    : "Como invitado no se solicita tu GPS; solo necesitas notificaciones para recibir avisos."
                            }
                        </span>
                    </div>

                    ${isS1 ? renderPermItemHtml("gps", "Ubicación / GPS", ICO.pin) : ""}
                    ${renderPermItemHtml("notifications", "Notificaciones discretas", ICO.bell)}
                    ${isS1 ? renderPermItemHtml("contacts", "Contactos del teléfono", ICO.users) : ""}

                    ${
                        !allOk
                            ? `<button type="button" class="wk-btn wk-btn-green wk-btn-pill wk-btn-sm wk-btn-block" id="btnAllowAllPerms">${ICO.check}<span>${isS1 ? "Permitir todos ahora" : "Permitir notificaciones"}</span></button>`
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
                </div>

                ${
                    isS1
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
                    <h4>${ICO.book}<span>Guía paso a paso y equipo</span></h4>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-block" id="btnReopenOnboarding">
                        Ver recorrido rápido de la app
                    </button>
                    <a href="recursos.html#guia-app" class="wk-btn wk-btn-primary wk-btn-pill wk-btn-block">
                        ${ICO.book}<span>Abrir guía completa paso a paso</span>
                    </a>
                    <a href="recursos.html#quienes-somos" class="wk-btn wk-btn-soft wk-btn-pill wk-btn-block">
                        ${ICO.users}<span>Conoce al equipo AyniTech</span>
                    </a>
                </div>
            </div>
        `;

        container.querySelectorAll("[data-req-perm]").forEach((btn) => {
            btn.addEventListener("click", () => requestPermissionModal(btn.dataset.reqPerm));
        });

        $("btnAllowAllPerms")?.addEventListener("click", () => {
            if (isS1) {
                state.permissions.gps = "always";
                state.permissions.contacts = "always";
            }
            state.permissions.notifications = "always";
            saveState();
            renderConfig();
            showToast("Permisos activados correctamente.");
        });

        $("cfgDiscreet")?.addEventListener("change", (e) => {
            state.settings.discreetMode = e.target.checked;
            saveState();
            renderAppShell();
            showToast(e.target.checked ? "Modo discreto activado." : "Modo discreto desactivado.");
        });

        $("cfgActivation")?.addEventListener("change", (e) => {
            state.settings.activationMode = e.target.value;
            saveState();
            showToast("Preferencia guardada.");
        });

        $("cfgProximity")?.addEventListener("change", (e) => {
            state.settings.proximityAlerts = e.target.checked;
            saveState();
        });

        $("btnReopenOnboarding")?.addEventListener("click", () => openOnboarding(true));
    }

    /* ----------------------------------------------------------------------
       12. PANTALLA PERFIL (CONTACTOS CON MENSAJE DE INVITACIÓN COMPLETO)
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

    function buildInviteMessage(contact) {
        const base = window.location.href.split("#")[0].split("?")[0];
        const link = `${base}?modo=invitado&codigo=${encodeURIComponent(contact.inviteCode)}`;
        return `Hola ${contact.name}, te invito a ser mi contacto de confianza en WarmiKallpa (${state.session.name}).\nIngresa a este enlace: ${link}\nO entra en "Ingresar como invitado" usando el código: ${contact.inviteCode}`;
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
            const myContacts = getMyContacts();
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>${ICO.users}<span>Contactos de confianza (${myContacts.length}/5)</span></h4>
                        <span class="wk-badge wk-badge-green">Enlace y código</span>
                    </div>
                    ${
                        myContacts.length
                            ? myContacts
                                  .map(
                                      (c) => `
                                <div style="padding:14px;border:1px solid #E4D4F2;border-radius:16px;display:flex;flex-direction:column;gap:10px;background:#FBF6FF;">
                                    <div class="wk-card-head">
                                        <div>
                                            <strong style="font-size:14.5px;color:#2C124C;">${esc(c.name)}</strong>
                                            <small style="display:block;color:#5C5270;">${esc(c.relation)} · ${esc(c.phone)}</small>
                                            <small style="display:block;color:#15803D;font-weight:700;">${esc(c.status)} · Código: <code>${esc(c.inviteCode)}</code></small>
                                        </div>
                                        <button type="button" class="wk-chip-btn" data-del-contact="${esc(c.id)}">${ICO.trash}<span>Quitar</span></button>
                                    </div>
                                    <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px;">
                                        <label class="wk-check-row" style="min-height:32px;">
                                            <input type="checkbox" data-perm-alert="${esc(c.id)}" ${c.canAlert ? "checked" : ""}>
                                            <span>Alertas</span>
                                        </label>
                                        <label class="wk-check-row" style="min-height:32px;">
                                            <input type="checkbox" data-perm-trip="${esc(c.id)}" ${c.canTrip ? "checked" : ""}>
                                            <span>Viaje compartido</span>
                                        </label>
                                    </div>
                                    <button type="button" class="wk-btn wk-btn-outline wk-btn-pill wk-btn-sm wk-btn-block" data-copy-invite="${esc(c.id)}">
                                        ${ICO.link}<span>Copiar mensaje con enlace y código</span>
                                    </button>
                                </div>
                            `
                                  )
                                  .join("")
                            : `<p>Aún no tienes contactos. Agrega a una persona de confianza abajo para generar su enlace y código de invitación.</p>`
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

            const myHist = state.history.filter(
                (h) => (!h.ownerEmail || h.ownerEmail === state.session.email) && (historyFilter === "todos" || h.type === historyFilter)
            );

            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Mi historial privado</h4>
                        <select id="wkHistFilter" aria-label="Filtrar historial" style="min-height:38px;border-radius:10px;border:1px solid #E4D4F2;padding:4px 10px;font-size:12.5px;">
                            <option value="todos" ${historyFilter === "todos" ? "selected" : ""}>Todos</option>
                            <option value="alerta" ${historyFilter === "alerta" ? "selected" : ""}>Alertas</option>
                            <option value="viaje" ${historyFilter === "viaje" ? "selected" : ""}>Viajes</option>
                            <option value="reporte" ${historyFilter === "reporte" ? "selected" : ""}>Reportes</option>
                        </select>
                    </div>
                    ${
                        myHist.length
                            ? myHist
                                  .map(
                                      (h) => `
                                <div style="padding:12px;border:1px solid #EFE2FA;border-radius:14px;display:flex;flex-direction:column;gap:5px;">
                                    <div class="wk-card-head">
                                        <strong style="font-size:13.5px;color:#2C124C;">${esc(h.title)}</strong>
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
                            : `<p>Aún no hay actividad registrada para este filtro.</p>`
                    }
                </div>
            `;
        } else {
            const myEntry = getCurrentContactEntry();
            const ownerName = getLinkedOwnerForGuest().name;

            html += `
                <div class="wk-card">
                    <h4>${ICO.link}<span>Vinculación activa</span></h4>
                    ${
                        myEntry
                            ? `
                        <div style="padding:14px;border:1px solid #E4D4F2;border-radius:14px;">
                            <strong style="color:#2C124C;">${esc(ownerName)}</strong>
                            <p style="margin:6px 0 12px;">
                                Estado: <strong>${esc(myEntry.status)}</strong><br>
                                Permisos recibidos: ${myEntry.canAlert ? "Alertas" : ""}${myEntry.canAlert && myEntry.canTrip ? " y " : ""}${myEntry.canTrip ? "Viajes compartidos" : ""}${!myEntry.canAlert && !myEntry.canTrip ? "Ninguno" : ""}
                            </p>
                            <button type="button" class="wk-btn wk-btn-danger wk-btn-pill wk-btn-sm wk-btn-block" id="btnUnlinkS2">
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
                    const u = state.users.find((x) => x.email === state.session.email);
                    if (u) {
                        u.name = name;
                        u.phone = phone;
                    }
                    state.contacts.forEach((c) => {
                        if (c.ownerEmail === state.session.email) c.ownerName = name;
                    });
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
                const message = buildInviteMessage(c);
                copyTextToClipboard(message).then(() => {
                    showToast(`Mensaje copiado con el enlace y código ${c.inviteCode}.`);
                });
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
            if (getMyContacts().length >= 5) {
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
            const newContact = {
                id: `c-${Date.now()}`,
                ownerEmail: state.session.email,
                ownerName: state.session.name,
                name,
                relation,
                phone,
                inviteCode: newCode,
                status: "Invitado",
                canAlert: true,
                canTrip: true
            };
            state.contacts.unshift(newContact);
            saveState();
            renderPerfil();
            copyTextToClipboard(buildInviteMessage(newContact)).then(() => {
                showToast(`Invitación creada para ${name}. Mensaje con enlace y código (${newCode}) copiado.`);
            });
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
                contactos: getMyContacts(),
                historial: state.history.filter((h) => !h.ownerEmail || h.ownerEmail === state.session.email),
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
        selectedRadarId = null;
        saveState();
        renderAppShell();
        showToast("Aplicación restablecida.");
    });

    /* Arranque inicial (soporta enlace directo ?modo=invitado&codigo=WK-XXXX) */
    const params = new URLSearchParams(window.location.search);
    const modoParam = params.get("modo");
    const codigoParam = params.get("codigo");

    if (modoParam === "invitado") {
        logoutToStep("guest");
        if (codigoParam && guestCodeEl) {
            const cleanCode = extractInviteCode(codigoParam);
            if (cleanCode) {
                guestCodeEl.value = cleanCode;
                setFieldState(guestCodeEl, $("guestCodeHint"), "ok", `Código recibido desde el enlace: ${cleanCode}`);
            }
        }
    } else {
        renderAppShell();
    }
});
