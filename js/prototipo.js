/* WARMIKALLPA — APLICACIÓN MÓVIL INTERACTIVA (PASAJERA Y CONTACTO DE CONFIANZA)
   Sin jerga técnica · Mapa de calor + Rastreador · Chatbot integrado · Flujo
   reforzado para localizar alertas, gestionar vinculaciones y ofrecer apoyo.*/

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "wk_mobile_app_state_v3";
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

    /* 1. ESTADO INICIAL Y PERSISTENCIA LOCAL */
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
                gps: "unset",
                notifications: "unset",
                contacts: "unset"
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
                    shortName: "Naranjal",
                    zone: "Estación Naranjal (Metropolitano)",
                    transport: "metropolitano",
                    slot: "manana",
                    level: "alto",
                    levelLabel: "Calor alto",
                    symbol: "▲",
                    colorHalo: "#FB7185",
                    colorMedio: "#F43F5E",
                    color: "#BE123C",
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
                    shortName: "Est. Central",
                    zone: "Estación Central · Centro de Lima",
                    transport: "metropolitano",
                    slot: "noche",
                    level: "medio",
                    levelLabel: "Moderado",
                    symbol: "●",
                    colorHalo: "#FDBA74",
                    colorMedio: "#FB923C",
                    color: "#C2410C",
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
                    shortName: "Bayóvar",
                    zone: "Estación Bayóvar (Metro Línea 1)",
                    transport: "metro",
                    slot: "manana",
                    level: "alto",
                    levelLabel: "Calor alto",
                    symbol: "▲",
                    colorHalo: "#FB7185",
                    colorMedio: "#F43F5E",
                    color: "#BE123C",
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
                    shortName: "Miraflores",
                    zone: "Estación Ricardo Palma · Miraflores",
                    transport: "metropolitano",
                    slot: "tarde",
                    level: "bajo",
                    levelLabel: "Bajo",
                    symbol: "✓",
                    colorHalo: "#86EFAC",
                    colorMedio: "#4ADE80",
                    color: "#15803D",
                    lat: -12.1190,
                    lng: -77.0291,
                    incidentType: "Miradas persistentes",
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
                    shortName: "Ceres · Ate",
                    zone: "Paradero Ceres · Ate",
                    transport: "corredores",
                    slot: "noche",
                    level: "sindatos",
                    levelLabel: "Sin datos",
                    symbol: "○",
                    colorHalo: "#CBD5E1",
                    colorMedio: "#94A3B8",
                    color: "#64748B",
                    lat: -12.0260,
                    lng: -76.9170,
                    incidentType: "Sin reportes suficientes",
                    description: "Zona con pocos datos; esto no garantiza seguridad.",
                    anonymous: true,
                    authorEmail: "sistema",
                    date: "Actualizado Nov 2026",
                    confirmations: 0,
                    confirmedBy: [],
                    flagged: false,
                    helpPoint: "Comisaría de Vitarte (600 m)"
                }
            ],
            botMessages: [
                {
                    sender: "bot",
                    text: "Hola, soy el asistente de WarmiKallpa. Puedo ayudarte a usar la app, encontrar el mapa de calor, compartir un viaje o saber cómo actuar ante una emergencia. ¿Qué necesitas?",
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
    let historyFilter = "todos";
    let appMapFilterTransport = "todos";
    let appMapFilterSlot = "todos";
    let selectedRadarId = null;

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {}
        updateExternalSyncPanel();
        updateStatusChrome();
    }

    /*  2. TOAST, RELOJ, MODALES DE PERMISOS Y BIENVENIDA*/
    let toastTimer = null;
    function showToast(message, isAlert = false) {
        const toast = $("wkToast");
        if (!toast) return;
        const text =
            state.settings.discreetMode && isAlert
                ? "Actividad actualizada."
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
            title.textContent = `Alerta en curso · ${state.activeAlert.id}`;
            text.textContent =
                `${state.activeAlert.statusLabel}. Cambia de perfil para ver cómo la recibe la otra persona.`;
        } else if (state.activeTrip) {
            dot.classList.remove("is-alert");
            title.textContent = "Viaje compartido activo";
            text.textContent = `${state.activeTrip.origin} → ${state.activeTrip.destination} (Llegada est.: ${state.activeTrip.eta}).`;
        } else if (state.session.loggedIn) {
            dot.classList.remove("is-alert");
            title.textContent = `Sesión activa: ${state.session.name}`;
            text.textContent =
                state.session.role === "s1"
                    ? "Perfil Pasajera. Puedes pedir ayuda silenciosa, explorar el mapa de calor o compartir tu viaje."
                    : "Perfil Contacto de confianza. Aquí recibirás alertas y podrás ver la ubicación autorizada.";
        } else {
            dot.classList.remove("is-alert");
            title.textContent = "Listo para empezar";
            text.textContent = "Elige «Soy pasajera» o «Soy contacto de confianza» para probar la app.";
        }
    }

    /* Modal realista de permisos */
    const permissionMeta = {
        gps: {
            icon: "📍",
            title: "¿Permitir acceso a tu ubicación?",
            desc: "Se usa solo cuando pides ayuda, ubicas estaciones cercanas o compartes un viaje.",
            impact: "Si eliges «Ahora no», podrás seguir usando la app eligiendo zonas manualmente."
        },
        notifications: {
            icon: "🔔",
            title: "¿Permitir notificaciones discretas?",
            desc: "Te avisarán de forma silenciosa cuando tus contactos respondan o te acerques a zonas con reportes.",
            impact: "Si eliges «Ahora no», verás los avisos solo cuando abras la aplicación."
        },
        contacts: {
            icon: "👥",
            title: "¿Permitir acceso a tus contactos?",
            desc: "Facilita añadir familiares o amistades de confianza sin escribir sus números uno por uno.",
            impact: "Si eliges «Ahora no», podrás ingresar el nombre y celular manualmente."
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
                denied: "Ahora no (puedes activarlo luego en Configuración)"
            };
            showToast(`Permiso actualizado: ${labelMap[value]}`);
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

    /* Bienvenida rápida de 3 pasos */
    const onboardingStepsS1 = [
        {
            icon: "🛡️",
            title: "Pide ayuda en 1 toque",
            desc: "Pulsa el botón «Pedir ayuda» en Inicio para avisar en silencio a tus personas de confianza."
        },
        {
            icon: "🔥",
            title: "Rastrea el mapa de calor",
            desc: "En «Explorar» verás las zonas con mayor concentración de reportes en Lima antes de viajar."
        },
        {
            icon: "🔒",
            title: "Tú decides qué compartir",
            desc: "Tu ubicación solo se comparte mientras una alerta o viaje esté activo. Nunca de forma permanente."
        }
    ];

    const onboardingStepsS2 = [
        {
            icon: "🔔",
            title: "Recibe alertas claras",
            desc: "En «Inicio» aparecerá al instante si tu persona vinculada pide ayuda o comparte su viaje."
        },
        {
            icon: "📍",
            title: "Localiza su ubicación autorizada",
            desc: "Con un toque podrás abrir su posición en el mapa mientras la alerta o viaje siga activo."
        },
        {
            icon: "🤝",
            title: "Apoya con calma y respeto",
            desc: "Consulta la guía «Cómo ayudar» y gestiona o finaliza tu vinculación cuando quieras."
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

    /* Modal genérico */
    function openGenericModal(title, htmlContent) {
        $("wkGenTitle").textContent = title;
        $("wkGenBody").innerHTML = htmlContent;
        $("wkGenericModal").hidden = false;
    }

    function closeGenericModal() {
        $("wkGenericModal").hidden = true;
    }

    $("wkGenClose")?.addEventListener("click", closeGenericModal);

    /* 3. CHATBOT ASISTENTE DE APOYO INTEGRADO (MODAL FLOTANTE Y EXPLORAR) */
    function getBotReply(query) {
        const q = query.toLowerCase();
        if (/peligro|ahora|urgente|acoso|toc|sigu|miedo|ayuda ya/.test(q)) {
            return "Si estás en riesgo ahora, prioriza ponerte a salvo: acércate al personal de la estación, al conductor o a un lugar concurrido. Puedes activar el botón «Pedir ayuda» en Inicio o llamar directamente al 105 (Policía).";
        }
        if (/entrar|usar|funciona|empez|perd|edad|dificil|como/.test(q)) {
            return "Es muy sencillo: en la barra inferior tienes 4 botones claros. Usa «Inicio» para pedir ayuda o ver alertas, «Explorar» para el mapa de calor, «Configuración» para permisos y «Perfil» para tus contactos.";
        }
        if (/mapa|calor|zona|riesgo|estaci|rastrear/.test(q)) {
            return "En la pestaña «Explorar» puedes ver el mapa de calor de Lima. Los tonos rojos indican mayor concentración de reportes y puedes tocar los botones de cada estación para enfocarla automáticamente.";
        }
        if (/vincul|contacto|desvincul|familia|pareja|compart/.test(q)) {
            return "Tu ubicación solo se comparte cuando tú inicias un viaje o activas una alerta, nunca de forma permanente. Si eres contacto de confianza, puedes ver o finalizar tu vinculación en «Perfil» o desde el botón de Inicio.";
        }
        if (/denunci|policia|105|100|atu|mimp|canal|recurso/.test(q)) {
            return "Canales oficiales en Perú: Policía Nacional (105, emergencias 24 h), Línea 100 del MIMP (orientación gratuita 24 h) y personal orientador de la ATU en estaciones del Metropolitano y corredores.";
        }
        if (/discreto|ocult|silenc|pin|codigo|cancel/.test(q)) {
            return "Puedes activar el «Modo discreto» desde el ícono del ojo arriba o en Configuración para usar tonos neutros. Para cancelar una alerta activa de prueba, ingresa el código 1234.";
        }
        return "Puedo orientarte sobre cómo usar la app, el botón de ayuda silenciosa, el mapa de calor, cómo responder como contacto de confianza o los canales oficiales (105 y Línea 100). ¿Qué tema deseas consultar?";
    }

    function pushBotConversation(userText) {
        const clean = userText.trim();
        if (!clean) return;
        state.botMessages.push({ sender: "user", text: clean, time: nowTime() });
        state.botMessages.push({ sender: "bot", text: getBotReply(clean), time: nowTime() });
        if (state.botMessages.length > 24) {
            state.botMessages = state.botMessages.slice(-24);
        }
        saveState();
    }

    function renderChatbotHtml(prefix) {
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
            <div class="wk-info-note">
                Respuestas guiadas de apoyo inmediato. En emergencias reales acude al personal autorizado o llama al 105.
            </div>
            <div class="wk-msg-feed" id="${prefix}Feed">${msgsHtml}</div>
            <div class="wk-quick-chips" aria-label="Consultas rápidas">
                <button type="button" class="wk-chip-btn" data-${prefix}-q="Estoy en peligro ahora">Necesito ayuda ahora</button>
                <button type="button" class="wk-chip-btn" data-${prefix}-q="¿Cómo uso la aplicación?">¿Cómo usar la app?</button>
                <button type="button" class="wk-chip-btn" data-${prefix}-q="¿Qué información se comparte con mis contactos?">Privacidad y contactos</button>
                <button type="button" class="wk-chip-btn" data-${prefix}-q="¿Cómo funciona el mapa de calor?">Mapa de calor</button>
            </div>
            <form class="wk-inline-form" id="${prefix}Form">
                <label class="sr-only" for="${prefix}Input">Escribe tu pregunta</label>
                <input id="${prefix}Input" type="text" maxlength="220" placeholder="Escribe tu consulta…" required>
                <button type="submit" class="wk-btn wk-btn-primary wk-btn-sm">Enviar</button>
            </form>
        `;
    }

    function bindChatbotEvents(container, prefix, onRefresh) {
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

    function openChatbotModal() {
        openGenericModal("Asistente de apoyo", renderChatbotHtml("modalBot"));
        bindChatbotEvents($("wkGenBody"), "modalBot", openChatbotModal);
    }

    $("wkChatFab")?.addEventListener("click", openChatbotModal);

    /* 4. ACCESO SIMPLE Y FORMULARIOS DESPLEGABLES */
    const toggleManualBtn = $("btnToggleManualAuth");
    const manualBox = $("wkManualAuthBox");

    toggleManualBtn?.addEventListener("click", () => {
        if (!manualBox) return;
        const opening = manualBox.hidden;
        manualBox.hidden = !opening;
        toggleManualBtn.setAttribute("aria-expanded", String(opening));
        toggleManualBtn.textContent = opening
            ? "Ocultar opciones con correo y código ▴"
            : "Ingresar con correo, crear cuenta o usar código de invitación ▾";
    });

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
                ? `Hola, ${user.name}. Entraste como Pasajera.`
                : `Hola, ${user.name}. Entraste como Contacto de confianza.`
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
            showToast(
                nextRole === "s1"
                    ? `Cambiaste a Pasajera (${target.name})`
                    : `Cambiaste a Contacto de confianza (${target.name})`
            );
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

    loginForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("loginError");
        const now = Date.now();

        if (state.loginAttempts.lockedUntil > now) {
            const secs = Math.ceil((state.loginAttempts.lockedUntil - now) / 1000);
            err.textContent = `Acceso bloqueado temporalmente. Espera ${secs}s o recupera tu contraseña.`;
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
                err.textContent = "Varios intentos fallidos. Acceso bloqueado por 30 segundos.";
            } else {
                err.textContent = "Correo o contraseña incorrectos.";
            }
            err.hidden = false;
            saveState();
            return;
        }

        err.hidden = true;
        loginForm.reset();
        signInUser(found, true);
    });

    $("btnForgotPass")?.addEventListener("click", () => {
        openGenericModal(
            "Recuperar contraseña",
            `
            <p style="font-size:13.5px;color:#5A526E;margin-bottom:8px;">
                Ingresa tu correo registrado para recibir un enlace temporal de restablecimiento.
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
            msg.textContent = `Si ${email} tiene cuenta, enviamos un enlace temporal vigente por 15 minutos.`;
            msg.hidden = false;
        });
    });

    registerForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("regError");
        const name = $("regName").value.trim();
        const email = $("regEmail").value.trim().toLowerCase();
        const phone = $("regPhone").value.trim();
        const pass = $("regPass").value;
        const isAdult = $("regAdult").checked;

        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            err.textContent = "Ingresa tu nombre completo y un correo válido.";
            err.hidden = false;
            return;
        }
        if (!/^9\d{8}$/.test(phone)) {
            err.textContent = "Ingresa un número de celular peruano válido (9 dígitos).";
            err.hidden = false;
            return;
        }
        if (pass.length < 8) {
            err.textContent = "La contraseña debe tener al menos 8 caracteres.";
            err.hidden = false;
            return;
        }
        if (!isAdult) {
            err.textContent = "WarmiKallpa está disponible solo para mayores de 18 años.";
            err.hidden = false;
            return;
        }
        if (state.users.some((u) => u.email.toLowerCase() === email)) {
            err.textContent = "Ese correo ya tiene una cuenta registrada.";
            err.hidden = false;
            return;
        }

        const newUser = { email, pass, role: "s1", name, phone };
        state.users.push(newUser);
        state.onboardingDone.s1 = false;
        err.hidden = true;
        registerForm.reset();
        showToast("Cuenta creada con éxito.");
        signInUser(newUser, true);
    });

    inviteForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const err = $("invError");
        const code = $("invCode").value.trim().toUpperCase();
        const name = $("invName").value.trim();
        const phone = $("invPhone").value.trim();
        const adult = $("invAdult").checked;

        if (code !== "WK-INV-2026") {
            err.textContent = "Código inválido o expirado. Usa WK-INV-2026 para la prueba.";
            err.hidden = false;
            return;
        }
        if (!name || !/^9\d{8}$/.test(phone)) {
            err.textContent = "Ingresa tu nombre y celular válido de 9 dígitos.";
            err.hidden = false;
            return;
        }
        if (!adult) {
            err.textContent = "Confirma que eres mayor de 18 años para continuar.";
            err.hidden = false;
            return;
        }

        const email = `${name.toLowerCase().replace(/\s+/g, ".")}@confianza.pe`;
        const newContactUser = { email, pass: "Confianza2026!", role: "s2", name, phone };

        if (!state.users.some((u) => u.email === email)) state.users.push(newContactUser);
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
        showToast("Invitación aceptada. Ya estás vinculado con Marilyn.");
        signInUser(newContactUser, true);
    });

    /* 5. NAVEGACIÓN PRINCIPAL (BOTTOM NAVIGATION BAR)*/
    const navItems = document.querySelectorAll(".wk-nav-item[data-tab]");

    function switchTab(tabName) {
        currentTab = tabName;
        ["inicio", "explorar", "configuracion", "perfil"].forEach((v) => {
            const el = document.querySelector(`[data-app-view="${v}"]`);
            if (el) el.hidden = v !== tabName;
        });

        navItems.forEach((btn) => {
            const active = btn.dataset.tab === tabName;
            btn.classList.toggle("is-active", active);
            if (active) btn.setAttribute("aria-current", "page");
            else btn.removeAttribute("aria-current");
        });

        const firstName = state.session.name.split(" ")[0] || "Hola";
        const titleMap = {
            inicio: state.settings.discreetMode
                ? "Notas rápidas"
                : state.session.role === "s1"
                ? `Hola, ${firstName}`
                : `Acompañamiento · ${firstName}`,
            explorar: state.session.role === "s1" ? "Mapa de calor y apoyo" : "Ubicación y guía",
            configuracion: "Configuración",
            perfil: "Mi Perfil"
        };

        $("wkHeaderKicker").textContent = state.settings.discreetMode
            ? "MODO DISCRETO"
            : state.session.role === "s1"
            ? "PASAJERA"
            : "CONTACTO DE CONFIANZA";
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
        if ($("wkChatFab")) $("wkChatFab").hidden = !logged;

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

    /*6. PANTALLA INICIO (SIMPLIFICADA Y CLARA PARA AMBOS PERFILES) */
    function activateSilentAlert(forceOnlineDemo = false) {
        if (state.settings.practiceMode && !forceOnlineDemo) {
            showToast("Modo práctica: alerta simulada sin avisar a tus contactos.");
            return;
        }

        const authorizedContacts = state.contacts.filter((c) => c.status === "Aceptado" && c.canAlert);
        const gpsAllowed =
            forceOnlineDemo ||
            state.permissions.gps === "always" ||
            state.permissions.gps === "when_in_use";

        const code = `WK-2026-${String(state.alertCounter).padStart(3, "0")}`;
        state.alertCounter += 1;

        const isOffline = !forceOnlineDemo && Boolean(state.settings.offlineSim);
        const timestamp = nowDateTime();
        const shortTime = nowTime();

        const alertObj = {
            id: code,
            startedAt: timestamp,
            shortTime,
            status: isOffline ? "en_cola" : "enviada",
            statusLabel: isOffline
                ? "Sin señal · se enviará automáticamente al reconectarte"
                : `Enviada a ${authorizedContacts.length} contacto(s) de confianza`,
            locationName: gpsAllowed
                ? state.lastLocation.name
                : "Ubicación no autorizada",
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
                        ? `Alerta ${code} guardada sin conexión. Se enviará al recuperar señal.`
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
            notes: "",
            evidence: []
        });

        saveState();
        renderInicio();
        showToast(
            isOffline
                ? "Sin conexión. Tu alerta saldrá en cuanto recuperes señal."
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
        const code = $("wkPinInput").value.trim();
        if (code !== state.settings.cancelPin) {
            $("wkPinError").textContent = "Código incorrecto. La alerta continúa activa.";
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
            showToast("Alerta finalizada. Avisamos a tus contactos que estás bien.");

            openGenericModal(
                "Alerta finalizada",
                `
                <p style="font-size:13.5px;color:#5A526E;">
                    Dejamos de compartir tu ubicación y avisamos discretamente a tu red de confianza.
                </p>
                <div class="wk-info-note">
                    Cuando estés en un lugar seguro puedes revisar los pasos sugeridos después de un incidente.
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
            `${type === "emergency" ? "Emergencia" : "Orientación"} · ${label}`,
            `
            <p style="font-size:13.5px;color:#5A526E;">
                Se abrirá el marcador de tu celular con el número listo. Tú decides si realizas la llamada.
            </p>
            <div style="text-align:center;padding:12px;background:#F6F1FC;border-radius:14px;">
                <strong style="font-size:26px;color:#532E88;">${esc(number)}</strong>
                <div style="font-size:12px;color:#5A526E;">${esc(label)}</div>
            </div>
            <div class="wk-modal-row" style="margin-top:8px;">
                <button type="button" class="wk-btn wk-btn-outline" id="btnCopyNum">Copiar</button>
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
        if (state.session.role === "s1") renderInicioS1(container);
        else renderInicioS2(container);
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
                    Modo práctica activo: al probar el botón no se avisará a ningún contacto.
                </div>
            `;
        }

        if (!alert) {
            html += `
                <div class="wk-card wk-sos-stage">
                    <span class="wk-badge ${gpsOk ? "wk-badge-teal" : "wk-badge-amber"}">
                        ${gpsOk ? "● Ubicación lista" : "Ubicación desactivada"}
                    </span>
                    <button type="button" class="wk-sos-circle" id="btnAppSosTrigger">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        <strong>${state.settings.discreetMode ? "Guardar nota" : "Pedir ayuda"}</strong>
                        <small>1 toque · en silencio</small>
                    </button>
                    <p>
                        ${state.settings.discreetMode
                            ? "Modo discreto activo. Toca una vez para enviar aviso."
                            : `Avisará en silencio a ${alertContacts.length} persona(s) de confianza.`}
                    </p>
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
                            ${alert.status === "en_cola" ? "En cola" : alert.seenByContact ? "Leída" : "Enviada"}
                        </span>
                    </div>
                    <h4>${state.settings.discreetMode ? "Nota en curso" : "Alerta silenciosa activa"}</h4>
                    <p>
                        <strong>Estado:</strong> ${esc(alert.statusLabel)}<br>
                        <strong>Ubicación:</strong> ${esc(alert.locationName)} · ${esc(alert.shortTime)}
                    </p>
                    ${alert.status === "en_cola" ? `<button type="button" class="wk-btn wk-btn-teal wk-btn-sm" id="btnReconnectNow">Reconectar y enviar</button>` : ""}

                    <div class="wk-msg-feed" id="s1MsgFeed">${msgsHtml}</div>

                    <div class="wk-quick-chips">
                        <button type="button" class="wk-chip-btn" data-quick-msg="Bus lleno, estoy incómoda pero alerta.">Bus lleno</button>
                        <button type="button" class="wk-chip-btn" data-quick-msg="Bajo en la siguiente estación.">Bajo en sig. estación</button>
                        <button type="button" class="wk-chip-btn" data-quick-msg="Por favor llámame ahora.">Llámame ahora</button>
                    </div>

                    <form class="wk-inline-form" id="s1MsgForm">
                        <label class="sr-only" for="s1MsgInput">Mensaje discreto</label>
                        <input id="s1MsgInput" type="text" maxlength="180" placeholder="Escribe un mensaje rápido…" required>
                        <button type="submit" class="wk-btn wk-btn-primary wk-btn-sm">Enviar</button>
                    </form>

                    <button type="button" class="wk-btn wk-btn-outline wk-btn-block" id="btnCancelAlertPin">
                        Finalizar alerta (código 1234)
                    </button>
                </div>
            `;
        }

        /* Tarjeta compacta de viaje compartido (menos sobrecarga visual) */
        if (!trip) {
            const tripContacts = acceptedContacts.filter((c) => c.canTrip);
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Compartir mi viaje</h4>
                        <span class="wk-badge wk-badge-purple">Voluntario</span>
                    </div>
                    <p>Comparte tu trayecto solo mientras viajas y avisa con un toque al llegar.</p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-block" id="btnOpenTripSetup">
                        Iniciar viaje compartido
                    </button>
                    <form id="s1TripForm" class="wk-form" hidden>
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
                            <span class="wk-mini-label">¿Quién puede verlo?</span>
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
                                    : `<p>Activa este permiso a un contacto en Perfil.</p>`
                            }
                        </div>
                        <button type="submit" class="wk-btn wk-btn-teal wk-btn-block">Confirmar y compartir viaje</button>
                    </form>
                </div>
            `;
        } else {
            html += `
                <div class="wk-card wk-card-trip">
                    <div class="wk-card-head">
                        <h4>Viaje compartido activo</h4>
                        <span class="wk-badge wk-badge-teal">● En curso</span>
                    </div>
                    <p>
                        <strong>Ruta:</strong> ${esc(trip.origin)} → ${esc(trip.destination)}<br>
                        <strong>Llegada estimada:</strong> ${esc(trip.eta)} · <strong>Con:</strong> ${esc(trip.contactNames.join(", "))}
                    </p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-block" id="btnFinishTripSafe">
                        ✓ Llegué a salvo (dejar de compartir)
                    </button>
                </div>
            `;
        }

        html += `
            <div class="wk-card">
                <h4>Líneas oficiales de apoyo</h4>
                <div class="wk-emg-grid">
                    <button type="button" class="wk-emg-btn is-emergency" data-call-label="Policía Nacional" data-call-num="105" data-call-type="emergency">
                        <strong>105</strong>
                        <small>Policía</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Línea 100 · MIMP" data-call-num="100" data-call-type="orient">
                        <strong>100</strong>
                        <small>Orientación</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="ATU Lima" data-call-num="01 203 9000" data-call-type="orient">
                        <strong>ATU</strong>
                        <small>Transporte</small>
                    </button>
                </div>
            </div>
        `;

        container.innerHTML = html;

        $("btnAppSosTrigger")?.addEventListener("click", () => {
            if (state.permissions.gps === "unset") {
                requestPermissionModal("gps", () => activateSilentAlert(false));
            } else {
                activateSilentAlert(false);
            }
        });

        $("btnOpenTripSetup")?.addEventListener("click", (e) => {
            const form = $("s1TripForm");
            if (!form) return;
            form.hidden = false;
            e.currentTarget.hidden = true;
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

        $("s1TripForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const checked = [...container.querySelectorAll('input[name="tripContacts"]:checked')].map(
                (i) => i.value
            );
            if (!checked.length) {
                showToast("Elige al menos una persona de confianza.");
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
                showToast("Viaje compartido iniciado.");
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

    /* Inicio reforzado para Contacto de confianza (resuelve hallazgos de encuesta) */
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
                    <p>Finalizaste tu vinculación. Ya no recibes alertas ni ubicaciones compartidas.</p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-block" id="btnRelinkDemo">
                        Volver a vincularme con Marilyn (demo)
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
                        <span class="wk-badge wk-badge-pink">⚠ ALERTA RECIBIDA</span>
                        <span class="wk-badge wk-badge-purple">${esc(alert.id)}</span>
                    </div>
                    <h4>Marilyn Verona pidió apoyo</h4>
                    <p>
                        <strong>Hora:</strong> ${esc(alert.startedAt)}<br>
                        <strong>Ubicación autorizada:</strong> ${
                            alert.gpsAuthorized
                                ? esc(alert.locationName)
                                : "Ubicación no compartida en esta alerta."
                        }
                    </p>
                    <button type="button" class="wk-btn wk-btn-fucsia wk-btn-block" id="s2SeeMapBtn">
                        📍 Localizar alerta en el mapa ahora
                    </button>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="s2SeeGuideBtn">
                        Ver recomendaciones: ¿Cómo ayudar?
                    </button>

                    <div class="wk-msg-feed" id="s2MsgFeed">${msgsHtml}</div>

                    <div class="wk-quick-chips">
                        <button type="button" class="wk-chip-btn" data-s2-msg="Recibí tu alerta, estoy atento. Acércate al personal de estación.">Estoy atento</button>
                        <button type="button" class="wk-chip-btn" data-s2-msg="Te llamo ahora, mantén la calma.">Te llamo ahora</button>
                        <button type="button" class="wk-chip-btn" data-s2-msg="Voy en camino hacia tu paradero.">Voy en camino</button>
                    </div>

                    <form class="wk-inline-form" id="s2MsgForm">
                        <label class="sr-only" for="s2MsgInput">Responder a Marilyn</label>
                        <input id="s2MsgInput" type="text" maxlength="180" placeholder="Escribe un mensaje de apoyo…" required>
                        <button type="submit" class="wk-btn wk-btn-teal wk-btn-sm">Responder</button>
                    </form>
                </div>
            `;
        } else {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Vinculado con Marilyn Verona</h4>
                        <span class="wk-badge wk-badge-teal">● Sin alertas</span>
                    </div>
                    <p>
                        En este momento no hay alertas activas. Si deseas probar cómo verías una alerta y su ubicación en vivo, pulsa el botón de prueba:
                    </p>
                    <button type="button" class="wk-btn wk-btn-fucsia wk-btn-block" id="btnSimReceiveAlert">
                        🔔 Simular alerta recibida de prueba
                    </button>
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-block" id="s2GoGuideIdle">
                        📖 Ver recomendaciones para ofrecer apoyo
                    </button>
                </div>
            `;
        }

        if (canSeeTrip) {
            html += `
                <div class="wk-card wk-card-trip">
                    <div class="wk-card-head">
                        <h4>Ubicación de viaje compartido</h4>
                        <span class="wk-badge wk-badge-teal">● En trayecto</span>
                    </div>
                    <p>
                        <strong>Marilyn Verona:</strong> ${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)} (Llegada est. ${esc(state.activeTrip.eta)})
                    </p>
                    <button type="button" class="wk-btn wk-btn-teal wk-btn-block" id="s2SeeTripMap">
                        📍 Localizar viaje en el mapa
                    </button>
                </div>
            `;
        }

        if (linked) {
            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>¿Qué información recibes?</h4>
                        <span class="wk-badge wk-badge-purple">Privacidad</span>
                    </div>
                    <p>
                        • <strong>Alertas silenciosas:</strong> hora y ubicación solo mientras la alerta siga activa.<br>
                        • <strong>Viajes compartidos:</strong> ruta temporal hasta que confirme su llegada.<br>
                        • <strong>Sin rastreo 24/7:</strong> fuera de esos momentos su ubicación es privada.
                    </p>
                    <button type="button" class="wk-btn wk-btn-danger wk-btn-sm" id="s2QuickUnlink">
                        Finalizar vinculación o dejar de recibir avisos
                    </button>
                </div>
            `;
        }

        html += `
            <div class="wk-card">
                <h4>Líneas oficiales</h4>
                <div class="wk-emg-grid">
                    <button type="button" class="wk-emg-btn is-emergency" data-call-label="Policía Nacional" data-call-num="105" data-call-type="emergency">
                        <strong>105</strong>
                        <small>Policía</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="Línea 100 · MIMP" data-call-num="100" data-call-type="orient">
                        <strong>100</strong>
                        <small>Orientación</small>
                    </button>
                    <button type="button" class="wk-emg-btn is-orient" data-call-label="ATU Lima" data-call-num="01 203 9000" data-call-type="orient">
                        <strong>ATU</strong>
                        <small>Transporte</small>
                    </button>
                </div>
            </div>
        `;

        container.innerHTML = html;

        $("btnSimReceiveAlert")?.addEventListener("click", () => {
            activateSilentAlert(true);
            showToast("Alerta de demostración recibida. Ya puedes localizarla en el mapa.", true);
        });

        $("btnRelinkDemo")?.addEventListener("click", () => {
            state.contacts.unshift({
                id: "c-jurgen",
                email: state.session.email,
                name: state.session.name,
                relation: "Contacto de confianza",
                phone: state.session.phone,
                status: "Aceptado",
                canAlert: true,
                canTrip: true
            });
            saveState();
            renderInicio();
            showToast("Vinculación activada nuevamente.");
        });

        $("s2QuickUnlink")?.addEventListener("click", () => openUnlinkConfirmModal());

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

    function openUnlinkConfirmModal() {
        openGenericModal(
            "Finalizar vinculación",
            `
            <p style="font-size:13.5px;color:#5A526E;">
                Al finalizar tu vinculación con <strong>Marilyn Verona</strong>, dejarás de recibir sus alertas y su ubicación compartida. Se le notificará este cambio.
            </p>
            <div class="wk-modal-row" style="margin-top:10px;">
                <button type="button" class="wk-btn wk-btn-outline" id="cancelUnlink">Cancelar</button>
                <button type="button" class="wk-btn wk-btn-danger" id="confirmUnlink">Sí, desvincular</button>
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
            if (currentTab === "inicio") renderInicio();
            if (currentTab === "perfil") renderPerfil();
            showToast("Vinculación finalizada.");
        });
    }

    /*7. PANTALLA EXPLORAR (MAPA DE CALOR + RASTREADOR + REPORTAR + ASISTENTE)*/
    let appMap = null;
    let appMapLayer = null;

    function initAppMap() {
        const el = $("wkAppMap");
        if (!el || typeof L === "undefined") return;

        if (!appMap) {
            appMap = L.map("wkAppMap", { zoomControl: true }).setView([-12.045, -77.025], 11);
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
        setTimeout(() => appMap.invalidateSize(), 160);
    }

    function renderAppZoneRadar(filteredReports) {
        const radar = $("wkAppZoneRadar");
        if (!radar) return;
        if (state.session.role === "s2") {
            radar.hidden = true;
            return;
        }
        radar.hidden = false;
        radar.innerHTML = filteredReports
            .map(
                (r) => `
                <button type="button" class="wk-radar-chip ${selectedRadarId === r.id ? "is-active" : ""}" data-app-radar="${esc(r.id)}">
                    <span style="color:${selectedRadarId === r.id ? "#FFFFFF" : r.color}">${esc(r.symbol)}</span>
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

        /* Vista Contacto de confianza: solo muestra ubicación autorizada */
        if (state.session.role === "s2") {
            renderAppZoneRadar([]);
            const hasAlertGps =
                state.activeAlert &&
                state.activeAlert.status !== "en_cola" &&
                state.activeAlert.gpsAuthorized &&
                state.activeAlert.lat;
            const hasTrip = Boolean(state.activeTrip);

            if (hasAlertGps) {
                const pos = [state.activeAlert.lat, state.activeAlert.lng];
                L.circle(pos, {
                    radius: 420,
                    stroke: false,
                    fillColor: "#FB7185",
                    fillOpacity: 0.35
                }).addTo(appMapLayer);
                L.circleMarker(pos, {
                    radius: 11,
                    color: "#BE123C",
                    fillColor: "#E11D48",
                    fillOpacity: 0.9
                })
                    .bindPopup(`<strong>Alerta de Marilyn</strong><br>${esc(state.activeAlert.locationName)}`)
                    .addTo(appMapLayer)
                    .openPopup();
                appMap.flyTo(pos, 14, { duration: 0.7 });
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-alert">
                            <h4>Ubicación autorizada por alerta</h4>
                            <p>${esc(state.activeAlert.locationName)} · Actualizado: ${esc(state.activeAlert.shortTime)}</p>
                            <small style="color:#5A526E;">Esta ubicación dejará de mostrarse al finalizar la alerta.</small>
                        </div>
                    `;
                }
            } else if (hasTrip) {
                const pos = [state.activeTrip.lat, state.activeTrip.lng];
                L.circle(pos, {
                    radius: 360,
                    stroke: false,
                    fillColor: "#5EEAD4",
                    fillOpacity: 0.35
                }).addTo(appMapLayer);
                L.circleMarker(pos, {
                    radius: 10,
                    color: "#0E7C73",
                    fillColor: "#0E7C73",
                    fillOpacity: 0.9
                })
                    .bindPopup(`<strong>Viaje de Marilyn</strong><br>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)}`)
                    .addTo(appMapLayer)
                    .openPopup();
                appMap.flyTo(pos, 13, { duration: 0.7 });
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card wk-card-trip">
                            <h4>Viaje compartido en curso</h4>
                            <p>${esc(state.activeTrip.origin)} → ${esc(state.activeTrip.destination)} (Llegada est. ${esc(state.activeTrip.eta)})</p>
                        </div>
                    `;
                }
            } else {
                appMap.setView([-12.0567, -77.0365], 12);
                if (detailBox) {
                    detailBox.innerHTML = `
                        <div class="wk-card">
                            <h4>Ubicación privada por el momento</h4>
                            <p>Marilyn no tiene una alerta ni un viaje compartido activo ahora. Puedes simular una alerta desde Inicio para probar el rastreo.</p>
                        </div>
                    `;
                }
            }
            return;
        }

        /* Vista Pasajera: mapa de calor con halos térmicos */
        const filtered = state.reports.filter((r) => {
            const okT = appMapFilterTransport === "todos" || r.transport === appMapFilterTransport;
            const okS = appMapFilterSlot === "todos" || r.slot === appMapFilterSlot;
            return okT && okS;
        });

        renderAppZoneRadar(filtered);

        filtered.forEach((rep) => {
            const esSinDatos = rep.level === "sindatos";
            const baseR = rep.level === "alto" ? 1050 : rep.level === "medio" ? 880 : 720;

            if (!esSinDatos) {
                L.circle([rep.lat, rep.lng], {
                    radius: baseR,
                    stroke: false,
                    fillColor: rep.colorHalo || rep.color,
                    fillOpacity: 0.28,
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
                radius: esSinDatos ? 520 : baseR * 0.35,
                color: rep.color,
                fillColor: rep.color,
                fillOpacity: esSinDatos ? 0.2 : 0.65,
                weight: 2,
                dashArray: esSinDatos ? "5 5" : null
            });

            core.bindTooltip(`${rep.symbol} ${rep.levelLabel}`, {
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
            L.marker([state.lastLocation.lat, state.lastLocation.lng], {
                alt: state.lastLocation.name
            })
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
                        ${esc(rep.symbol)} ${esc(rep.levelLabel)}
                    </span>
                </div>
                <p>
                    <strong>Reportes:</strong> ${esc(rep.incidentType)}<br>
                    <strong>Detalle:</strong> ${esc(rep.description)}<br>
                    <strong>Punto de auxilio:</strong> ${esc(rep.helpPoint)}
                </p>
                <small style="color:#5A526E;">
                    Registro colaborativo (${esc(rep.date)}) · ${rep.confirmations} confirmación(es) · Anónimo.
                </small>
                <div class="wk-modal-row">
                    <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="btnConfirmRep" ${alreadyConfirmed || isOwn ? "disabled" : ""}>
                        ${isOwn ? "Tu reporte" : alreadyConfirmed ? "✓ Confirmado" : "Confirmar"}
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
            showToast("Confirmación añadida de forma anónima.");
        });

        $("btnFlagRep")?.addEventListener("click", () => {
            rep.flagged = true;
            saveState();
            renderZoneDetailCard(rep);
            showToast("Enviado a revisión para mantener el mapa limpio.");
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
                    state.lastLocation = {
                        name: "Estación Central · Lima",
                        lat: -12.0567,
                        lng: -77.0365
                    };
                    saveState();
                    appMap?.flyTo([-12.0567, -77.0365], 14, { duration: 0.8 });
                    renderAppMapMarkers();
                    showToast("Ubicación centrada en Estación Central.");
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
                      { id: "mapa", label: "Mapa calor" },
                      { id: "reportar", label: "Reportar" },
                      { id: "asistente", label: "Asistente" },
                      { id: "orientacion", label: "Guía" }
                  ]
                : [
                      { id: "seguimiento", label: "Ubicación" },
                      { id: "como-ayudar", label: "Cómo ayudar" },
                      { id: "asistente", label: "Asistente" },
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
                } else {
                    filtersEl.hidden = true;
                }
            }
            initAppMap();
            return;
        }

        if (currentExplorarSubtab === "asistente") {
            subContent.innerHTML = `<div class="wk-card"><h4>Asistente de apoyo</h4>${renderChatbotHtml("tabBot")}</div>`;
            bindChatbotEvents(subContent, "tabBot", renderExplorar);
            return;
        }

        if (currentExplorarSubtab === "reportar") {
            subContent.innerHTML = `
                <div class="wk-card">
                    <h4>Reportar incidente en el mapa</h4>
                    <p>Tu aviso ayuda a otras pasajeras. Puedes enviarlo de forma anónima.</p>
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
                            <textarea id="repDesc" placeholder="Ej. Ocurrió al subir en hora punta."></textarea>
                        </div>
                        <label class="wk-check-row">
                            <input type="checkbox" id="repAnon" checked>
                            <span>Publicar de forma anónima (sin mostrar mi nombre).</span>
                        </label>
                        <div id="repErr" class="wk-form-error" hidden></div>
                        <button type="submit" class="wk-btn wk-btn-primary wk-btn-block">Enviar reporte</button>
                    </form>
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
                const newRep = {
                    id: repId,
                    shortName: zone.slice(0, 14),
                    zone,
                    transport,
                    slot: "manana",
                    level: "alto",
                    levelLabel: "Calor alto",
                    symbol: "▲",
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
                };

                state.reports.unshift(newRep);
                selectedRadarId = repId;
                state.history.unshift({
                    id: repId,
                    type: "reporte",
                    title: `Reporte ${anon ? "(Anónimo)" : ""} · ${zone}`,
                    date: nowDateTime(),
                    status: "Recibido",
                    location: zone,
                    notes: `${type}. ${desc}`,
                    evidence: []
                });

                saveState();
                showToast("Reporte registrado y visible en el mapa de calor.");
                currentExplorarSubtab = "mapa";
                renderExplorar();
            });
            return;
        }

        if (currentExplorarSubtab === "como-ayudar") {
            subContent.innerHTML = `
                <div class="wk-card">
                    <h4>Recomendaciones para ofrecer apoyo</h4>
                    <p>Si recibes una alerta de tu familiar o amiga, sigue estos pasos claros:</p>
                    <ol style="padding-left:18px;font-size:13.5px;color:#5A526E;display:flex;flex-direction:column;gap:8px;">
                        <li><strong>Confirma con tranquilidad:</strong> envíale un mensaje rápido desde Inicio sin exigirle hablar en voz alta si el bus está lleno.</li>
                        <li><strong>Oriéntala a un lugar seguro:</strong> sugiérele bajar en una estación con personal ATU, policía o más personas.</li>
                        <li><strong>Respeta lo que necesite:</strong> pregúntale si prefiere que la llames, te acerques a su paradero o contactes al 105.</li>
                        <li><strong>Escúchala después:</strong> acompáñala sin culparla y revisen juntas los canales oficiales si desea denunciar.</li>
                    </ol>
                </div>
            `;
            return;
        }

        /* Orientación y guía */
        const tips = [
            { id: "tip-1", title: "Antes de salir", text: "Revisa el mapa de calor según tu horario y elige tus contactos de confianza." },
            { id: "tip-2", title: "Durante el viaje", text: "Ten el botón «Pedir ayuda» listo en Inicio y prioriza viajar cerca de puertas o zonas visibles." },
            { id: "tip-3", title: "En la estación", text: "Ubica al personal orientador de la ATU o efectivos policiales en el ingreso." }
        ];

        subContent.innerHTML = `
            <div class="wk-card">
                <h4>Qué hacer después de un incidente</h4>
                <ol style="padding-left:18px;font-size:13.5px;color:#5A526E;display:flex;flex-direction:column;gap:7px;">
                    <li><strong>1. Ponte a salvo:</strong> baja en un lugar concurrido y acércate al personal autorizado. No es tu culpa.</li>
                    <li><strong>2. Pide compañía:</strong> avisa a tu red de confianza desde Inicio.</li>
                    <li><strong>3. Guarda detalles luego:</strong> cuando estés segura, anota hora, ruta o placa en tu Historial.</li>
                    <li><strong>4. Conoce tus opciones:</strong> puedes recibir orientación gratuita y confidencial antes de decidir si denuncias.</li>
                </ol>
            </div>

            <div class="wk-card">
                <h4>Canales oficiales en el Perú</h4>
                <p><strong>Policía Nacional (105):</strong> Emergencias e intervención inmediata las 24 horas.</p>
                <p><strong>Línea 100 · MIMP:</strong> Orientación legal y psicológica gratuita las 24 horas.</p>
                <p><strong>ATU Lima y Callao:</strong> Personal orientador y protocolo contra el acoso en estaciones.</p>
                <a class="wk-btn wk-btn-outline wk-btn-sm" href="recursos.html">Abrir directorio completo ↗</a>
            </div>

            <div class="wk-card">
                <h4>Consejos rápidos de prevención</h4>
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

    /* 8. PANTALLA CONFIGURACIÓN */
    function permText(val) {
        if (val === "always") return "Permitido siempre";
        if (val === "when_in_use") return "Solo al usar la app";
        if (val === "denied") return "Desactivado";
        return "Sin configurar";
    }

    function renderConfig() {
        const container = $("wkViewConfig");
        if (!container) return;

        container.innerHTML = `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>Permisos del teléfono</h4>
                    <span class="wk-badge wk-badge-purple">Tu control</span>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Ubicación / GPS</strong>
                        <small>${permText(state.permissions.gps)}</small>
                    </div>
                    <button type="button" class="wk-chip-btn" data-req-perm="gps">Cambiar</button>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Notificaciones discretas</strong>
                        <small>${permText(state.permissions.notifications)}</small>
                    </div>
                    <button type="button" class="wk-chip-btn" data-req-perm="notifications">Cambiar</button>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Contactos del teléfono</strong>
                        <small>${permText(state.permissions.contacts)}</small>
                    </div>
                    <button type="button" class="wk-chip-btn" data-req-perm="contacts">Cambiar</button>
                </div>
            </div>

            <div class="wk-card">
                <h4>Privacidad y discreción</h4>
                <div class="wk-switch-row">
                    <div>
                        <strong>Modo discreto</strong>
                        <small>Cambia la pantalla a colores neutros y oculta mensajes llamativos.</small>
                    </div>
                    <label class="wk-toggle">
                        <input type="checkbox" id="cfgDiscreet" ${state.settings.discreetMode ? "checked" : ""}>
                        <span class="wk-toggle-track"></span>
                    </label>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Simular sin señal</strong>
                        <small>Prueba cómo la alerta se guarda en cola cuando no hay internet.</small>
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
                <h4>Opciones de alerta</h4>
                <div class="wk-field">
                    <label for="cfgActivation">Forma de activación</label>
                    <select id="cfgActivation">
                        <option value="one_tap" ${state.settings.activationMode === "one_tap" ? "selected" : ""}>Botón «Pedir ayuda» en Inicio (1 toque)</option>
                        <option value="triple_volume" ${state.settings.activationMode === "triple_volume" ? "selected" : ""}>Gesto discreto: 3 toques botón volumen</option>
                    </select>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Modo de práctica</strong>
                        <small>Ensaya la alerta sin avisar a tus contactos reales.</small>
                    </div>
                    <label class="wk-toggle">
                        <input type="checkbox" id="cfgPractice" ${state.settings.practiceMode ? "checked" : ""}>
                        <span class="wk-toggle-track"></span>
                    </label>
                </div>
                <div class="wk-switch-row">
                    <div>
                        <strong>Avisos de zonas con reportes</strong>
                        <small>Notificación silenciosa al acercarte a estaciones con calor alto.</small>
                    </div>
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
                <button type="button" class="wk-btn wk-btn-outline wk-btn-block" id="btnReopenOnboarding">
                    Ver guía rápida de bienvenida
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
    }

    /*9. PANTALLA PERFIL */
    function openSummaryModal(item) {
        openGenericModal(
            "Resumen personal del caso",
            `
            <p style="font-size:13px;color:#5A526E;">
                Selecciona qué datos incluir en tu resumen descargable.
            </p>
            <div class="wk-form">
                <label class="wk-check-row"><input type="checkbox" id="sumDate" checked> <span>Fecha y hora original (${esc(item.date)})</span></label>
                <label class="wk-check-row"><input type="checkbox" id="sumLoc" checked> <span>Ubicación (${esc(item.location)})</span></label>
                <label class="wk-check-row"><input type="checkbox" id="sumNotes" checked> <span>Notas y descripción</span></label>
                <div class="wk-field">
                    <label for="sumAddNotes">Añadir o editar detalles</label>
                    <textarea id="sumAddNotes" placeholder="Ej. Número de bus, paradero o detalles útiles…">${esc(item.notes || "")}</textarea>
                </div>
                <div class="wk-info-note">
                    Este resumen te ayuda a organizar tus datos personales; no reemplaza una denuncia formal.
                </div>
                <button type="button" class="wk-btn wk-btn-primary wk-btn-block" id="btnDownloadSummary">
                    Descargar resumen
                </button>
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
        let html = `
            <div class="wk-card">
                <div class="wk-card-head">
                    <h4>Mis datos</h4>
                    <span class="wk-badge ${isS1 ? "wk-badge-purple" : "wk-badge-teal"}">
                        ${isS1 ? "Pasajera" : "Contacto de confianza"}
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
                        <div style="padding:10px;border:1px solid #DFD2EE;border-radius:12px;display:flex;flex-direction:column;gap:8px;">
                            <div class="wk-card-head">
                                <div>
                                    <strong style="font-size:14px;color:#2A164B;">${esc(c.name)}</strong>
                                    <small style="display:block;color:#5A526E;">${esc(c.relation)} · ${esc(c.phone)} · ${esc(c.status)}</small>
                                </div>
                                <button type="button" class="wk-chip-btn" data-del-contact="${esc(c.id)}">Quitar</button>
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

                    <form id="wkAddContactForm" class="wk-form" style="margin-top:4px;">
                        <span class="wk-mini-label">Invitar nuevo contacto</span>
                        <div class="wk-field">
                            <label for="newCName">Nombre</label>
                            <input id="newCName" placeholder="Ej. Sergio Ramos" required>
                        </div>
                        <div class="wk-field">
                            <label for="newCRel">Parentesco</label>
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

            const filteredHist = state.history.filter(
                (h) => historyFilter === "todos" || h.type === historyFilter
            );

            html += `
                <div class="wk-card">
                    <div class="wk-card-head">
                        <h4>Mi historial privado</h4>
                        <select id="wkHistFilter" aria-label="Filtrar historial" style="min-height:34px;border-radius:8px;border:1px solid #DFD2EE;padding:2px 8px;font-size:12px;">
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
                                <div style="padding:10px;border:1px solid #ECE2F8;border-radius:12px;display:flex;flex-direction:column;gap:4px;">
                                    <div class="wk-card-head">
                                        <strong style="font-size:13px;color:#2A164B;">${esc(h.title)}</strong>
                                        <span class="wk-badge wk-badge-gray">${esc(h.id)}</span>
                                    </div>
                                    <small style="color:#5A526E;">${esc(h.date)} · ${esc(h.status)}</small>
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
            const myEntry = state.contacts.find(
                (c) =>
                    c.email?.toLowerCase() === state.session.email.toLowerCase() ||
                    c.phone === state.session.phone
            );

            html += `
                <div class="wk-card">
                    <h4>Personas vinculadas contigo</h4>
                    ${
                        myEntry
                            ? `
                        <div style="padding:12px;border:1px solid #DFD2EE;border-radius:12px;">
                            <strong style="color:#2A164B;">Marilyn Verona</strong>
                            <p style="margin:4px 0 8px;">
                                Estado: <strong>Vinculación activa</strong><br>
                                Información autorizada: ${myEntry.canAlert ? "Alertas" : ""}${myEntry.canAlert && myEntry.canTrip ? " y " : ""}${myEntry.canTrip ? "Viajes compartidos" : ""}${!myEntry.canAlert && !myEntry.canTrip ? "Ninguna" : ""}
                            </p>
                            <button type="button" class="wk-btn wk-btn-danger wk-btn-sm" id="btnUnlinkS2">
                                Finalizar vinculación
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
                <h4>Tu cuenta y privacidad</h4>
                <button type="button" class="wk-btn wk-btn-outline wk-btn-sm" id="btnExportMyData">
                    Descargar copia de mis datos
                </button>
                <button type="button" class="wk-btn wk-btn-danger wk-btn-sm" id="btnLogoutApp">
                    Cerrar sesión
                </button>
            </div>
        `;

        container.innerHTML = html;

        $("wkProfileForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = $("profName").value.trim();
            const phone = $("profPhone").value.trim();
            if (!name || !/^9\d{8}$/.test(phone)) {
                showToast("Ingresa un nombre y celular válido de 9 dígitos.");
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
            showToast("Datos guardados correctamente.");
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

        container.querySelectorAll("[data-del-contact]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const c = state.contacts.find((x) => x.id === btn.dataset.delContact);
                if (!c) return;
                openGenericModal(
                    "Quitar contacto",
                    `
                    <p style="font-size:13.5px;color:#5A526E;">
                        ¿Deseas retirar a <strong>${esc(c.name)}</strong>? Dejará de recibir tus alertas y viajes al instante.
                    </p>
                    <div class="wk-modal-row" style="margin-top:10px;">
                        <button type="button" class="wk-btn wk-btn-outline" id="cancelDelC">Cancelar</button>
                        <button type="button" class="wk-btn wk-btn-danger" id="confirmDelC">Sí, quitar</button>
                    </div>
                    `
                );
                $("cancelDelC")?.addEventListener("click", closeGenericModal);
                $("confirmDelC")?.addEventListener("click", () => {
                    state.contacts = state.contacts.filter((x) => x.id !== c.id);
                    saveState();
                    closeGenericModal();
                    renderPerfil();
                    showToast(`${c.name} fue retirado.`);
                });
            });
        });

        $("wkAddContactForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            if (state.contacts.length >= 5) {
                showToast("Puedes tener hasta 5 contactos de confianza.");
                return;
            }
            const name = $("newCName").value.trim();
            const relation = $("newCRel").value.trim();
            const phone = $("newCPhone").value.trim();
            if (!name || !relation || !/^9\d{8}$/.test(phone)) {
                showToast("Completa nombre, parentesco y celular de 9 dígitos.");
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

        $("btnUnlinkS2")?.addEventListener("click", openUnlinkConfirmModal);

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
            state.session = { loggedIn: false, role: null, email: "", name: "", phone: "" };
            saveState();
            renderAppShell();
            showToast("Sesión cerrada.");
        });
    }

    /* Reinicio completo para nueva sesión de prueba */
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
        showToast("Demostración reiniciada.");
    });

    /* Arranque inicial */
    renderAppShell();
});
