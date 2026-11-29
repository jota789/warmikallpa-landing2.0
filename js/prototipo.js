/* ==========================================================================
   WARMIKALLPA — APLICACIÓN MÓVIL INTERACTIVA 100% FUNCIONAL (S1 y S2)
   Cubre: Login/Registro/Invitación, Permisos tipo OS, Alerta silenciosa +
   Mensajería sincronizada, Viaje compartido, Mapa real Leaflet, Reportes
   anónimos, Orientación, Historial, Resumen imprimible/PDF y Modo Discreto.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "wk_mobile_app_state_v2";
    const $ = (id) => document.getElementById(id);

    function esc(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function nowTime() {
        return new Date().toLocaleTimeString("es-PE", {
            hour: "2-digit",
            minute: "2-digit"
        });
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

    /* ----------------------------------------------------------------------
       1. ESTADO INICIAL Y PERSISTENCIA LOCAL
    ---------------------------------------------------------------------- */
    function createDefaultState() {
        return {
            session: {
                loggedIn: false,
                role: null,
                email: "",
                name: "",
                phone: ""
            },
            users: [
                {
                    email: "marilyn@warmikallpa.pe",
                    pass: "Warmi2026!",
                    role: "s1",
                    name: "Marilyn Verona",
                    phone: "987654321"
                },
                {
                    email: "jurgen@warmikallpa.pe",
                    pass: "Confianza2026!",
                    role: "s2",
                    name: "Jurgen Granda",
                    phone: "987112233"
                }
            ],
            loginAttempts: { count: 0, lockedUntil: 0 },
            onboardingDone: { s1: false, s2: false },
            permissions: {
                gps: "unset",          // unset | always | when_in_use | denied
                notifications: "unset", // unset | always | denied
                contacts: "unset"       // unset | always | denied
            },
            settings: {
                discreetMode: false,
                offlineSim: false,
                practiceMode: false,
                activationMode: "one_tap",
                proximityAlerts: true,
                cancelPin: "1234",
                s2SoundAlert: true
            },
            contacts: [
                {
                    id: "c-jurgen",
                    email: "jurgen@warmikallpa.pe",
                    name: "Jurgen Granda",
                    relation: "Pareja",
                    phone: "987112233",
                    status: "Aceptado",
                    canAlert: true,
                    canTrip: true
                },
                {
                    id: "c-elena",
                    email: "elena@correo.pe",
                    name: "Elena Verona",
                    relation: "Madre",
                    phone: "991445566",
                    status: "Aceptado",
                    canAlert: true,
                    canTrip: false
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
                    notes: "Llegué sin inconvenientes a clases.",
                    evidence: []
                }
            ],
            reports: [
                {
                    id: "rep-1",
                    zone: "Estación Naranjal (Metropolitano)",
                    transport: "metropolitano",
                    slot: "manana",
                    level: "alto",
                    levelLabel: "Riesgo alto",
                    symbol: "▲",
                    color: "#C82B42",
                    lat: -11.9818,
                    lng: -77.0588,
                    incidentType: "Tocamientos en embarque",
                    description: "Aglomeración intensa en puerta norte durante hora punta.",
                    anonymous: true,
                    authorEmail: "otra@correo.pe",
                    date: "25/11/2026 07:50",
                    confirmations: 4,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Personal ATU y Policía Nacional en ingreso norte"
                },
                {
                    id: "rep-2",
                    zone: "Estación Central · Centro de Lima",
                    transport: "metropolitano",
                    slot: "noche",
                    level: "medio",
                    levelLabel: "Riesgo medio",
                    symbol: "●",
                    color: "#D97706",
                    lat: -12.0567,
                    lng: -77.0365,
                    incidentType: "Acoso verbal e invasión de espacio",
                    description: "Comentarios inapropiados en zona de transbordo.",
                    anonymous: true,
                    authorEmail: "otra2@correo.pe",
                    date: "24/11/2026 19:20",
                    confirmations: 2,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría Alfonso Ugarte (350 m) y orientadores ATU"
                },
                {
                    id: "rep-3",
                    zone: "Estación Bayóvar (Línea 1 Metro)",
                    transport: "metro",
                    slot: "manana",
                    level: "alto",
                    levelLabel: "Riesgo alto",
                    symbol: "▲",
                    color: "#C82B42",
                    lat: -11.9585,
                    lng: -76.9936,
                    incidentType: "Roces no consentidos",
                    description: "Ingreso saturado al tren rumbo al sur.",
                    anonymous: true,
                    authorEmail: "otra3@correo.pe",
                    date: "26/11/2026 07:15",
                    confirmations: 3,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Seguridad Línea 1 y Módulo de Atención"
                },
                {
                    id: "rep-4",
                    zone: "Estación Ricardo Palma · Miraflores",
                    transport: "metropolitano",
                    slot: "tarde",
                    level: "bajo",
                    levelLabel: "Riesgo bajo",
                    symbol: "✓",
                    color: "#1D7A56",
                    lat: -12.1190,
                    lng: -77.0291,
                    incidentType: "Miradas persistentes / acoso expresivo",
                    description: "Situación incómoda en paradero externo.",
                    anonymous: true,
                    authorEmail: "otra4@correo.pe",
                    date: "22/11/2026 15:10",
                    confirmations: 1,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría Miraflores y módulo Serenazgo"
                },
                {
                    id: "rep-5",
                    zone: "Paradero Ceres · Ate",
                    transport: "corredores",
                    slot: "noche",
                    level: "sindatos",
                    levelLabel: "Sin datos",
                    symbol: "○",
                    color: "#6E687C",
                    lat: -12.0260,
                    lng: -76.9170,
                    incidentType: "Sin reportes suficientes",
                    description: "Zona con datos insuficientes; no implica garantía de seguridad.",
                    anonymous: true,
                    authorEmail: "sistema",
                    date: "Actualizado Nov 2026",
                    confirmations: 0,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría de Vitarte (600 m)"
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
    let historyFilter = "todos";
    let appMapFilterTransport = "todos";
    let appMapFilterSlot = "todos";

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {}
        updateExternalSyncPanel();
        updateStatusChrome();
    }

    /* ----------------------------------------------------------------------
       2. UTILIDADES DE INTERFAZ: TOAST, RELOJ, MODALES DE PERMISOS Y ONBOARDING
    ---------------------------------------------------------------------- */
    let toastTimer = null;
    function showToast(message, isAlert = false) {
        const toast = $("wkToast");
        if (!toast) return;
        const text =
            state.settings.discreetMode && isAlert
                ? "Actualización de actividad registrada."
                : message;
        toast.textContent = text;
        toast.classList.toggle("is-alert", isAlert && !state.settings.discreetMode);
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.hidden = true;
        }, 3200);
    }

    function updateClock() {
        const el = $("wkStatusTime");
        if (el) el.textContent = nowTime();
    }
    updateClock();
    setInterval(updateClock, 30000);

    function updateStatusChrome() {
        const phone = $("wkPhone");
        const gpsEl = $("wkStatusGps");
        const netEl = $("wkStatusNet");
        const rolePill = $("wkRolePill");
        const badgeInicio = $("wkBadgeInicio");

        if (phone) phone.classList.toggle("is-discreet", Boolean(state.settings.discreetMode));

        if (gpsEl) {
            const gpsOn = state.permissions.gps === "always" || state.permissions.gps === "when_in_use";
            gpsEl.textContent = gpsOn ? "GPS" : "Sin GPS";
            gpsEl.classList.toggle("is-off", !gpsOn);
        }

        if (netEl) {
            netEl.textContent = state.settings.offlineSim ? "Sin red" : "5G";
            netEl.classList.toggle("is-off", Boolean(state.settings.offlineSim));
        }

        if (rolePill) {
            if (state.session.loggedIn) {
                rolePill.hidden = false;
                rolePill.textContent = state.session.role === "s1" ? "S1" : "S2";
                rolePill.classList.toggle("is-s2", state.session.role === "s2");
            } else {
                rolePill.hidden = true;
            }
        }

        if (badgeInicio) {
            const hasAlert = Boolean(state.activeAlert);
            badgeInicio.hidden = !hasAlert;
            if (hasAlert) {
                badgeInicio.textContent = String(state.activeAlert.messages.length || 1);
            }
        }
    }

    function updateExternalSyncPanel() {
        const dot = $("liveSyncDot");
        const title = $("liveSyncTitle");
        const text = $("liveSyncText");
        if (!dot || !title || !text) return;

        if (state.activeAlert) {
            dot.classList.add("is-alert");
            title.textContent = `Alerta activa · ${state.activeAlert.id}`;
            text.textContent =
                `Estado: ${state.activeAlert.statusLabel}. ${state.activeAlert.messages.length} mensaje(s) sincronizados. Cambia de rol para verlo desde la otra cuenta.`;
        } else if (state.activeTrip) {
            dot.classList.remove("is-alert");
            title.textContent = "Viaje compartido en curso";
            text.textContent = `${state.activeTrip.origin} → ${state.activeTrip.destination} (Llegada est.: ${state.activeTrip.eta}).`;
        } else if (state.session.loggedIn) {
            dot.classList.remove("is-alert");
            title.textContent = `Sesión activa: ${state.session.name}`;
            text.textContent =
                state.session.role === "s1"
                    ? "Rol Usuaria Principal (S1). Puedes activar una alerta, compartir viaje o reportar en el mapa."
                    : "Rol Usuario de Confianza (S2). A la espera de alertas o viajes compartidos autorizados.";
        } else {
            dot.classList.remove("is-alert");
            title.textContent = "Estado sincronizado local";
            text.textContent = "Sin alertas activas. Usa los accesos rápidos para probar Usuaria (S1) o Contacto (S2).";
        }
    }

    /* Modal realista de permisos del sistema (HU-004) */
    const permissionMeta = {
        gps: {
            icon: "📍",
            title: "¿Permitir que WarmiKallpa acceda a tu ubicación?",
            desc: "Se usa solo cuando activas una alerta silenciosa, consultas tu posición en el mapa o inicias un viaje compartido voluntario.",
            impact: "Si eliges «Ahora no», la alerta se enviará sin coordenadas automáticas y podrás elegir zonas manualmente."
        },
        notifications: {
            icon: "🔔",
            title: "¿Permitir notificaciones discretas de WarmiKallpa?",
            desc: "Permite recibir confirmaciones de envío, avisos de tus contactos de confianza y alertas de proximidad.",
            impact: "Si eliges «Ahora no», verás los avisos únicamente al abrir la aplicación."
        },
        contacts: {
            icon: "👥",
            title: "¿Permitir acceso a tus contactos para tu red de confianza?",
            desc: "Facilita seleccionar familiares o amistades adultas sin escribir cada número manualmente.",
            impact: "Si eliges «Ahora no», podrás registrar tus contactos de confianza escribiendo su nombre y celular."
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

        $("wkPermIcon").textContent = meta.icon;
        $("wkPermTitle").textContent = meta.title;
        $("wkPermDesc").textContent = meta.desc;
        $("wkPermImpact").textContent = meta.impact;

        const btnUse = $("wkPermAllowUse");
        if (btnUse) btnUse.hidden = key !== "gps";

        modal.hidden = false;
    }

    function resolvePermission(value) {
        if (activePermKey) {
            state.permissions[activePermKey] = value;
            saveState();
            const labelMap = {
                always: "Permitido siempre",
                when_in_use: "Permitido al usar la app",
                denied: "Denegado (puedes cambiarlo en Configuración)"
            };
            showToast(`Permiso de ${activePermKey.toUpperCase()}: ${labelMap[value]}`);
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

    /* Onboarding en 3 pasos (HU-004) */
    const onboardingStepsS1 = [
        {
            icon: "🛡️",
            title: "Alerta silenciosa en 1 toque",
            desc: "Activa una alerta discreta sin sonidos ni confrontación. Incluso sin internet queda en cola hasta recuperar señal."
        },
        {
            icon: "🗺️",
            title: "Mapa colaborativo accesible",
            desc: "Consulta zonas de Lima Metropolitana por horario y transporte usando color, íconos y texto claro."
        },
        {
            icon: "🤝",
            title: "Tú controlas tu privacidad",
            desc: "Elige qué contactos adultos reciben alertas o viajes compartidos y revoca el acceso cuando decidas."
        }
    ];

    const onboardingStepsS2 = [
        {
            icon: "🔔",
            title: "Acompañamiento responsable",
            desc: "Recibirás alertas y ubicaciones únicamente cuando tu familiar o amiga autorice compartirlas."
        },
        {
            icon: "📍",
            title: "Información clara para ayudar",
            desc: "Consulta la ubicación autorizada, el estado del viaje y responde con mensajes rápidos de contención."
        },
        {
            icon: "🔒",
            title: "Privacidad garantizada",
            desc: "Al finalizar una alerta o viaje compartido, el acceso a la ubicación se detiene automáticamente."
        }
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
        $("wkOnbIcon").textContent = step.icon;
        $("wkOnbTitle").textContent = step.title;
        $("wkOnbDesc").textContent = step.desc;
        $("wkOnbNext").textContent = onbIndex === steps.length - 1 ? "Configurar permisos" : "Siguiente";

        const dots = $("wkOnbDots");
        dots.innerHTML = steps
            .map((_, idx) => `<span class="wk-onb-dot ${idx === onbIndex ? "is-active" : ""}"></span>`)
            .join("");
    }

    function finishOnboarding(runPermissions) {
        const role = state.session.role || "s1";
        state.onboardingDone[role] = true;
        saveState();
        $("wkOnboardingModal").hidden = true;

        if (!runPermissions) {
            showToast("Puedes revisar el onboarding y permisos en Configuración.");
            return;
        }

        if (state.permissions.gps === "unset" && role === "s1") {
            requestPermissionModal("gps", () => {
                if (state.permissions.notifications === "unset") {
                    requestPermissionModal("notifications");
                }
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

    /* Modal genérico reutilizable */
    function openGenericModal(title, htmlContent) {
        $("wkGenTitle").textContent = title;
        $("wkGenBody").innerHTML = htmlContent;
        $("wkGenericModal").hidden = false;
    }

    function closeGenericModal() {
        $("wkGenericModal").hidden = true;
    }

    $("wkGenClose")?.addEventListener("click", closeGenericModal);

    /* ----------------------------------------------------------------------
       3. AUTENTICACIÓN, REGISTRO E INVITACIÓN S2 (HU-001, HU-002, HU-003, HU-006)
    ---------------------------------------------------------------------- */
    const authTabs = document.querySelectorAll("[data-auth-mode]");
    const loginForm = $("wkLoginForm");
    const registerForm = $("wkRegisterForm");
    const inviteForm = $("wkInviteForm");

    function switchAuthMode(mode) {
        authTabs.forEach((tab) => {
            const active = tab.dataset.authMode === mode;
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
        });
        if (loginForm) loginForm.hidden = mode !== "login";
        if (registerForm) registerForm.hidden = mode !== "register";
        if (inviteForm) inviteForm.hidden = mode !== "invite";
    }

    authTabs.forEach((tab) => {
        tab.addEventListener("click", () => switchAuthMode(tab.dataset.authMode));
    });

    function signInUser(user, triggerOnboarding = true) {
        state.session = {
            loggedIn: true,
            role: user.role,
            email: user.email,
            name: user.name,
            phone: user.phone
        };
        state.loginAttempts = { count: 0, lockedUntil: 0 };
        saveState();

        currentTab = "inicio";
        currentExplorarSubtab = user.role === "s2" ? "seguimiento" : "mapa";
        renderAppShell();

        if (triggerOnboarding && !state.onboardingDone[user.role]) {
            openOnboarding(false);
        }
    }

    function quickLogin(role) {
        const user = state.users.find((u) => u.role === role);
        if (!user) return;
        signInUser(user, true);
        showToast(
            role === "s1"
                ? `Sesión iniciada como ${user.name} (Usuaria S1)`
                : `Sesión iniciada como ${user.name} (Contacto de confianza S2)`
        );
    }

    $("quickLoginS1")?.addEventListener("click", () => quickLogin("s1"));
    $("quickLoginS2")?.addEventListener("click", () => quickLogin("s2"));
    $("btnQuickUsuaria")?.addEventListener("click", () => {
        quickLogin("s1");
        $("wkPhone")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    $("btnQuickContacto")?.addEventListener("click", () => {
        quickLogin("s2");
        $("wkPhone")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    $("wkBtnRoleSwitch")?.addEventListener("click", () => {
        const nextRole = state.session.role === "s1" ? "s2" : "s1";
        const target = state.users.find((u) => u.role === nextRole);
        if (target) {
            signInUser(target, false);
            showToast(`Cambiaste a ${target.name} (${nextRole.toUpperCase()})`);
        }
    });

    $("wkBtnDiscreetQuick")?.addEventListener("click", () => {
        state.settings.discreetMode = !state.settings.discreetMode;
        saveState();
        renderAppShell();
        showToast(
            state.settings.discreetMode
                ? "Modo discreto activado: interfaz neutra."
                : "Modo discreto desactivado."
        );
    });

    /* Login con validación y bloqueo tras 3 intentos fallidos (HU-002) */
    loginForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("loginError");
        const now = Date.now();

        if (state.loginAttempts.lockedUntil > now) {
            const secs = Math.ceil((state.loginAttempts.lockedUntil - now) / 1000);
            err.textContent = `Acceso bloqueado temporalmente por intentos fallidos. Espera ${secs}s o recupera tu contraseña.`;
            err.hidden = false;
            return;
        }

        const email = $("loginEmail").value.trim().toLowerCase();
        const pass = $("loginPass").value;
        const found = state.users.find((u) => u.email.toLowerCase() === email && u.pass === pass);

        if (!found) {
            state.loginAttempts.count += 1;
            if (state.loginAttempts.count >= 3) {
                state.loginAttempts.lockedUntil = Date.now() + 30000;
                state.loginAttempts.count = 0;
                err.textContent = "Demasiados intentos fallidos. Acceso bloqueado por 30 segundos.";
            } else {
                err.textContent = "Correo o contraseña incorrectos. Verifica tus datos.";
            }
            err.hidden = false;
            saveState();
            return;
        }

        err.hidden = true;
        loginForm.reset();
        signInUser(found, true);
    });

    /* Recuperar contraseña (HU-003) */
    $("btnForgotPass")?.addEventListener("click", () => {
        openGenericModal(
            "Recuperar contraseña",
            `
            <p style="font-size:13.5px;color:#5B5470;margin-bottom:10px;">
                Ingresa tu correo registrado. Te enviaremos un enlace temporal (vigente 15 min) para crear una nueva contraseña.
            </p>
            <form id="wkRecoverForm" class="wk-form">
                <div class="wk-field">
                    <label for="recEmail">Correo electrónico</label>
                    <input id="recEmail" type="email" placeholder="marilyn@warmikallpa.pe" required>
                </div>
                <div id="recMsg" class="wk-info-note" hidden></div>
                <button type="submit" class="wk-btn wk-btn-primary wk-btn-block">Enviar enlace</button>
            </form>
            `
        );
        $("wkRecoverForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = $("recEmail").value.trim().toLowerCase();
            const msg = $("recMsg");
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                msg.textContent = "Ingresa un correo con formato válido.";
                msg.hidden = false;
                return;
            }
            msg.textContent = `Si ${email} está registrado, recibirás un enlace de restablecimiento válido por 15 minutos.`;
            msg.hidden = false;
        });
    });

    /* Registro de nueva usuaria (HU-001) */
    registerForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("regError");
        const name = $("regName").value.trim();
        const email = $("regEmail").value.trim().toLowerCase();
        const phone = $("regPhone").value.trim();
        const pass = $("regPass").value;
        const isAdult = $("regAdult").checked;

        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            err.textContent = "Ingresa tu nombre completo y un correo electrónico válido.";
            err.hidden = false;
            return;
        }
        if (!/^9\d{8}$/.test(phone)) {
            err.textContent = "Ingresa un número de celular válido en Perú (9 dígitos, inicia en 9).";
            err.hidden = false;
            return;
        }
        if (pass.length < 8) {
            err.textContent = "La contraseña debe tener al menos 8 caracteres.";
            err.hidden = false;
            return;
        }
        if (!isAdult) {
            err.textContent = "WarmiKallpa está disponible únicamente para personas mayores de 18 años.";
            err.hidden = false;
            return;
        }
        if (state.users.some((u) => u.email.toLowerCase() === email)) {
            err.textContent = "Este correo electrónico ya está registrado. Intenta iniciar sesión.";
            err.hidden = false;
            return;
        }

        const newUser = { email, pass, role: "s1", name, phone };
        state.users.push(newUser);
        state.onboardingDone.s1 = false;
        err.hidden = true;
        registerForm.reset();
        showToast("Cuenta creada con éxito. ¡Bienvenida a WarmiKallpa!");
        signInUser(newUser, true);
    });

    /* Aceptar invitación como Contacto de Confianza S2 (HU-006) */
    inviteForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("invError");
        const code = $("invCode").value.trim().toUpperCase();
        const name = $("invName").value.trim();
        const phone = $("invPhone").value.trim();
        const adult = $("invAdult").checked;

        if (code !== "WK-INV-2026") {
            err.textContent = "Código de invitación inválido o expirado. Usa WK-INV-2026 para la prueba.";
            err.hidden = false;
            return;
        }
        if (!name || !/^9\d{8}$/.test(phone)) {
            err.textContent = "Ingresa tu nombre y un número de celular válido de 9 dígitos.";
            err.hidden = false;
            return;
        }
        if (!adult) {
            err.textContent = "Debes confirmar que eres mayor de 18 años para vincularte.";
            err.hidden = false;
            return;
        }

        const email = `${name.toLowerCase().replace(/\s+/g, ".")}@confianza.pe`;
        const newContactUser = {
            email,
            pass: "Confianza2026!",
            role: "s2",
            name,
            phone
        };

        if (!state.users.some((u) => u.email === email)) {
            state.users.push(newContactUser);
        }
        if (!state.contacts.some((c) => c.phone === phone)) {
            state.contacts.push({
                id: `c-${Date.now()}`,
                email,
                name,
                relation: "Contacto invitado",
                phone,
                status: "Aceptado",
                canAlert: true,
                canTrip: true
            });
        }

        err.hidden = true;
        inviteForm.reset();
        showToast("Invitación aceptada. Se notificó a Marilyn Verona.");
        signInUser(newContactUser, true);
    });

    /* ----------------------------------------------------------------------
       4. SHELL Y BOTTOM NAVIGATION BAR (Inicio, Explorar, Configuración, Perfil)
    ---------------------------------------------------------------------- */
    const navItems = document.querySelectorAll(".wk-nav-item[data-tab]");

    function switchTab(tabName) {
        currentTab = tabName;
        const views = ["inicio", "explorar", "configuracion", "perfil"];
        views.forEach((v) => {
            const el = document.querySelector(`[data-app-view="${v}"]`);
            if (el) el.hidden = v !== tabName;
        });

        navItems.forEach((btn) => {
            const active = btn.dataset.tab === tabName;
            btn.classList.toggle("is-active", active);
            if (active) btn.setAttribute("aria-current", "page");
            else btn.removeAttribute("aria-current");
        });

        const titleMap = {
            inicio: state.settings.discreetMode
                ? "Resumen diario"
                : state.session.role === "s1"
                ? `Hola, ${state.session.name.split(" ")[0]}`
                : `Red de apoyo · ${state.session.name.split(" ")[0]}`,
            explorar: state.session.role === "s1" ? "Explorar y Mapa" : "Seguimiento y Guía",
            configuracion: "Configuración",
            perfil: "Mi Perfil"
        };

        $("wkHeaderKicker").textContent = state.settings.discreetMode
            ? "NOTAS DE VIAJE"
            : state.session.role === "s1"
            ? "USUARIA PRINCIPAL · S1"
            : "CONTACTO DE CONFIANZA · S2";
        $("wkHeaderTitle").textContent = titleMap[tabName] || "WarmiKallpa";

        if (tabName === "inicio") renderInicio();
        if (tabName === "explorar") renderExplorar();
        if (tabName === "configuracion") renderConfig();
        if (tabName === "perfil") renderPerfil();

        const vp = $("wkViewport");
        if (vp) vp.scrollTop = 0;
    }

    navItems.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (!state.session.loggedIn) return;
            switchTab(btn.dataset.tab);
        });
    });

    function renderAppShell() {
        const logged = state.session.loggedIn;
        $("wkViewAuth").hidden = logged;
        $("wkAppHeader").hidden = !logged;
        $("wkBottomNav").hidden = !logged;

        if (!logged) {
            ["inicio", "explorar", "configuracion", "perfil"].forEach((v) => {
                const el = document.querySelector(`[data-app-view="${v}"]`);
                if (el) el.hidden = true;
            });
        } else {
            switchTab(currentTab);
        }
        updateStatusChrome();
        updateExternalSyncPanel();
    }

    /* ----------------------------------------------------------------------
       5. PANTALLA INICIO (S1: ALERTA + MENSAJES + VIAJE | S2: ALERTAS RECIBIDAS)
    ---------------------------------------------------------------------- */
    function activateSilentAlert() {
        if (state.settings.practiceMode) {
            showToast("Modo práctica: alerta simulada correctamente. No se notificó a ningún contacto.");
            return;
        }

        const authorizedContacts = state.contacts.filter((c) => c.status === "Aceptado" && c.canAlert);
        const gpsAllowed =
            state.permissions.gps === "always" || state.permissions.gps === "when_in_use";

        const code = `WK-2026-${String(state.alertCounter).padStart(3, "0")}`;
        state.alertCounter += 1;

        const isOffline = Boolean(state.settings.offlineSim);
        const timestamp = nowDateTime();
        const shortTime = nowTime();

        const alertObj = {
            id: code,
            startedAt: timestamp,
            shortTime,
            status: isOffline ? "en_cola" : "enviada",
            statusLabel: isOffline
                ? "En cola (sin conexión) · se enviará al reconectar"
                : `Enviada a ${authorizedContacts.length} contacto(s) autorizado(s)`,
            locationName: gpsAllowed
                ? state.lastLocation.name
                : "Ubicación no autorizada (GPS desactivado)",
            lat: gpsAllowed ? state.lastLocation.lat : null,
            lng: gpsAllowed ? state.lastLocation.lng : null,
            gpsAuthorized: gpsAllowed,
            notifiedIds: authorizedContacts.map((c) => c.id),
            seenByContact: false,
            messages: [
                {
                    sender: "sys",
                    author: "WarmiKallpa",
                    text: isOffline
                        ? `Alerta ${code} guardada localmente sin conexión. Se enviará automáticamente al recuperar señal.`
                        : `Alerta silenciosa ${code} enviada a ${authorizedContacts.map((c) => c.name).join(", ") || "sin contactos"}.`,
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
            status: isOffline ? "En cola (offline)" : "Activa",
            location: alertObj.locationName,
            notes: "",
            evidence: []
        });

        saveState();
        renderInicio();
        showToast(
            isOffline
                ? "Sin conexión. Tu alerta quedó en cola y saldrá al reconectarte."
                : `Alerta ${code} enviada discretamente.`,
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
            state.activeAlert.statusLabel = `Recibida y respondida por ${state.session.name}`;
        }

        saveState();
        renderInicio();
        showToast("Mensaje enviado y sincronizado.");
    }

    /* Cancelación de alerta con PIN discreto (HU-012) */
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
        const code = $("wkPinInput").value.trim();
        if (code !== state.settings.cancelPin) {
            $("wkPinError").textContent = "Código incorrecto. La alerta continúa activa por seguridad.";
            $("wkPinError").hidden = false;
            return;
        }

        if (state.activeAlert) {
            const finishedId = state.activeAlert.id;
            const histItem = state.history.find((h) => h.id === finishedId);
            if (histItem) histItem.status = `Finalizada (${nowTime()})`;
            state.activeAlert = null;
            saveState();
            $("wkPinModal").hidden = true;
            renderInicio();
            showToast("Alerta finalizada. Se avisó discretamente a tus contactos.");

            // Ofrecer guía post-incidente sin obligar (HU-033 CA02)
            openGenericModal(
                "Alerta finalizada",
                `
                <p style="font-size:13.5px;color:#5B5470;">
                    Dejamos de compartir tu ubicación y avisamos discretamente a tus contactos que estás a salvo.
                </p>
                <div class="wk-info-note">
                    Cuando estés en un lugar seguro, puedes revisar la guía «Qué hacer después» o completar detalles del registro en tu Historial.
                </div>
                <div class="wk-modal-row" style="margin-top:8px;">
                    <button type="button" class="wk-btn wk-btn-outline" id="btnGuideLater">Más tarde</button>
                    <button type="button" class="wk-btn wk-btn-primary" id="btnGuideNow">Ver guía</button>
                </div>
                `
            );
            $("btnGuideLater")?.addEventListener("click", closeGenericModal);
            $("btnGuideNow")?.addEventListener("click", () => {
                closeGenericModal();
                currentExplorarSubtab = "orientacion";
                switchTab("explorar");
            });
        }
    });

    function openCallDialog(label, number, type) {
        openGenericModal(
            `${type === "emergency" ? "Línea de emergencia" : "Línea de orientación"} · ${label}`,
            `
            <p style="font-size:13.5px;color:#5B5470;">
                Al continuar se abrirá el marcador de tu dispositivo con el número precargado. Tú decides si realizas la llamada (HU-032).
            </p>
            <div style="text-align:center;padding:12px;background:#F7F3FB;border-radius:14px;">
                <strong style="font-size:26px;color:#4B2A7B;">${esc(number)}</strong>
                <div style="font-size:12px;color:#5B5470;">${esc(label)}</div>
            </div>
            <div class="wk-modal-row" style="margin-top:8px;">
                <button type="button" class="wk-btn wk-btn-outline" id="btnCopyNum">Copiar número</button>
                <a class="wk-btn wk-btn-fucsia" href="tel:${esc(number.replace(/\s+/g, ""))}">Abrir marcador</a>
            </div>
            `
        );
        $("btnCopyNum")?.addEventListener("click", () => {
            if (navigator.clipboard) navigator.clipboard.writeText(number).catch(() => {});
            showToast(`Número ${number} copiado.`);
            closeGenericModal();
        });
    }

    function renderInicio() {
        const container = $("wkViewInicio");
        if (!container) return;

        if (state.session.role === "s1") {
            renderInicioS1(container);
        } else {
            renderInicioS2(container);
        }
    }

    function renderInicioS1(container) {
        const alert = state.activeAlert;
        const trip = state.activeTrip;
        const acceptedContacts = state.contacts.filter((c) => c.status === "Aceptado");
        const alertContacts = acceptedContacts.filter((c) => c.canAlert);
        const gpsOk = state.permissions.gps === "always" || state.permissions.gps === "when_in_use";

        let html = "";

        if (state.settings.practiceMode) {
            html += `
                <div class="wk-info-note" style="background:#FEF3DC;color:#9A5B06;font-weight:600;">
                    🧪 Modo práctica activo: al pulsar «Pedir ayuda» solo verás una simulación local sin notificar contactos.
                </div>
            `;
        }

        if (!alertContacts.length) {
            html += `
                <div class="wk-info-note">
                    Aún no tienes contactos autorizados para alertas. Agrega uno en <strong>Perfil → Contactos</strong>.
                </div>
            `;
        }

        /* Bloque principal SOS o Alerta Activa con Mensajería */
        if (!alert) {
            html += `
                <div class="wk-card wk-sos-stage">
                    <span class="wk-badge ${gpsOk ? "wk-badge-teal" : "wk-badge-amber"}">
                        ${gpsOk ? "● Ubicación lista" : "⚠ Ubicación no activada"}
                    </span>
                    <button type="button" class="wk-sos-circle" id="btnAppSosTrigger">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        <strong>${state.settings.discreetMode ? "Registrar nota" : "Pedir ayuda"}</strong>
                        <small>1 toque · silencioso</small>
                    </button>
                    <p>
                        ${state.settings.discreetMode
                            ? "Interfaz neutra activa. Pulsa una vez para enviar aviso discreto."
                            : `Avisará silenciosamente a ${alertContacts.length} contacto(s) de confianza.`}
                    </p>
                    <label class="wk-check-row" style="justify-content:center;">
                        <input type="checkbox" id="s1QuickOffline" ${state.settings.offlineSim ? "checked" : ""}>
                        <span>Simular sin señal (modo cola offline)</span>
                    </label>
                </div>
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
                        <span class="wk-badge wk-badge-pink">● ${esc(alert.id)}</span>
                        <span class="wk-badge ${alert.status === "en_cola" ? "wk-badge-amber" : "wk-badge-teal"}">
                            ${alert.status === "en_cola" ? "En cola" : alert.seenByContact ? "Leída por S2" : "Enviada"}
                        </span>
                    </div>
                    <h4>${state.settings.discreetMode ? "Registro activo" : "Alerta silenciosa en curso"}</h4>
                    <p>
                        <strong>Estado:</strong> ${esc(alert.statusLabel)}<br>
                        <strong>Ubicación:</strong> ${esc(alert.locationName)} · ${esc(alert.shortTime)}
                    </p>
                    ${alert.status === "en_cola" ? `<button type="button" class="wk-btn wk-btn-teal wk-btn-sm" id="btnReconnectNow">Reconectar y enviar ahora</button>` : ""}

                    <div class="wk-msg-feed" id="s1MsgFeed">${msgsHtml}</div>

                    <div class="wk-quick-chips" aria-label="Mensajes rápidos discretos">
                        <button type="button" class="wk-chip-btn" data-quick-msg="Bus lleno, estoy incómoda pero alerta.">Bus lleno, alerta</button>
                        <button type="button" class="wk-chip-btn" data-quick-msg="Voy a bajar en la siguiente estación.">Bajo en sig. estación</button>
                        <button type="button" class="wk-chip-btn" data-quick-msg="Por favor llámame ahora como si fuera urgente.">Llámame ahora</button>
                    </div>

                    <form class="wk-inline-form" id="s1MsgForm">
                        <label class="sr-only" for="s1MsgInput">Enviar mensaje a tu contacto</label>
                        <input id="s1MsgInput" type="text" maxlength="180" placeholder="Escribe un aviso discreto…" required>
                        <button type="submit" class="wk-btn wk-btn-primary wk-btn-sm">Enviar</button>
                    </form>

                    <button type="button" class="wk-btn wk-btn-outline wk-btn-block" id="btnCancelAlertPin">
                        Finalizar alerta con código discreto (PIN)
                    </button>
                </div>
            `;
        }

        /* Bloque de Viaje Compartido (HU-018, HU-019) */
        if (!trip) {
            const tripContacts = acceptedContacts.filter((c) => c.canTrip);
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Viaje compartido</h4>
                        <span class="wk-badge wk-badge-purple">Voluntario</span>
                    </div>
                    <p>Comparte tu trayecto solo mientras dure tu viaje y avisa con un toque al llegar.</p>
                    <form id="s1TripForm" class="wk-form">
                        <div class="wk-field">
                            <label for="tripOrigin">Origen</label>
                            <input id="tripOrigin" type="text" value="Estación Matellini (Chorrillos)" required>
                        </div>
                        <div class="wk-field">
                            <label for="tripDest">Destino</label>
                            <input id="tripDest" type="text" value="Estación Central (Lima)" required>
                        </div>
                        <div class="wk-field">
                            <label for="tripEta">Hora estimada de llegada</label>
                            <input id="tripEta" type="time" value="08:30" required>
                        </div>
                        <div>
                            <span class="wk-mini-label">Compartir con:</span>
                            ${
                                tripContacts.length
                                    ? tripContacts
                                          .map(
                                              (c) => `
                                        <label class="wk-check-row">
                                            <input type="checkbox" name="tripContacts" value="${esc(c.id)}" checked>
                                            <span>${esc(c.name)} (${esc(c.relation)})</span>
                                        </label>
                                    `
                                          )
                                          .join("")
                                    : `<p>Activa el permiso de viaje para un contacto en Perfil.</p>`
                            }
                        </div>
                        <button type="submit" class="wk-btn wk-btn-teal wk-btn-block">Iniciar viaje compartido</button>
                    </form>
                </div>
            `;
        } else {
            html += `
                <div class="wk-card wk-card-trip">
                    <div class="wk-card-head">
                        <h4>Viaje en curso</h4>
                        <span class="wk-badge wk-badge-teal">● Compartiendo</span>
                    </div>
                    <p>
                        <strong>Ruta:</strong> ${esc(trip.origin)} → ${esc(trip.destination)}<br>
                        <strong>Llegada estimada:</strong> ${esc(trip.eta)} · <strong>Contactos:</strong> ${esc(trip.contactNames.join(", "))}
                    </p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-block" id="btnFinishTripSafe">
                        ✓ Llegué a salvo (detener ubicación)
                    </button>
                </div>
            `;
        }

        /* Accesos rápidos a líneas oficiales (HU-032) */
        html += `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>Líneas oficiales</h4>
                    <span class="wk-badge wk-badge-gray">Perú</span>
                </div>
                <div class="wk-emg-grid">
                    <button type="button" class="wk-emg-btn is-emergency" data-call-label="Policía Nacional (PNP)" data-call-num="105" data-call-type="emergency">
                        <strong>105</strong>
                        <small>Emergencia PNP</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Línea 100 · MIMP" data-call-num="100" data-call-type="orient">
                        <strong>100</strong>
                        <small>Orientación 24h</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Central ATU Lima" data-call-num="01 203 9000" data-call-type="orient">
                        <strong>ATU</strong>
                        <small>Transporte</small>
                    </button>
                </div>
            </div>
        `;

        container.innerHTML = html;

        /* Eventos de Inicio S1 */
        $("btnAppSosTrigger")?.addEventListener("click", () => {
            if (state.permissions.gps === "unset") {
                requestPermissionModal("gps", () => activateSilentAlert());
            } else {
                activateSilentAlert();
            }
        });

        $("s1QuickOffline")?.addEventListener("change", (e) => {
            state.settings.offlineSim = e.target.checked;
            saveState();
            showToast(
                state.settings.offlineSim
                    ? "Modo sin señal activado para la prueba."
                    : "Conexión restablecida."
            );
        });

        $("btnReconnectNow")?.addEventListener("click", () => {
            state.settings.offlineSim = false;
            if (state.activeAlert && state.activeAlert.status === "en_cola") {
                state.activeAlert.status = "enviada";
                state.activeAlert.statusLabel = "Conexión recuperada · Alerta enviada a tus contactos";
                state.activeAlert.messages.push({
                    sender: "sys",
                    author: "WarmiKallpa",
                    text: "Conexión restablecida. La alerta en cola fue enviada automáticamente.",
                    time: nowTime()
                });
                const histItem = state.history.find((h) => h.id === state.activeAlert.id);
                if (histItem) histItem.status = "Activa (enviada al reconectar)";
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

        $("s1TripForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const checked = [...container.querySelectorAll('input[name="tripContacts"]:checked')].map(
                (i) => i.value
            );
            if (!checked.length) {
                showToast("Selecciona al menos un contacto de confianza para compartir el viaje.");
                return;
            }
            const startTrip = () => {
                const origin = $("tripOrigin").value.trim();
                const destination = $("tripDest").value.trim();
                const eta = $("tripEta").value;
                const names = state.contacts
                    .filter((c) => checked.includes(c.id))
                    .map((c) => c.name);
                state.activeTrip = {
                    id: `VJ-${Date.now()}`,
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
                    notes: `Compartido con: ${names.join(", ")}`,
                    evidence: []
                });
                saveState();
                renderInicio();
                showToast("Viaje compartido iniciado. Tus contactos elegidos ya pueden verlo.");
            };

            if (state.permissions.gps === "unset") {
                requestPermissionModal("gps", startTrip);
            } else {
                startTrip();
            }
        });

        $("btnFinishTripSafe")?.addEventListener("click", () => {
            if (!state.activeTrip) return;
            const hist = state.history.find((h) => h.id === state.activeTrip.id);
            if (hist) hist.status = `Finalizado · Llegó a salvo (${nowTime()})`;
            state.activeTrip = null;
            saveState();
            renderInicio();
            showToast("Aviso de llegada enviado. Dejaste de compartir tu ubicación.");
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
        const myContactEntry = state.contacts.find(
            (c) =>
                c.email?.toLowerCase() === state.session.email.toLowerCase() ||
                c.phone === state.session.phone
        );
        const linked = Boolean(myContactEntry);
        const canSeeAlert =
            linked &&
            myContactEntry.canAlert &&
            state.activeAlert &&
            state.activeAlert.status !== "en_cola";
        const canSeeTrip =
            linked &&
            myContactEntry.canTrip &&
            state.activeTrip &&
            state.activeTrip.contactIds.includes(myContactEntry.id);

        let html = "";

        if (!linked) {
            html += `
                <div class="wk-card">
                    <h4>Sin vinculaciones activas</h4>
                    <p>Actualmente no estás vinculado con ninguna usuaria. Cuando aceptes una invitación, sus alertas autorizadas aparecerán aquí.</p>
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
                        <span class="wk-badge wk-badge-pink">⚠ ALERTA RECIBIDA</span>
                        <span class="wk-badge wk-badge-purple">${esc(alert.id)}</span>
                    </div>
                    <h4>Marilyn Verona necesita apoyo</h4>
                    <p>
                        <strong>Activada:</strong> ${esc(alert.startedAt)}<br>
                        <strong>Ubicación autorizada:</strong> ${
                            alert.gpsAuthorized
                                ? esc(alert.locationName)
                                : "La usuaria no compartió GPS en esta alerta."
                        }
                    </p>
                    <div class="wk-modal-row">
                        <button type="button" class="wk-btn wk-btn-teal wk-btn-sm" id="s2SeeMapBtn">Ver en mapa</button>
                        <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="s2SeeGuideBtn">Cómo ayudar</button>
                    </div>

                    <div class="wk-msg-feed" id="s2MsgFeed">${msgsHtml}</div>

                    <div class="wk-quick-chips" aria-label="Respuestas rápidas de apoyo">
                        <button type="button" class="wk-chip-btn" data-s2-msg="Recibí tu alerta, estoy atento. ¿Puedes acercarte al personal de estación?">Estoy atento</button>
                        <button type="button" class="wk-chip-btn" data-s2-msg="Te llamo en este instante, mantén la calma.">Te llamo ahora</button>
                        <button type="button" class="wk-chip-btn" data-s2-msg="Voy en camino hacia tu ubicación.">Voy en camino</button>
                    </div>

                    <form class="wk-inline-form" id="s2MsgForm">
                        <label class="sr-only" for="s2MsgInput">Responder a Marilyn</label>
                        <input id="s2MsgInput" type="text" maxlength="180" placeholder="Responde a Marilyn…" required>
                        <button type="submit" class="wk-btn wk-btn-teal wk-btn-sm">Responder</button>
                    </form>
                </div>
            `;
        } else {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Sin alertas activas</h4>
                        <span class="wk-badge wk-badge-teal">● Tranquilo</span>
                    </div>
                    <p>
                        Estás vinculado con <strong>Marilyn Verona</strong>. Solo verás su ubicación cuando ella active una alerta o inicie un viaje compartido contigo.
                    </p>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="s2GoGuideIdle">
                        Repasar guía «Cómo responder a una alerta»
                    </button>
                </div>
            `;
        }

        if (canSeeTrip) {
            html += `
                <div class="wk-card wk-card-trip">
                    <div class="wk-card-head">
                        <h4>Viaje compartido activo</h4>
                        <span class="wk-badge wk-badge-teal">● En trayecto</span>
                    </div>
                    <p>
                        <strong>Marilyn Verona</strong> compartió su viaje:<br>
                        ${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)}<br>
                        Llegada estimada: <strong>${esc(state.activeTrip.eta)}</strong>
                    </p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-block" id="s2SeeTripMap">
                        Ver recorrido en Explorar
                    </button>
                </div>
            `;
        }

        html += `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>Accesos de emergencia (HU-042)</h4>
                    <span class="wk-badge wk-badge-gray">Perú</span>
                </div>
                <div class="wk-emg-grid">
                    <button type="button" class="wk-emg-btn is-emergency" data-call-label="Policía Nacional (PNP)" data-call-num="105" data-call-type="emergency">
                        <strong>105</strong>
                        <small>Emergencia PNP</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Línea 100 · MIMP" data-call-num="100" data-call-type="orient">
                        <strong>100</strong>
                        <small>Orientación</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Central ATU Lima" data-call-num="01 203 9000" data-call-type="orient">
                        <strong>ATU</strong>
                        <small>Transporte</small>
                    </button>
                </div>
            </div>
        `;

        container.innerHTML = html;

        $("s2SeeMapBtn")?.addEventListener("click", () => {
            currentExplorarSubtab = "seguimiento";
            switchTab("explorar");
        });
        $("s2SeeTripMap")?.addEventListener("click", () => {
            currentExplorarSubtab = "seguimiento";
            switchTab("explorar");
        });
        $("s2SeeGuideBtn")?.addEventListener("click", () => {
            currentExplorarSubtab = "como-ayudar";
            switchTab("explorar");
        });
        $("s2GoGuideIdle")?.addEventListener("click", () => {
            currentExplorarSubtab = "como-ayudar";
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

    /* ----------------------------------------------------------------------
       6. PANTALLA EXPLORAR (MAPA REAL LEAFLET + REPORTAR + RUTAS + ORIENTACIÓN)
    ---------------------------------------------------------------------- */
    let appMap = null;
    let appMapLayer = null;
    let appUserMarker = null;

    function initAppMap() {
        const el = $("wkAppMap");
        if (!el || typeof L === "undefined") return;

        if (!appMap) {
            appMap = L.map("wkAppMap", { zoomControl: true }).setView([-12.0567, -77.0365], 11);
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
                showToast("Ubicación de referencia actualizada para tus alertas y reportes.");
            });
        }

        renderAppMapMarkers();
        setTimeout(() => appMap.invalidateSize(), 160);
    }

    function renderAppMapMarkers() {
        if (!appMap || !appMapLayer || typeof L === "undefined") return;
        appMapLayer.clearLayers();

        const detailBox = $("wkAppZoneDetail");

        /* Vista S2: respeta estrictamente privacidad (HU-018 CA03, HU-042, HU-043) */
        if (state.session.role === "s2") {
            const hasAlertGps =
                state.activeAlert &&
                state.activeAlert.status !== "en_cola" &&
                state.activeAlert.gpsAuthorized &&
                state.activeAlert.lat;
            const hasTrip = Boolean(state.activeTrip);

            if (hasAlertGps) {
                const pos = [state.activeAlert.lat, state.activeAlert.lng];
                L.circleMarker(pos, {
                    radius: 12,
                    color: "#B3174F",
                    fillColor: "#B3174F",
                    fillOpacity: 0.45
                })
                    .bindPopup(`<strong>Alerta de Marilyn</strong><br>${esc(state.activeAlert.locationName)}`)
                    .addTo(appMapLayer)
                    .openPopup();
                appMap.setView(pos, 14);
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-alert">
                            <h4>Ubicación autorizada por alerta</h4>
                            <p>${esc(state.activeAlert.locationName)} · Última actualización: ${esc(state.activeAlert.shortTime)}</p>
                            <small style="color:#5B5470;">El acceso se revocará automáticamente cuando Marilyn finalice la alerta.</small>
                        </div>
                    `;
                }
            } else if (hasTrip) {
                const pos = [state.activeTrip.lat, state.activeTrip.lng];
                L.circleMarker(pos, {
                    radius: 11,
                    color: "#0F766E",
                    fillColor: "#0F766E",
                    fillOpacity: 0.45
                })
                    .bindPopup(`<strong>Viaje compartido de Marilyn</strong><br>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)}`)
                    .addTo(appMapLayer)
                    .openPopup();
                appMap.setView(pos, 13);
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-trip">
                            <h4>Viaje en curso</h4>
                            <p>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)} (Llegada est. ${esc(state.activeTrip.eta)})</p>
                        </div>
                    `;
                }
            } else {
                appMap.setView([-12.0567, -77.0365], 12);
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card">
                            <h4>Ubicación privada</h4>
                            <p>Marilyn no tiene una alerta ni un viaje compartido activo contigo en este momento. Por privacidad (HU-018/HU-043), su posición no es visible.</p>
                        </div>
                    `;
                }
            }
            return;
        }

        /* Vista S1: mapa colaborativo filtrable con color + símbolo + texto */
        const filtered = state.reports.filter((r) => {
            const okT = appMapFilterTransport === "todos" || r.transport === appMapFilterTransport;
            const okS = appMapFilterSlot === "todos" || r.slot === appMapFilterSlot;
            return okT && okS;
        });

        filtered.forEach((rep) => {
            const circle = L.circle([rep.lat, rep.lng], {
                radius: 580,
                color: rep.color,
                fillColor: rep.color,
                fillOpacity: 0.28,
                weight: 2,
                dashArray: rep.level === "sindatos" ? "5 5" : null
            });

            circle.bindTooltip(`${rep.symbol} ${rep.levelLabel}`, {
                permanent: true,
                direction: "center",
                className: "zona-etiqueta"
            });

            circle.on("click", () => renderZoneDetailCard(rep));
            circle.addTo(appMapLayer);
        });

        /* Pin de ubicación actual/seleccionada */
        if (state.lastLocation && state.lastLocation.lat) {
            appUserMarker = L.marker([state.lastLocation.lat, state.lastLocation.lng], {
                alt: state.lastLocation.name
            })
                .bindPopup(`<strong>Tu punto actual</strong><br>${esc(state.lastLocation.name)}`)
                .addTo(appMapLayer);
        }

        if (detailBox) {
            if (!filtered.length) {
                detailBox.innerHTML = `
                    <div class="wk-card">
                        <p>No hay reportes para esta combinación de filtros. Prueba ampliar la búsqueda.</p>
                    </div>
                `;
            } else {
                renderZoneDetailCard(filtered[0]);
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
                        ${esc(rep.symbol)} ${esc(rep.levelLabel)}
                    </span>
                </div>
                <p>
                    <strong>Situación:</strong> ${esc(rep.incidentType)}<br>
                    <strong>Detalle:</strong> ${esc(rep.description)}<br>
                    <strong>Punto de auxilio:</strong> ${esc(rep.helpPoint)}
                </p>
                <small style="color:#5B5470;">
                    Registro colaborativo (${esc(rep.date)}) · ${rep.confirmations} confirmación(es) · Sin datos personales de reportantes.
                </small>
                <div class="wk-modal-row">
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="btnConfirmRep" ${alreadyConfirmed || isOwn ? "disabled" : ""}>
                        ${isOwn ? "Tu reporte" : alreadyConfirmed ? "✓ Confirmado" : "Confirmar experiencia"}
                    </button>
                    <button type="button" class="wk-btn wk-btn-ghost wk-btn-sm" id="btnFlagRep">
                        ${rep.flagged ? "Reportado a moderación" : "Marcar dudoso"}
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
            showToast("Reporte enviado a revisión de moderación (HU-029).");
        });
    }

    $("wkAppLocateBtn")?.addEventListener("click", () => {
        const doLocate = () => {
            if (!navigator.geolocation) {
                showToast("Geolocalización no disponible. Centrado en Estación Central.");
                appMap?.setView([-12.0567, -77.0365], 14);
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
                    appMap?.setView([pos.coords.latitude, pos.coords.longitude], 15);
                    renderAppMapMarkers();
                    showToast("Mapa centrado en tu ubicación actual.");
                },
                () => {
                    state.lastLocation = {
                        name: "Estación Central · Lima (simulado)",
                        lat: -12.0567,
                        lng: -77.0365
                    };
                    saveState();
                    appMap?.setView([-12.0567, -77.0365], 14);
                    renderAppMapMarkers();
                    showToast("Ubicación simulada en Estación Central.");
                }
            );
        };

        if (state.permissions.gps !== "always" && state.permissions.gps !== "when_in_use") {
            requestPermissionModal("gps", (val) => {
                if (val === "always" || val === "when_in_use") doLocate();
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
                      { id: "mapa", label: "Mapa" },
                      { id: "reportar", label: "Reportar" },
                      { id: "rutas", label: "Rutas" },
                      { id: "orientacion", label: "Orientación" }
                  ]
                : [
                      { id: "seguimiento", label: "Mapa en vivo" },
                      { id: "como-ayudar", label: "Cómo ayudar" },
                      { id: "orientacion", label: "Canales" }
                  ];

        if (!tabs.some((t) => t.id === currentExplorarSubtab)) {
            currentExplorarSubtab = tabs[0].id;
        }

        tabsEl.innerHTML = tabs
            .map(
                (t) => `
                <button type="button" class="wk-subtab ${t.id === currentExplorarSubtab ? "is-active" : ""}" data-subtab="${t.id}">
                    ${esc(t.label)}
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

        const isMapSubtab = currentExplorarSubtab === "mapa" || currentExplorarSubtab === "seguimiento";
        mapPanel.hidden = !isMapSubtab;
        subContent.hidden = isMapSubtab;

        if (isMapSubtab) {
            if (filtersEl) {
                if (state.session.role === "s1") {
                    filtersEl.hidden = false;
                    filtersEl.innerHTML = `
                        <select id="appFilterTrans" aria-label="Filtrar por transporte">
                            <option value="todos" ${appMapFilterTransport === "todos" ? "selected" : ""}>Todo transporte</option>
                            <option value="metropolitano" ${appMapFilterTransport === "metropolitano" ? "selected" : ""}>Metropolitano</option>
                            <option value="metro" ${appMapFilterTransport === "metro" ? "selected" : ""}>Metro Línea 1</option>
                            <option value="corredores" ${appMapFilterTransport === "corredores" ? "selected" : ""}>Corredores</option>
                        </select>
                        <select id="appFilterSlot" aria-label="Filtrar por franja horaria">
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
                } else {
                    filtersEl.hidden = true;
                }
            }
            initAppMap();
            return;
        }

        /* Subpestaña: Reportar incidente (HU-025, HU-026, HU-037) */
        if (currentExplorarSubtab === "reportar") {
            subContent.innerHTML = `
                <div class="wk-card">
                    <h4>Reportar incidente en el mapa</h4>
                    <p>Tu reporte ayuda a otras pasajeras a planificar sus trayectos. Su publicación pasa por revisión.</p>
                    <form id="wkReportForm" class="wk-form" novalidate>
                        <div class="wk-field">
                            <label for="repType">Tipo de situación *</label>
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
                            <label for="repDesc">Descripción (opcional)</label>
                            <textarea id="repDesc" placeholder="Ej. Ocurrió en la puerta central durante hora punta."></textarea>
                        </div>
                        <div class="wk-field">
                            <label for="repEvidence">Adjuntar nota/evidencia (opcional, máx. 5 MB)</label>
                            <input id="repEvidence" type="file" accept="image/*,audio/*">
                            <small style="font-size:11.5px;color:#5B5470;">⚠ Adjunta evidencia solo si te encuentras en un lugar seguro. Nunca se muestra en el mapa público (HU-037).</small>
                        </div>
                        <label class="wk-check-row">
                            <input type="checkbox" id="repAnon" checked>
                            <span>Reportar de forma anónima (mi nombre nunca aparece públicamente).</span>
                        </label>
                        <div id="repErr" class="wk-form-error" hidden></div>
                        <button type="submit" class="wk-btn wk-btn-primary wk-btn-block">Enviar reporte colaborativo</button>
                    </form>
                </div>
            `;

            $("wkReportForm")?.addEventListener("submit", (e) => {
                e.preventDefault();
                const type = $("repType").value;
                const zone = $("repZone").value.trim();
                const transport = $("repTrans").value;
                const desc = $("repDesc").value.trim() || "Reporte registrado por usuaria.";
                const anon = $("repAnon").checked;
                const fileInput = $("repEvidence");
                const err = $("repErr");

                if (!type || !zone) {
                    err.textContent = "Completa el tipo de situación y la estación o paradero.";
                    err.hidden = false;
                    return;
                }
                if (fileInput?.files?.[0] && fileInput.files[0].size > 5 * 1024 * 1024) {
                    err.textContent = "El archivo excede el límite permitido de 5 MB.";
                    err.hidden = false;
                    return;
                }

                const repId = `REP-${Date.now().toString().slice(-4)}`;
                const newRep = {
                    id: repId,
                    zone,
                    transport,
                    slot: "manana",
                    level: "medio",
                    levelLabel: "Riesgo medio",
                    symbol: "●",
                    color: "#D97706",
                    lat: state.lastLocation.lat + (Math.random() - 0.5) * 0.015,
                    lng: state.lastLocation.lng + (Math.random() - 0.5) * 0.015,
                    incidentType: type,
                    description: desc,
                    anonymous: anon,
                    authorEmail: state.session.email,
                    date: nowDateTime(),
                    confirmations: 0,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Personal de estación o Comisaría más cercana"
                };

                state.reports.unshift(newRep);
                state.history.unshift({
                    id: repId,
                    type: "reporte",
                    title: `Reporte ${anon ? "(Anónimo)" : ""} · ${zone}`,
                    date: nowDateTime(),
                    status: "Recibido · En revisión",
                    location: zone,
                    notes: `${type}. ${desc}`,
                    evidence: fileInput?.files?.[0] ? [fileInput.files[0].name] : []
                });

                saveState();
                showToast("Reporte registrado. Visible en el mapa y en tu historial privado.");
                currentExplorarSubtab = "mapa";
                renderExplorar();
            });
            return;
        }

        /* Subpestaña: Rutas comparativas (HU-030) */
        if (currentExplorarSubtab === "rutas") {
            subContent.innerHTML = `
                <div class="wk-card">
                    <h4>Comparar rutas por reportes</h4>
                    <form id="wkRouteForm" class="wk-form">
                        <div class="wk-field">
                            <label for="rtOrigin">Origen</label>
                            <input id="rtOrigin" value="Chorrillos (Est. Matellini)" required>
                        </div>
                        <div class="wk-field">
                            <label for="rtDest">Destino</label>
                            <input id="rtDest" value="San Isidro (Est. Canaval y Moreyra)" required>
                        </div>
                        <button type="submit" class="wk-btn wk-btn-primary wk-btn-block">Buscar alternativas</button>
                    </form>
                </div>
                <div id="wkRouteResults"></div>
            `;

            const renderRoutes = () => {
                const o = $("rtOrigin").value.trim();
                const d = $("rtDest").value.trim();
                $("wkRouteResults").innerHTML = `
                    <div class="wk-card">
                        <div class="wk-card-head">
                            <h4>Ruta A · Expreso 1 + Corredor</h4>
                            <span class="wk-badge wk-badge-teal">✓ Menor reporte</span>
                        </div>
                        <p>${esc(o)} → ${esc(d)} · Est. 34 min · Paraderos con presencia de orientadores ATU.</p>
                    </div>
                    <div class="wk-card">
                        <div class="wk-card-head">
                            <h4>Ruta B · Regular B (hora punta)</h4>
                            <span class="wk-badge wk-badge-amber">● Reportes moderados</span>
                        </div>
                        <p>${esc(o)} → ${esc(d)} · Est. 29 min · Alta congestión entre 7:00 y 8:30 a. m.</p>
                    </div>
                    <div class="wk-info-note">
                        Aviso (HU-030): las opciones se basan en reportes colaborativos; la ausencia de reportes no garantiza seguridad ni reemplaza una evaluación oficial.
                    </div>
                `;
            };

            $("wkRouteForm")?.addEventListener("submit", (e) => {
                e.preventDefault();
                renderRoutes();
            });
            renderRoutes();
            return;
        }

        /* Subpestaña: Cómo ayudar para Contacto de Confianza S2 (HU-043) */
        if (currentExplorarSubtab === "como-ayudar") {
            subContent.innerHTML = `
                <div class="wk-card">
                    <h4>Cómo responder a una alerta (HU-043)</h4>
                    <p>Sigue estas recomendaciones para apoyar sin aumentar el riesgo de la usuaria:</p>
                    <ol style="padding-left:18px;font-size:13.5px;color:#5B5470;display:flex;flex-direction:column;gap:8px;">
                        <li><strong>Confirma con calma:</strong> envía un mensaje breve desde Inicio y evita exigir llamadas si ella está en un bus congestionado.</li>
                        <li><strong>Respeta sus decisiones:</strong> consulta qué tipo de apoyo necesita (acompañamiento, aviso a familiar cercano o llamada al 105).</li>
                        <li><strong>No confrontes a distancia:</strong> oriéntala hacia estaciones con personal ATU, policía o espacios concurridos.</li>
                        <li><strong>Escucha después del incidente:</strong> acompáñala sin culpabilizarla y ayúdala a revisar los canales oficiales si decide denunciar.</li>
                    </ol>
                </div>
            `;
            return;
        }

        /* Subpestaña: Orientación, Guía post-incidente y Derechos (HU-015, HU-031 a HU-036) */
        const tips = [
            { id: "tip-1", title: "Antes de viajar", text: "Revisa los reportes por franja horaria y configura tus contactos de confianza." },
            { id: "tip-2", title: "En la unidad", text: "Ubícate cerca de puertas o zonas visibles y ten tu alerta lista en un toque." },
            { id: "tip-3", title: "En la estación", text: "Identifica al personal orientador de la ATU o efectivos PNP en el ingreso." }
        ];

        subContent.innerHTML = `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>Qué hacer después de un incidente</h4>
                    <span class="wk-badge wk-badge-purple">HU-033</span>
                </div>
                <ol style="padding-left:18px;font-size:13.5px;color:#5B5470;display:flex;flex-direction:column;gap:7px;">
                    <li><strong>1. Ponte a salvo:</strong> baja en una estación concurrida y acércate al personal autorizado. No es tu culpa.</li>
                    <li><strong>2. Pide acompañamiento:</strong> comunícate con tu red de confianza desde Inicio.</li>
                    <li><strong>3. Registra detalles cuando estés segura:</strong> hora, estación, placa o número de unidad en tu Historial.</li>
                    <li><strong>4. Consulta canales oficiales:</strong> puedes recibir orientación gratuita y confidencial antes de decidir si denuncias.</li>
                </ol>
            </div>

            <div class="wk-card">
                <h4>Canales oficiales vigentes (Nov 2026)</h4>
                <p><strong>Policía Nacional (105):</strong> Emergencias e intervención inmediata (24 h).</p>
                <p><strong>Línea 100 · MIMP:</strong> Orientación psicológica y legal gratuita (24 h).</p>
                <p><strong>ATU Lima y Callao:</strong> Protocolo contra el acoso en Metropolitano y corredores (personal en estaciones).</p>
                <p><strong>Centros de Emergencia Mujer (CEM):</strong> Acompañamiento legal y social gratuito.</p>
                <a class="wk-btn wk-btn-outline wk-btn-sm" href="recursos.html">Abrir directorio completo ↗</a>
            </div>

            <div class="wk-card">
                <h4>Recomendaciones de prevención (HU-035)</h4>
                ${tips
                    .map((tip) => {
                        const saved = state.savedTips.includes(tip.id);
                        return `
                        <div class="wk-switch-row">
                            <div>
                                <strong>${esc(tip.title)}</strong>
                                <small>${esc(tip.text)}</small>
                            </div>
                            <button type="button" class="wk-chip-btn" data-save-tip="${tip.id}">
                                ${saved ? "★ Guardado" : "☆ Guardar"}
                            </button>
                        </div>
                    `;
                    })
                    .join("")}
            </div>

            <div class="wk-info-note">
                <strong>Marco legal (Ley N.° 30314):</strong> el acoso sexual en espacios públicos y transporte está sancionado en el Perú. Esta información es orientativa y no reemplaza asesoría legal profesional (HU-036).
            </div>
        `;

        subContent.querySelectorAll("[data-save-tip]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.saveTip;
                if (state.savedTips.includes(id)) {
                    state.savedTips = state.savedTips.filter((x) => x !== id);
                } else {
                    state.savedTips.push(id);
                }
                saveState();
                renderExplorar();
            });
        });
    }

    /* ----------------------------------------------------------------------
       7. PANTALLA CONFIGURACIÓN (PERMISOS, MODO DISCRETO, GESTO/PRÁCTICA, PROXIMIDAD)
    ---------------------------------------------------------------------- */
    function permText(val) {
        if (val === "always") return "Permitido siempre";
        if (val === "when_in_use") return "Al usar la app";
        if (val === "denied") return "Denegado";
        return "Sin configurar";
    }

    function renderConfig() {
        const container = $("wkViewConfig");
        if (!container) return;

        container.innerHTML = `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>Permisos del dispositivo (HU-004)</h4>
                    <span class="wk-badge wk-badge-purple">Control total</span>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Ubicación / GPS</strong>
                        <small>Estado: ${permText(state.permissions.gps)}</small>
                    </div>
                    <button type="button" class="wk-chip-btn" data-req-perm="gps">Configurar</button>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Notificaciones discretas</strong>
                        <small>Estado: ${permText(state.permissions.notifications)}</small>
                    </div>
                    <button type="button" class="wk-chip-btn" data-req-perm="notifications">Configurar</button>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Acceso a contactos</strong>
                        <small>Estado: ${permText(state.permissions.contacts)}</small>
                    </div>
                    <button type="button" class="wk-chip-btn" data-req-perm="contacts">Configurar</button>
                </div>
            </div>

            <div class="wk-card">
                <h4>Privacidad y Modo Discreto (HU-048)</h4>
                <div class="wk-switch-row">
                    <div>
                        <strong>Activar modo discreto</strong>
                        <small>Cambia la interfaz a tonos neutros y oculta texto sensible en avisos.</small>
                    </div>
                    <label class="wk-toggle">
                        <input type="checkbox" id="cfgDiscreet" ${state.settings.discreetMode ? "checked" : ""}>
                        <span class="wk-toggle-track"></span>
                    </label>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Simular sin conexión (offline)</strong>
                        <small>Prueba el encolado automático de alertas con señal débil (HU-014).</small>
                    </div>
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
                <h4>Activación de alerta y avisos (HU-008, HU-009, HU-027)</h4>
                <div class="wk-field">
                    <label for="cfgActivation">Mecanismo de activación</label>
                    <select id="cfgActivation">
                        <option value="one_tap" ${state.settings.activationMode === "one_tap" ? "selected" : ""}>Botón en pantalla principal (1 toque)</option>
                        <option value="triple_volume" ${state.settings.activationMode === "triple_volume" ? "selected" : ""}>Gesto discreto: 3 toques botón volumen (si es compatible)</option>
                    </select>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Modo de práctica</strong>
                        <small>Prueba activar tu alerta sin notificar a tus contactos reales.</small>
                    </div>
                    <label class="wk-toggle">
                        <input type="checkbox" id="cfgPractice" ${state.settings.practiceMode ? "checked" : ""}>
                        <span class="wk-toggle-track"></span>
                    </label>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Avisos de proximidad</strong>
                        <small>Notificación silenciosa al acercarte a zonas con más reportes.</small>
                    </div>
                    <label class="wk-toggle">
                        <input type="checkbox" id="cfgProximity" ${state.settings.proximityAlerts ? "checked" : ""}>
                        <span class="wk-toggle-track"></span>
                    </label>
                </div>
                <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="btnTestProximity">
                    Probar aviso de proximidad
                </button>
            </div>
            `
                    : `
            <div class="wk-card">
                <h4>Preferencias de recepción S2</h4>
                <div class="wk-switch-row">
                    <div>
                        <strong>Priorizar avisos de emergencia</strong>
                        <small>Resaltar de inmediato alertas enviadas por usuarias vinculadas.</small>
                    </div>
                    <label class="wk-toggle">
                        <input type="checkbox" id="cfgS2Sound" ${state.settings.s2SoundAlert ? "checked" : ""}>
                        <span class="wk-toggle-track"></span>
                    </label>
                </div>
            </div>
            `
            }

            <div class="wk-card">
                <button type="button" class="wk-btn wk-btn-outline wk-btn-block" id="btnReopenOnboarding">
                    Ver explicación inicial (Onboarding)
                </button>
            </div>
        `;

        container.querySelectorAll("[data-req-perm]").forEach((btn) => {
            btn.addEventListener("click", () => requestPermissionModal(btn.dataset.reqPerm));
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
            showToast(e.target.checked ? "Sin conexión simulado." : "Conexión restaurada.");
        });

        $("cfgActivation")?.addEventListener("change", (e) => {
            state.settings.activationMode = e.target.value;
            saveState();
            showToast("Modo de activación guardado.");
        });

        $("cfgPractice")?.addEventListener("change", (e) => {
            state.settings.practiceMode = e.target.checked;
            saveState();
            showToast(
                e.target.checked
                    ? "Modo práctica activado: las alertas no notificarán contactos."
                    : "Modo práctica desactivado."
            );
        });

        $("cfgProximity")?.addEventListener("change", (e) => {
            state.settings.proximityAlerts = e.target.checked;
            saveState();
        });

        $("btnTestProximity")?.addEventListener("click", () => {
            if (!state.settings.proximityAlerts) {
                showToast("Los avisos de proximidad están desactivados.");
                return;
            }
            showToast("Aviso discreto: te acercas a Estación Naranjal (reportes colaborativos disponibles).");
        });

        $("cfgS2Sound")?.addEventListener("change", (e) => {
            state.settings.s2SoundAlert = e.target.checked;
            saveState();
        });

        $("btnReopenOnboarding")?.addEventListener("click", () => openOnboarding(true));
    }

    /* ----------------------------------------------------------------------
       8. PANTALLA PERFIL (DATOS, CONTACTOS/VINCULACIONES, HISTORIAL, PDF, PRIVACIDAD)
    ---------------------------------------------------------------------- */
    function openSummaryModal(item) {
        openGenericModal(
            "Generar resumen del caso (HU-040)",
            `
            <p style="font-size:13px;color:#5B5470;">
                Elige qué elementos incluir en tu resumen personal imprimible o descargable.
            </p>
            <div class="wk-form">
                <label class="wk-check-row"><input type="checkbox" id="sumDate" checked> <span>Fecha y hora original (${esc(item.date)})</span></label>
                <label class="wk-check-row"><input type="checkbox" id="sumLoc" checked> <span>Ubicación registrada (${esc(item.location)})</span></label>
                <label class="wk-check-row"><input type="checkbox" id="sumNotes" checked> <span>Descripción y notas</span></label>
                <div class="wk-field">
                    <label for="sumAddNotes">Completar o añadir detalles (HU-038)</label>
                    <textarea id="sumAddNotes" placeholder="Ej. Unidad, color de bus o detalles útiles…">${esc(item.notes || "")}</textarea>
                </div>
                <div class="wk-info-note">
                    Aviso: este resumen es un recurso personal de apoyo generado por WarmiKallpa; no constituye una denuncia formal ni verificación oficial.
                </div>
                <button type="button" class="wk-btn wk-btn-primary wk-btn-block" id="btnDownloadSummary">
                    Descargar / Imprimir resumen
                </button>
            </div>
            `
        );

        $("btnDownloadSummary")?.addEventListener("click", () => {
            const notesVal = $("sumAddNotes").value.trim();
            item.notes = notesVal;
            saveState();

            const lines = [
                "RESUMEN PERSONAL DE REGISTRO — WARMIKALLPA (AYNITECH)",
                "======================================================",
                `Código de referencia: ${item.id}`,
                `Tipo: ${item.type.toUpperCase()} · Estado: ${item.status}`,
                $("sumDate").checked ? `Fecha y hora original (sistema): ${item.date}` : "",
                $("sumLoc").checked ? `Ubicación disponible: ${item.location}` : "",
                $("sumNotes").checked ? `Descripción registrada por usuaria: ${notesVal || "Sin notas adicionales"}` : "",
                "",
                "AVISO IMPORTANTE:",
                "Este documento es un recurso personal generado por WarmiKallpa para organizar información.",
                "No constituye una denuncia automática, constancia oficial ni acreditación de hechos."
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
        let html = `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>Mis datos personales (HU-005)</h4>
                    <span class="wk-badge ${isS1 ? "wk-badge-purple" : "wk-badge-teal"}">
                        ${isS1 ? "Usuaria S1" : "Contacto S2"}
                    </span>
                </div>
                <form id="wkProfileForm" class="wk-form">
                    <div class="wk-field">
                        <label for="profName">Nombre</label>
                        <input id="profName" type="text" value="${esc(state.session.name)}" required>
                    </div>
                    <div class="wk-field">
                        <label for="profPhone">Celular (9 dígitos)</label>
                        <input id="profPhone" type="tel" maxlength="9" value="${esc(state.session.phone)}" required>
                    </div>
                    <button type="submit" class="wk-btn wk-btn-primary wk-btn-sm">Guardar cambios</button>
                </form>
            </div>
        `;

        /* Contactos de confianza para S1 (HU-016, HU-017, HU-020) */
        if (isS1) {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Contactos de confianza (${state.contacts.length}/5)</h4>
                        <span class="wk-badge wk-badge-teal">Permisos</span>
                    </div>
                    ${state.contacts
                        .map(
                            (c) => `
                        <div style="padding:10px;border:1px solid #E3D8EE;border-radius:12px;display:flex;flex-direction:column;gap:8px;">
                            <div class="wk-card-head">
                                <div>
                                    <strong style="font-size:14px;color:#2F1A52;">${esc(c.name)}</strong>
                                    <small style="display:block;color:#5B5470;">${esc(c.relation)} · ${esc(c.phone)} · ${esc(c.status)}</small>
                                </div>
                                <button type="button" class="wk-chip-btn" data-del-contact="${esc(c.id)}" aria-label="Eliminar a ${esc(c.name)}">Quitar</button>
                            </div>
                            <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;">
                                <label class="wk-check-row" style="min-height:32px;">
                                    <input type="checkbox" data-perm-alert="${esc(c.id)}" ${c.canAlert ? "checked" : ""}>
                                    <span>Alertas</span>
                                </label>
                                <label class="wk-check-row" style="min-height:32px;">
                                    <input type="checkbox" data-perm-trip="${esc(c.id)}" ${c.canTrip ? "checked" : ""}>
                                    <span>Viaje compartido</span>
                                </label>
                            </div>
                        </div>
                    `
                        )
                        .join("")}

                    <form id="wkAddContactForm" class="wk-form" style="margin-top:6px;">
                        <span class="wk-mini-label">Invitar nuevo contacto adulto</span>
                        <div class="wk-field">
                            <label for="newCName">Nombre</label>
                            <input id="newCName" placeholder="Ej. Sergio Ramos" required>
                        </div>
                        <div class="wk-field">
                            <label for="newCRel">Parentesco / relación</label>
                            <input id="newCRel" placeholder="Ej. Hermano, Amiga" required>
                        </div>
                        <div class="wk-field">
                            <label for="newCPhone">Celular (9 dígitos)</label>
                            <input id="newCPhone" type="tel" maxlength="9" placeholder="912345678" required>
                        </div>
                        <button type="submit" class="wk-btn wk-btn-teal wk-btn-sm">Guardar y enviar invitación</button>
                    </form>
                </div>
            `;

            /* Historial privado filtrable (HU-038, HU-039, HU-040) */
            const filteredHist = state.history.filter(
                (h) => historyFilter === "todos" || h.type === historyFilter
            );

            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Historial privado (HU-039)</h4>
                        <select id="wkHistFilter" aria-label="Filtrar historial" style="min-height:34px;border-radius:8px;border:1px solid #E3D8EE;padding:2px 8px;font-size:12px;">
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
                                <div style="padding:10px;border:1px solid #EDE5F5;border-radius:12px;display:flex;flex-direction:column;gap:4px;">
                                    <div class="wk-card-head">
                                        <strong style="font-size:13px;color:#2F1A52;">${esc(h.title)}</strong>
                                        <span class="wk-badge wk-badge-gray">${esc(h.id)}</span>
                                    </div>
                                    <small style="color:#5B5470;">${esc(h.date)} · ${esc(h.status)}</small>
                                    <button type="button" class="wk-link-btn" style="text-align:left;" data-open-summary="${esc(h.id)}">
                                        Ver / Descargar resumen del caso →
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
            /* Gestión de vinculaciones para Contacto de Confianza S2 (HU-041) */
            const myEntry = state.contacts.find(
                (c) =>
                    c.email?.toLowerCase() === state.session.email.toLowerCase() ||
                    c.phone === state.session.phone
            );

            html += `
                <div class="wk-card">
                    <h4>Usuarias vinculadas (HU-041)</h4>
                    ${
                        myEntry
                            ? `
                        <div style="padding:12px;border:1px solid #E3D8EE;border-radius:12px;">
                            <strong style="color:#2F1A52;">Marilyn Verona</strong>
                            <p style="margin:4px 0 8px;">
                                Estado: <strong>Vinculación activa</strong><br>
                                Permisos otorgados: ${myEntry.canAlert ? "Alertas" : ""}${myEntry.canAlert && myEntry.canTrip ? " y " : ""}${myEntry.canTrip ? "Viajes compartidos" : ""}${!myEntry.canAlert && !myEntry.canTrip ? "Sin permisos activos" : ""}
                            </p>
                            <button type="button" class="wk-btn wk-btn-danger wk-btn-sm" id="btnUnlinkS2">
                                Finalizar vinculación
                            </button>
                        </div>
                    `
                            : `<p>No mantienes vinculaciones activas actualmente.</p>`
                    }
                </div>
            `;
        }

        /* Privacidad y cierre de sesión (HU-047) */
        html += `
            <div class="wk-card">
                <h4>Privacidad y cuenta (HU-047)</h4>
                <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="btnExportMyData">
                    Descargar copia de mis datos (JSON)
                </button>
                <button type="button" class="wk-btn wk-btn-danger wk-btn-sm" id="btnLogoutApp">
                    Cerrar sesión
                </button>
            </div>
        `;

        container.innerHTML = html;

        /* Eventos de Perfil */
        $("wkProfileForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = $("profName").value.trim();
            const phone = $("profPhone").value.trim();
            if (!name || !/^9\d{8}$/.test(phone)) {
                showToast("Ingresa un nombre y celular peruano válido (9 dígitos).");
                return;
            }
            state.session.name = name;
            state.session.phone = phone;
            const u = state.users.find((x) => x.email === state.session.email);
            if (u) {
                u.name = name;
                u.phone = phone;
            }
            saveState();
            showToast("Datos del perfil actualizados.");
        });

        container.querySelectorAll("[data-perm-alert]").forEach((cb) => {
            cb.addEventListener("change", () => {
                const c = state.contacts.find((x) => x.id === cb.dataset.permAlert);
                if (c) {
                    c.canAlert = cb.checked;
                    saveState();
                    showToast(`Permiso de alertas actualizado para ${c.name}.`);
                }
            });
        });

        container.querySelectorAll("[data-perm-trip]").forEach((cb) => {
            cb.addEventListener("change", () => {
                const c = state.contacts.find((x) => x.id === cb.dataset.permTrip);
                if (c) {
                    c.canTrip = cb.checked;
                    saveState();
                    showToast(`Permiso de viaje actualizado para ${c.name}.`);
                }
            });
        });

        container.querySelectorAll("[data-del-contact]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const c = state.contacts.find((x) => x.id === btn.dataset.delContact);
                if (!c) return;
                openGenericModal(
                    "Eliminar contacto de confianza",
                    `
                    <p style="font-size:13.5px;color:#5B5470;">
                        ¿Seguro que deseas retirar a <strong>${esc(c.name)}</strong>? Se revocarán sus permisos de alertas y viajes activos de inmediato (HU-017).
                    </p>
                    <div class="wk-modal-row" style="margin-top:10px;">
                        <button type="button" class="wk-btn wk-btn-outline" id="cancelDelC">Cancelar</button>
                        <button type="button" class="wk-btn wk-btn-danger" id="confirmDelC">Sí, eliminar</button>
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
                showToast("Alcanzaste el límite de 5 contactos de confianza.");
                return;
            }
            const name = $("newCName").value.trim();
            const relation = $("newCRel").value.trim();
            const phone = $("newCPhone").value.trim();
            if (!name || !relation || !/^9\d{8}$/.test(phone)) {
                showToast("Completa nombre, relación y celular válido de 9 dígitos.");
                return;
            }
            state.contacts.push({
                id: `c-${Date.now()}`,
                email: "",
                name,
                relation,
                phone,
                status: "Invitado (código WK-INV-2026)",
                canAlert: true,
                canTrip: true
            });
            saveState();
            renderPerfil();
            showToast(`Invitación enviada a ${name}.`);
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

        $("btnUnlinkS2")?.addEventListener("click", () => {
            openGenericModal(
                "Finalizar vinculación (HU-041)",
                `
                <p style="font-size:13.5px;color:#5B5470;">
                    Si finalizas tu vinculación con Marilyn Verona dejarás de recibir sus alertas y ubicaciones compartidas. Se le notificará esta acción.
                </p>
                <div class="wk-modal-row" style="margin-top:10px;">
                    <button type="button" class="wk-btn wk-btn-outline" id="cancelUnlink">Cancelar</button>
                    <button type="button" class="wk-btn wk-btn-danger" id="confirmUnlink">Desvincular</button>
                </div>
                `
            );
            $("cancelUnlink")?.addEventListener("click", closeGenericModal);
            $("confirmUnlink")?.addEventListener("click", () => {
                state.contacts = state.contacts.filter(
                    (c) =>
                        c.email?.toLowerCase() !== state.session.email.toLowerCase() &&
                        c.phone !== state.session.phone
                );
                saveState();
                closeGenericModal();
                renderPerfil();
                showToast("Vinculación finalizada y notificada a la usuaria.");
            });
        });

        $("btnExportMyData")?.addEventListener("click", () => {
            const payload = {
                perfil: state.session,
                permisos: state.permissions,
                contactos: state.contacts,
                historial: state.history,
                exportadoEl: nowDateTime()
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], {
                type: "application/json"
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "mis-datos-warmikallpa.json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            showToast("Copia de datos personales descargada.");
        });

        $("btnLogoutApp")?.addEventListener("click", () => {
            state.session = { loggedIn: false, role: null, email: "", name: "", phone: "" };
            saveState();
            renderAppShell();
            showToast("Sesión cerrada correctamente.");
        });
    }

    /* Botón externo de reinicio completo para pruebas de usabilidad */
    $("btnQuickReset")?.addEventListener("click", () => {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        state = createDefaultState();
        currentTab = "inicio";
        currentExplorarSubtab = "mapa";
        saveState();
        renderAppShell();
        showToast("Datos de prueba restablecidos a su estado inicial.");
    });

    /* Arranque inicial */
    renderAppShell();
});
