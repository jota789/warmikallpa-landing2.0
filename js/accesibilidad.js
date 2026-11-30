/* ==========================================================================
   WARMIKALLPA — LECTOR FLOTANTE, REGISTRO POR VOZ Y ACCESIBILIDAD TOTAL
   - Barra flotante siempre visible (incluso en Registro, Login, Invitado y SMS)
   - Botón "Leer": lee todo lo visible paso a paso con resaltado visual
   - Botón "Voz": llena formularios campo por campo por voz o ejecuta comandos
   - Lectura automática de errores, modales y código SMS dígito por dígito
   - Chat por voz integrado al asistente + Alto Contraste + Texto Grande
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const A11Y_KEY = "wk_a11y_prefs_v2";

    const DEFAULT_PREFS = {
        voiceGuide: false,
        chatReadAloud: true,
        highContrast: false,
        largeText: false,
        rate: 1.0
    };

    function loadPrefs() {
        try {
            const raw = localStorage.getItem(A11Y_KEY);
            return raw ? Object.assign({}, DEFAULT_PREFS, JSON.parse(raw)) : Object.assign({}, DEFAULT_PREFS);
        } catch (_) {
            return Object.assign({}, DEFAULT_PREFS);
        }
    }

    let prefs = loadPrefs();
    let isListening = false;
    let recognition = null;
    let lastInputWasVoice = false;
    let lastSpokenBotText = "";
    let chatObserverReady = false;
    let selectedVoice = null;

    /* Estado del lector flotante paso a paso */
    let readingQueue = [];
    let readingIndex = -1;
    let isReadingAll = false;
    let highlightedEl = null;

    /* Estado del llenado guiado de formularios por voz */
    let activeGuidedForm = null;
    let guidedFields = [];
    let guidedIndex = 0;

    function savePrefs() {
        try {
            localStorage.setItem(A11Y_KEY, JSON.stringify(prefs));
        } catch (_) {}
        applyVisualPrefs();
    }

    function normalize(str) {
        return String(str || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    function isVisible(el) {
        if (!el || el.hidden) return false;
        const style = window.getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
        return el.getClientRects().length > 0;
    }

    /* ----------------------------------------------------------------------
       1. MOTOR DE VOZ EN ESPAÑOL (TEXT-TO-SPEECH) + BANDA FLOTANTE
    ---------------------------------------------------------------------- */
    const hasTTS = "speechSynthesis" in window;

    function pickSpanishVoice() {
        if (!hasTTS) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices.length) return null;
        return (
            voices.find((v) => /^es-PE/i.test(v.lang)) ||
            voices.find((v) => /^es-419|^es-MX|^es-CO|^es-AR/i.test(v.lang)) ||
            voices.find((v) => /^es/i.test(v.lang)) ||
            voices[0]
        );
    }

    if (hasTTS) {
        selectedVoice = pickSpanishVoice();
        window.speechSynthesis.onvoiceschanged = () => {
            selectedVoice = pickSpanishVoice();
        };
    }

    function cleanForSpeech(text) {
        return String(text || "")
            .replace(/[•·→↗«»]/g, " ")
            .replace(/\n+/g, ". ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function announceLive(text) {
        const live = document.getElementById("wkA11yLive");
        if (!live) return;
        live.textContent = "";
        setTimeout(() => {
            live.textContent = text;
        }, 30);
    }

    function clearReadingHighlight() {
        if (highlightedEl) {
            highlightedEl.classList.remove("wk-a11y-reading");
            highlightedEl = null;
        }
    }

    function highlightElement(el) {
        clearReadingHighlight();
        if (!el) return;
        highlightedEl = el;
        el.classList.add("wk-a11y-reading");
        try {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (_) {}
    }

    function updateReaderStrip(visible, text = "", mode = "reading") {
        const strip = document.getElementById("wkReaderStrip");
        const txtEl = document.getElementById("wkReaderStripText");
        const badgeEl = document.getElementById("wkReaderStripBadge");
        if (!strip || !txtEl || !badgeEl) return;

        strip.hidden = !visible;
        strip.classList.toggle("is-listening", mode === "listening");
        badgeEl.textContent = mode === "listening" ? "ESCUCHANDO" : "LEYENDO";
        if (text) txtEl.textContent = text;
    }

    function stopSpeaking(keepStrip = false) {
        isReadingAll = false;
        if (hasTTS) {
            try {
                window.speechSynthesis.cancel();
            } catch (_) {}
        }
        clearReadingHighlight();
        document.getElementById("wkA11yStopBtn")?.classList.remove("is-speaking");
        document.getElementById("wkDockReadBtn")?.classList.remove("is-active");
        if (!keepStrip && !isListening) {
            updateReaderStrip(false);
        }
    }

    function speak(text, options = {}) {
        const { force = true, onEnd = null, showStrip = true } =
            typeof options === "boolean" ? { force: options } : options;

        const clean = cleanForSpeech(text);
        if (!clean) {
            if (onEnd) onEnd();
            return;
        }

        announceLive(clean);
        if (showStrip) updateReaderStrip(true, clean, "reading");

        if (!hasTTS) {
            if (onEnd) setTimeout(onEnd, 350);
            return;
        }
        if (!force && !prefs.voiceGuide && !prefs.chatReadAloud) {
            if (onEnd) onEnd();
            return;
        }

        try {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(clean);
            if (!selectedVoice) selectedVoice = pickSpanishVoice();
            if (selectedVoice) utter.voice = selectedVoice;
            utter.lang = (selectedVoice && selectedVoice.lang) || "es-PE";
            utter.rate = prefs.rate || 1.0;
            utter.pitch = 1.0;

            const stopBtn = document.getElementById("wkA11yStopBtn");
            utter.onstart = () => stopBtn?.classList.add("is-speaking");
            utter.onend = () => {
                stopBtn?.classList.remove("is-speaking");
                if (!isReadingAll && !isListening && !onEnd) {
                    setTimeout(() => {
                        if (!isReadingAll && !isListening && !(hasTTS && window.speechSynthesis.speaking)) {
                            updateReaderStrip(false);
                        }
                    }, 1800);
                }
                if (onEnd) onEnd();
            };
            utter.onerror = () => {
                stopBtn?.classList.remove("is-speaking");
                if (onEnd) onEnd();
            };

            window.speechSynthesis.speak(utter);
        } catch (_) {
            if (onEnd) onEnd();
        }
    }

    /* ----------------------------------------------------------------------
       2. LECTOR FLOTANTE QUE LEE TODO LO VISIBLE EN PANTALLA O MODAL ACTIVO
    ---------------------------------------------------------------------- */
    function getActiveReadingScope() {
        const modalIds = [
            "wkSmsModal",
            "wkPermissionModal",
            "wkOnboardingModal",
            "wkPinModal",
            "wkGenericModal"
        ];
        for (const id of modalIds) {
            const modal = document.getElementById(id);
            if (isVisible(modal)) return modal;
        }

        const chatWidget = document.getElementById("wkChatWidget");
        if (isVisible(chatWidget)) return chatWidget;

        const auth = document.getElementById("wkViewAuth");
        if (isVisible(auth)) return auth;

        const activeView = document.querySelector(".wk-view:not([hidden])");
        if (isVisible(activeView)) return activeView;

        return document.querySelector("main") || document.body;
    }

    function getAccessibleName(el) {
        if (!el) return "";
        const aria = el.getAttribute("aria-label");
        if (aria) return aria;
        if (el.id) {
            const lbl = document.querySelector(`label[for="${el.id}"]`);
            if (lbl) return lbl.textContent.trim();
        }
        const placeholder = el.getAttribute("placeholder");
        if (placeholder) return placeholder;
        return (el.innerText || el.textContent || "").trim();
    }

    function describeElementForReading(el) {
        if (!el) return "";
        const tag = el.tagName;

        if (el.id === "wkSmsPreview") {
            const strong = el.querySelector("strong");
            const code = strong ? strong.textContent.trim().split("").join(" ") : "";
            return code
                ? `Código SMS recibido: ${code}. Repito: ${code}.`
                : el.textContent.trim();
        }

        if (el.classList.contains("wk-form-error")) {
            return `Aviso de error: ${el.textContent.trim()}`;
        }

        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
            const name = getAccessibleName(el);
            if (el.type === "checkbox") {
                const parentLabel = el.closest("label");
                const txt = parentLabel ? parentLabel.textContent.trim() : name;
                return `Casilla ${txt}: ${el.checked ? "marcada" : "sin marcar"}`;
            }
            if (el.type === "password") {
                return `Campo de contraseña: ${name}. ${el.value ? "Ya tiene contenido escrito." : "Vacío."}`;
            }
            const val = tag === "SELECT"
                ? el.options[el.selectedIndex]?.text || ""
                : el.value.trim();
            return `Campo ${name}. ${val ? `Valor actual: ${val}.` : "Vacío."}`;
        }

        if (tag === "BUTTON") {
            const txt = getAccessibleName(el);
            return txt ? `Botón: ${txt}` : "";
        }

        if (tag === "A") {
            const txt = getAccessibleName(el);
            return txt ? `Enlace: ${txt}` : "";
        }

        if (tag === "SUMMARY") {
            return `Pregunta: ${el.textContent.trim()}`;
        }

        return el.textContent.trim();
    }

    function collectReadableItems() {
        const scope = getActiveReadingScope();
        const selector = [
            "h1", "h2", "h3", "h4",
            ".wk-greeting-hi", ".wk-greeting-title", ".wk-greeting-sub",
            ".wk-info-note", ".wk-sms-preview", ".wk-form-error",
            "p", "li", "summary",
            "input:not([type='hidden'])", "select", "textarea",
            "button", "a"
        ].join(",");

        const nodes = [...scope.querySelectorAll(selector)];
        const items = [];
        const seenTexts = new Set();

        for (const el of nodes) {
            if (!isVisible(el)) continue;
            if (el.closest("#wkA11yPanel, #wkReaderDock, #wkReaderStrip, .wk-eye-btn")) continue;
            if (el.classList.contains("sr-only")) continue;

            /* Evita leer botones o enlaces dentro de elementos ya vacíos */
            if (el.tagName === "P" && el.closest(".wk-info-note")) continue;
            if (el.tagName === "LI" && el.closest("#passRules") && !el.textContent.trim()) continue;

            const text = cleanForSpeech(describeElementForReading(el));
            if (!text || text.length < 2) continue;

            const key = `${el.tagName}:${text}`;
            if (seenTexts.has(key)) continue;
            seenTexts.add(key);

            items.push({ el, text });
        }
        return items;
    }

    function readItemAt(idx, continueAfter = false) {
        if (!readingQueue.length) {
            readingQueue = collectReadableItems();
        }
        if (!readingQueue.length) {
            speak("No hay contenido visible para leer en este momento.", true);
            return;
        }

        if (idx < 0) idx = 0;
        if (idx >= readingQueue.length) {
            isReadingAll = false;
            clearReadingHighlight();
            document.getElementById("wkDockReadBtn")?.classList.remove("is-active");
            speak("Fin de la lectura de esta pantalla.", { force: true, showStrip: true });
            return;
        }

        readingIndex = idx;
        const item = readingQueue[readingIndex];
        highlightElement(item.el);

        if (item.el.matches("button, a, input, select, textarea, summary")) {
            try {
                item.el.focus({ preventScroll: true });
            } catch (_) {}
        }

        const labelProgress = `(${readingIndex + 1}/${readingQueue.length}) ${item.text}`;
        updateReaderStrip(true, labelProgress, "reading");

        speak(item.text, {
            force: true,
            showStrip: true,
            onEnd: () => {
                if (continueAfter && isReadingAll) {
                    setTimeout(() => {
                        if (isReadingAll) readItemAt(readingIndex + 1, true);
                    }, 220);
                }
            }
        });
    }

    function startReadingAllScreen() {
        stopListening();
        if (isReadingAll) {
            stopSpeaking();
            return;
        }
        readingQueue = collectReadableItems();
        readingIndex = 0;
        isReadingAll = true;
        document.getElementById("wkDockReadBtn")?.classList.add("is-active");
        readItemAt(0, true);
    }

    function stepReader(delta) {
        stopListening();
        isReadingAll = false;
        document.getElementById("wkDockReadBtn")?.classList.remove("is-active");
        readingQueue = collectReadableItems();
        if (!readingQueue.length) return;
        const nextIdx = readingIndex < 0 ? 0 : (readingIndex + delta + readingQueue.length) % readingQueue.length;
        readItemAt(nextIdx, false);
    }

    /* ----------------------------------------------------------------------
       3. RECONOCIMIENTO DE VOZ Y LIMPIEZA INTELIGENTE PARA FORMULARIOS
    ---------------------------------------------------------------------- */
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    function updateListeningUI(active, statusText = "") {
        isListening = active;
        const micPanelBtn = document.getElementById("wkA11yTalkBtn");
        const micChatBtn = document.getElementById("wkChatMicBtn");
        const dockVoiceBtn = document.getElementById("wkDockVoiceBtn");

        micPanelBtn?.classList.toggle("is-listening", active);
        micChatBtn?.classList.toggle("is-listening", active);
        dockVoiceBtn?.classList.toggle("is-listening", active);
        micChatBtn?.setAttribute("aria-pressed", String(active));

        if (active) {
            updateReaderStrip(true, statusText || "Escuchando… habla ahora", "listening");
        } else if (!isReadingAll) {
            updateReaderStrip(false);
        }
    }

    function stopListening() {
        activeGuidedForm = null;
        if (recognition && isListening) {
            try {
                recognition.stop();
            } catch (_) {}
        }
        updateListeningUI(false);
    }

    function parseSpokenDigits(raw) {
        const wordMap = {
            cero: "0", uno: "1", una: "1", dos: "2", tres: "3", cuatro: "4",
            cinco: "5", seis: "6", siete: "7", ocho: "8", nueve: "9"
        };
        let s = normalize(raw);
        Object.keys(wordMap).forEach((w) => {
            s = s.replace(new RegExp(`\\b${w}\\b`, "g"), wordMap[w]);
        });
        return s.replace(/\D/g, "");
    }

    function parseSpokenEmail(raw) {
        let s = normalize(raw)
            .replace(/\barroba\b/g, "@")
            .replace(/\bpunto\b/g, ".")
            .replace(/\bguion bajo\b/g, "_")
            .replace(/\bguion\b/g, "-")
            .replace(/\s+/g, "");
        return s;
    }

    function parseSpokenPassword(raw) {
        let s = String(raw || "").trim();
        s = s
            .replace(/\barroba\b/gi, "@")
            .replace(/\bpunto\b/gi, ".")
            .replace(/\bexclamacion\b|\bsigno de exclamacion\b/gi, "!")
            .replace(/\bnumeral\b|\bhashtag\b/gi, "#")
            .replace(/\basterisco\b/gi, "*")
            .replace(/\bdolar\b/gi, "$")
            .replace(/\bguion bajo\b/gi, "_")
            .replace(/\bguion\b/gi, "-")
            .replace(/\s+/g, "");
        return s;
    }

    function parseSpokenInviteCode(raw) {
        const existing = String(raw || "").match(/WK-[A-Z0-9-]+/i);
        if (existing) return existing[0].toUpperCase();
        const digits = parseSpokenDigits(raw);
        if (digits.length >= 4) return `WK-${digits.slice(0, 4)}`;
        return String(raw || "").trim().toUpperCase().replace(/\s+/g, "-");
    }

    function formatValueForField(field, spokenText) {
        const id = field.id || "";
        if (field.type === "email" || /email/i.test(id)) {
            return parseSpokenEmail(spokenText);
        }
        if (field.type === "tel" || /phone|sms|pin/i.test(id)) {
            const digits = parseSpokenDigits(spokenText);
            return field.maxLength > 0 ? digits.slice(0, field.maxLength) : digits;
        }
        if (id === "guestCode") {
            return parseSpokenInviteCode(spokenText);
        }
        if (field.type === "password") {
            return parseSpokenPassword(spokenText);
        }
        /* Nombre o texto libre: primera letra de cada palabra en mayúscula si es nombre */
        const clean = String(spokenText || "").trim();
        if (/name/i.test(id)) {
            return clean.replace(/\b\w/g, (c) => c.toUpperCase());
        }
        return clean;
    }

    function fillFieldAndNotify(field, value) {
        field.value = value;
        field.dispatchEvent(new Event("input", { bubbles: true }));
        field.dispatchEvent(new Event("change", { bubbles: true }));
        field.dispatchEvent(new Event("blur", { bubbles: true }));
    }

    function listenOnce(promptStatus, onResultCallback) {
        if (!SpeechRec) {
            const msg = "Tu navegador no soporta dictado por voz. Ábrelo en Google Chrome o Microsoft Edge.";
            speak(msg, true);
            showQuickNotice(msg);
            return;
        }

        if (isListening) {
            stopListening();
            return;
        }

        stopSpeaking(true);

        try {
            recognition = new SpeechRec();
            recognition.lang = "es-PE";
            recognition.interimResults = true;
            recognition.continuous = false;
            recognition.maxAlternatives = 1;

            let finalTranscript = "";

            recognition.onstart = () => {
                updateListeningUI(true, promptStatus || "Escuchando… habla ahora");
            };

            recognition.onresult = (event) => {
                let interim = "";
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const piece = event.results[i][0].transcript;
                    if (event.results[i].isFinal) finalTranscript += piece;
                    else interim += piece;
                }
                const liveText = (finalTranscript || interim).trim();
                if (liveText) {
                    updateReaderStrip(true, `Escuché: «${liveText}»`, "listening");
                }
            };

            recognition.onerror = (ev) => {
                updateListeningUI(false);
                if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
                    const m = "Necesito permiso de micrófono en tu navegador para escucharte.";
                    speak(m, true);
                    showQuickNotice(m);
                } else if (ev.error === "no-speech") {
                    speak("No escuché voz. Toca el botón Voz cuando quieras volver a hablar.", true);
                }
            };

            recognition.onend = () => {
                updateListeningUI(false);
                const text = finalTranscript.trim();
                if (text && onResultCallback) {
                    onResultCallback(text);
                }
            };

            recognition.start();
        } catch (_) {
            updateListeningUI(false);
            speak("No se pudo iniciar el micrófono. Verifica que estés en Live Server o HTTPS.", true);
        }
    }

    /* ----------------------------------------------------------------------
       4. ASISTENTE GUIADO DE REGISTRO, INICIO DE SESIÓN, INVITADO Y SMS
    ---------------------------------------------------------------------- */
    function getActiveVisibleForm() {
        const candidates = [
            "wkSmsForm",
            "wkPinForm",
            "wkRegisterForm",
            "wkLoginForm",
            "wkGuestForm"
        ];
        for (const id of candidates) {
            const form = document.getElementById(id);
            if (isVisible(form)) return form;
        }
        return null;
    }

    function promptCurrentGuidedField() {
        if (!activeGuidedForm || guidedIndex >= guidedFields.length) {
            if (activeGuidedForm) {
                const formToSubmit = activeGuidedForm;
                activeGuidedForm = null;
                speak("Todos los campos están listos. Enviando formulario ahora.", {
                    force: true,
                    onEnd: () => {
                        formToSubmit.requestSubmit
                            ? formToSubmit.requestSubmit()
                            : formToSubmit.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
                    }
                });
            }
            return;
        }

        const field = guidedFields[guidedIndex];
        highlightElement(field);
        try {
            field.focus();
        } catch (_) {}

        const label = getAccessibleName(field) || "este campo";
        let extraTip = "";
        if (field.type === "email") extraTip = " Di arroba y punto.";
        else if (field.type === "tel") extraTip = " Di los nueve dígitos de tu celular.";
        else if (field.id === "wkSmsInput") {
            const smsStrong = document.querySelector("#wkSmsPreview strong");
            const codeSpaced = smsStrong ? smsStrong.textContent.trim().split("").join(" ") : "";
            extraTip = codeSpaced ? ` El código recibido es ${codeSpaced}.` : " Di los seis dígitos.";
        } else if (field.id === "regPass") {
            extraTip = " Incluye mayúscula, minúscula, número y un símbolo como arroba o punto.";
        } else if (field.id === "guestCode") {
            extraTip = " Di los cuatro números del código de invitación.";
        }

        speak(`Campo ${label}.${extraTip} Habla ahora, o di cancelar para salir.`, {
            force: true,
            onEnd: () => {
                if (!activeGuidedForm) return;
                listenOnce(`Dicta: ${label}…`, (spoken) => {
                    const q = normalize(spoken);
                    if (/\b(cancelar|detener|salir|parar)\b/.test(q)) {
                        activeGuidedForm = null;
                        clearReadingHighlight();
                        speak("Llenado por voz cancelado.", true);
                        return;
                    }
                    if (/\b(saltar|omitir|siguiente)\b/.test(q)) {
                        guidedIndex += 1;
                        promptCurrentGuidedField();
                        return;
                    }

                    const formatted = formatValueForField(field, spoken);
                    fillFieldAndNotify(field, formatted);

                    /* Si es confirmar celular o contraseña y coincide o el usuario dijo "igual", lo confirmamos */
                    if ((field.id === "regPhoneConfirm" || field.id === "guestPhoneConfirm") && /\b(igual|el mismo|repetir)\b/.test(q)) {
                        const mainId = field.id.replace("Confirm", "");
                        const mainEl = document.getElementById(mainId);
                        if (mainEl) fillFieldAndNotify(field, mainEl.value);
                    }
                    if (field.id === "regPassConfirm" && /\b(igual|la misma|repetir)\b/.test(q)) {
                        const mainPass = document.getElementById("regPass");
                        if (mainPass) fillFieldAndNotify(field, mainPass.value);
                    }

                    const spokenConfirm =
                        field.type === "password"
                            ? "Contraseña ingresada."
                            : `Escribí ${field.value}.`;

                    guidedIndex += 1;
                    speak(spokenConfirm, {
                        force: true,
                        onEnd: () => {
                            if (activeGuidedForm) promptCurrentGuidedField();
                        }
                    });
                });
            }
        });
    }

    function startGuidedFormFill(form) {
        stopSpeaking(true);
        const inputs = [...form.querySelectorAll("input:not([type='checkbox']):not([type='hidden']), textarea")]
            .filter((el) => isVisible(el));
        if (!inputs.length) return;

        /* Empieza en el primer campo vacío o desde el inicio si ya están llenos */
        const firstEmpty = inputs.findIndex((el) => !el.value.trim());
        activeGuidedForm = form;
        guidedFields = inputs;
        guidedIndex = firstEmpty >= 0 ? firstEmpty : 0;

        promptCurrentGuidedField();
    }

    function handleSmartVoiceButton() {
        const panel = document.getElementById("wkA11yPanel");
        if (panel && !panel.hidden) {
            panel.hidden = true;
            document.getElementById("wkA11yFab")?.setAttribute("aria-expanded", "false");
        }

        /* Si hay un formulario de acceso/SMS/PIN abierto, guía automáticamente campo por campo */
        const activeForm = getActiveVisibleForm();
        if (activeForm) {
            startGuidedFormFill(activeForm);
            return;
        }

        /* Si el usuario está enfocado en un input cualquiera (ej. búsqueda o nuevo contacto), dicta en ese campo */
        const focused = document.activeElement;
        if (focused && focused.matches("input:not([type='checkbox']), textarea") && isVisible(focused)) {
            const label = getAccessibleName(focused) || "este campo";
            speak(`Dicta para ${label}. Habla ahora.`, {
                force: true,
                onEnd: () => {
                    listenOnce(`Dictando en ${label}…`, (spoken) => {
                        const formatted = formatValueForField(focused, spoken);
                        fillFieldAndNotify(focused, formatted);
                        speak(focused.type === "password" ? "Texto ingresado." : `Escribí ${formatted}.`, true);
                    });
                }
            });
            return;
        }

        /* En cualquier otra pantalla, escucha comandos de voz o preguntas para el asistente */
        listenOnce("Escuchando… di un comando o haz una pregunta", (spoken) => {
            handleVoiceCommandOrChat(spoken);
        });
    }

    /* ----------------------------------------------------------------------
       5. COMANDOS DE VOZ Y CONEXIÓN CON EL CHATBOT
    ---------------------------------------------------------------------- */
    function showQuickNotice(message) {
        const toast = document.getElementById("wkToast") || document.getElementById("recToast");
        if (!toast) return;
        toast.textContent = message;
        toast.hidden = false;
        setTimeout(() => {
            toast.hidden = true;
        }, 3600);
    }

    function sendToChatbotByVoice(text) {
        const workspace = document.getElementById("wkWorkspace");
        const chatFab = document.getElementById("wkChatFab");
        const chatWidget = document.getElementById("wkChatWidget");
        const chatInput = document.getElementById("wkChatInput");
        const chatForm = document.getElementById("wkChatForm");

        if (workspace && !workspace.hidden && chatInput && chatForm) {
            if (chatWidget && chatWidget.hidden && chatFab) chatFab.click();
            lastInputWasVoice = true;
            chatInput.value = text;
            chatForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
            return;
        }

        const q = normalize(text);
        let reply = "Te escuché. Puedes decir: crear cuenta, iniciar sesión, ingresar como invitado, leer todo o abrir guía.";
        if (/peligro|emergencia|ayuda ahora|acoso|105|100/.test(q)) {
            reply = "Ante una emergencia real llama al 105 de la Policía Nacional o al 100 de la Línea 100 del Ministerio de la Mujer, gratuita las 24 horas.";
        } else if (/crear cuenta|registr/.test(q)) {
            reply = "Puedes decir crear cuenta y te guiaré campo por campo con tu voz para registrarte.";
        } else if (/invitad|codigo|enlace/.test(q)) {
            reply = "Puedes decir ingresar como invitado y te ayudaré a dictar el código, tu nombre y celular.";
        }
        speak(reply, true);
        showQuickNotice(reply);
    }

    function handleVoiceCommandOrChat(transcript) {
        const q = normalize(transcript);

        if (/\b(detener|silencio|callate|para voz|parar voz)\b/.test(q)) {
            stopSpeaking();
            return;
        }

        if (/\b(leer todo|leer pantalla|lee todo|donde estoy|que hay aqui|guiame)\b/.test(q)) {
            startReadingAllScreen();
            return;
        }

        /* Pantalla de acceso */
        if (isVisible(document.getElementById("wkViewAuth"))) {
            if (/\b(iniciar sesion|entrar|ingresar a mi cuenta)\b/.test(q)) {
                document.querySelector('[data-open-auth="login"]')?.click();
                setTimeout(() => {
                    const f = document.getElementById("wkLoginForm");
                    if (isVisible(f)) startGuidedFormFill(f);
                }, 250);
                return;
            }
            if (/\b(crear cuenta|registrar|registrarme|nueva cuenta)\b/.test(q)) {
                document.querySelector('[data-open-auth="register"]')?.click();
                setTimeout(() => {
                    const f = document.getElementById("wkRegisterForm");
                    if (isVisible(f)) startGuidedFormFill(f);
                }, 250);
                return;
            }
            if (/\b(ingresar como invitado|entrar como invitado|invitado)\b/.test(q)) {
                document.querySelector('[data-open-auth="guest"]')?.click();
                setTimeout(() => {
                    const f = document.getElementById("wkGuestForm");
                    if (isVisible(f)) startGuidedFormFill(f);
                }, 250);
                return;
            }
            if (/\b(atras|volver al menu|regresar)\b/.test(q)) {
                document.querySelector("[data-back-auth]")?.click();
                speak("Volviste a las tres opciones principales: Iniciar sesión, Crear cuenta nueva o Ingresar como invitado.", true);
                return;
            }
        }

        /* Dentro de la app */
        if (isVisible(document.getElementById("wkWorkspace"))) {
            if (/\b(pedir ayuda|activar alerta|enviar alerta|alerta silenciosa)\b/.test(q)) {
                const sosBtn = document.getElementById("btnAppSosTrigger");
                if (sosBtn) {
                    sosBtn.click();
                    speak("Botón Pedir ayuda activado.", true);
                    return;
                }
            }
            if (/\b(ir a inicio|abrir inicio|pantalla inicio)\b/.test(q)) {
                document.querySelector('[data-tab="inicio"]')?.click();
                speak("Pantalla de Inicio abierta.", true);
                return;
            }
            if (/\b(abrir mapa|ir a explorar|abrir explorar|mapa de calor)\b/.test(q)) {
                document.querySelector('[data-tab="explorar"]')?.click();
                speak("Sección Explorar con el mapa de calor abierta.", true);
                return;
            }
            if (/\b(abrir configuracion|ir a configuracion|ajustes)\b/.test(q)) {
                document.querySelector('[data-tab="configuracion"]')?.click();
                speak("Configuración abierta.", true);
                return;
            }
            if (/\b(abrir perfil|ir a perfil|contactos de confianza|mis contactos)\b/.test(q)) {
                document.querySelector('[data-tab="perfil"]')?.click();
                speak("Mi perfil y contactos de confianza abiertos.", true);
                return;
            }
            if (/\b(planificar viaje|planifica tu viaje|compartir viaje)\b/.test(q)) {
                document.querySelector('[data-tab="inicio"]')?.click();
                setTimeout(() => document.getElementById("tileTrip")?.click(), 120);
                speak("Abriendo planificador de viaje compartido.", true);
                return;
            }
            if (/\b(abrir chat|abrir asistente)\b/.test(q)) {
                const fab = document.getElementById("wkChatFab");
                if (fab && !fab.hidden) fab.click();
                speak("Asistente abierto.", true);
                return;
            }
            if (/\b(cerrar chat|cerrar asistente)\b/.test(q)) {
                document.getElementById("wkChatClose")?.click();
                speak("Asistente cerrado.", true);
                return;
            }
        }

        if (/\b(abrir guia|ir a guia|abrir recursos|ver recursos)\b/.test(q)) {
            speak("Abriendo la guía paso a paso y recursos oficiales.", true);
            setTimeout(() => { window.location.href = "recursos.html#guia-app"; }, 600);
            return;
        }
        if (/\b(volver a la app|volver a la aplicacion|ir a la app)\b/.test(q) && !document.getElementById("wkWorkspace")) {
            speak("Volviendo a la aplicación principal.", true);
            setTimeout(() => { window.location.href = "index.html"; }, 500);
            return;
        }
        if (/\b(alto contraste)\b/.test(q)) {
            prefs.highContrast = !prefs.highContrast;
            savePrefs();
            syncPanelControls();
            speak(prefs.highContrast ? "Alto contraste activado." : "Alto contraste desactivado.", true);
            return;
        }
        if (/\b(texto grande|letra grande)\b/.test(q)) {
            prefs.largeText = !prefs.largeText;
            savePrefs();
            syncPanelControls();
            speak(prefs.largeText ? "Texto grande activado." : "Texto en tamaño normal.", true);
            return;
        }

        sendToChatbotByVoice(transcript);
    }

    /* ----------------------------------------------------------------------
       6. INTERFAZ DEL LECTOR FLOTANTE Y PANEL DE ACCESIBILIDAD
    ---------------------------------------------------------------------- */
    function speakerOnSvg(size = 18) {
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
    }

    function speakerOffSvg(size = 16) {
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
    }

    function micSvg(size = 18) {
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
    }

    function a11ySvg(size = 20) {
        return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="7.5" r="1.4" fill="currentColor"/><path d="M7.5 11.2h9"/><path d="M12 11.2v4.3"/><path d="M9.5 19l2.5-3.5 2.5 3.5"/></svg>`;
    }

    function applyVisualPrefs() {
        document.body.classList.toggle("wk-a11y-high-contrast", Boolean(prefs.highContrast));
        document.body.classList.toggle("wk-a11y-large-text", Boolean(prefs.largeText));
        document.body.classList.toggle("wk-a11y-voice-on", Boolean(prefs.voiceGuide));

        const speakerBtn = document.getElementById("wkChatVoiceToggle");
        if (speakerBtn) {
            const on = Boolean(prefs.chatReadAloud || prefs.voiceGuide);
            speakerBtn.setAttribute("aria-pressed", String(on));
            speakerBtn.title = on ? "Respuestas con voz activadas" : "Activar respuestas con voz";
            speakerBtn.innerHTML = on ? speakerOnSvg(16) : speakerOffSvg(16);
        }
    }

    function mountAccessibilityUI() {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = `
            <div id="wkA11yLive" class="sr-only" aria-live="assertive" aria-atomic="true"></div>

            <!-- BANDA SUPERIOR FLOTANTE MIENTRAS LEE O ESCUCHA (NO LA TAPA EL TECLADO) -->
            <div class="wk-reader-strip" id="wkReaderStrip" role="region" aria-label="Control de lectura en voz alta" hidden>
                <span class="wk-reader-badge" id="wkReaderStripBadge">LEYENDO</span>
                <span class="wk-reader-text" id="wkReaderStripText">Listo para leer…</span>
                <div class="wk-reader-ctrls">
                    <button type="button" class="wk-strip-btn" id="wkStripPrev" aria-label="Leer elemento anterior" title="Anterior">‹</button>
                    <button type="button" class="wk-strip-btn" id="wkStripNext" aria-label="Leer siguiente elemento" title="Siguiente">›</button>
                    <button type="button" class="wk-strip-btn is-stop" id="wkStripStop" aria-label="Detener voz y micrófono" title="Detener">✕</button>
                </div>
            </div>

            <!-- CÁPSULA FLOTANTE SIEMPRE VISIBLE: LEER TODO · VOZ · ACCESIBILIDAD -->
            <div class="wk-reader-dock" id="wkReaderDock" role="toolbar" aria-label="Lector flotante y accesibilidad">
                <button type="button" class="wk-dock-btn" id="wkDockReadBtn" aria-label="Leer toda la pantalla en voz alta" title="Leer todo (Alt+L)">
                    ${speakerOnSvg(18)}
                    <span>Leer</span>
                </button>
                <button type="button" class="wk-dock-btn is-voice" id="wkDockVoiceBtn" aria-label="Hablar o llenar formulario por voz" title="Dictar o comandos por voz (Alt+V)">
                    ${micSvg(18)}
                    <span>Voz</span>
                </button>
                <button type="button" class="wk-dock-btn is-menu" id="wkA11yFab" aria-label="Más opciones de accesibilidad" aria-expanded="false" aria-controls="wkA11yPanel" title="Opciones de accesibilidad (Alt+A)">
                    ${a11ySvg(19)}
                </button>
            </div>

            <!-- PANEL COMPLETO DE ACCESIBILIDAD -->
            <section class="wk-a11y-panel" id="wkA11yPanel" aria-label="Opciones de accesibilidad y voz" hidden>
                <header class="wk-a11y-head">
                    <div class="wk-a11y-head-title">
                        ${a11ySvg(22)}
                        <div>
                            <strong>Lector Flotante y Voz</strong>
                            <small>Guía hablada para toda la app</small>
                        </div>
                    </div>
                    <button type="button" class="wk-msg-ctrl-btn" id="wkA11yClose" aria-label="Cerrar menú de accesibilidad">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                </header>

                <div class="wk-a11y-body">
                    <button type="button" class="wk-btn wk-btn-fucsia wk-btn-pill wk-btn-block wk-a11y-talk-btn" id="wkA11yTalkBtn">
                        ${micSvg(20)}
                        <span>Guiar formulario o hablar por voz</span>
                    </button>

                    <div class="wk-a11y-quick-row">
                        <button type="button" class="wk-btn wk-btn-outline wk-btn-sm wk-btn-pill" id="wkA11yReadBtn">
                            Leer todo
                        </button>
                        <button type="button" class="wk-btn wk-btn-soft wk-btn-sm wk-btn-pill" id="wkA11yStopBtn">
                            Detener voz
                        </button>
                    </div>

                    <div class="wk-a11y-quick-row">
                        <button type="button" class="wk-btn wk-btn-soft wk-btn-sm wk-btn-pill" id="wkA11yPrevBtn">
                            ← Anterior
                        </button>
                        <button type="button" class="wk-btn wk-btn-soft wk-btn-sm wk-btn-pill" id="wkA11yNextBtn">
                            Siguiente →
                        </button>
                    </div>

                    <div class="wk-a11y-switches">
                        <div class="wk-switch-row">
                            <div>
                                <strong>Guía por voz automática</strong>
                                <small>Lee cada botón, SMS, error o campo al tocarlo.</small>
                            </div>
                            <label class="wk-toggle">
                                <input type="checkbox" id="a11yVoiceGuide">
                                <span class="wk-toggle-track"></span>
                            </label>
                        </div>

                        <div class="wk-switch-row">
                            <div>
                                <strong>Respuestas del chat con voz</strong>
                                <small>El asistente responde en voz alta.</small>
                            </div>
                            <label class="wk-toggle">
                                <input type="checkbox" id="a11yChatVoice">
                                <span class="wk-toggle-track"></span>
                            </label>
                        </div>

                        <div class="wk-switch-row">
                            <div>
                                <strong>Alto contraste</strong>
                                <small>Fondo negro con letras amarillas y blancas.</small>
                            </div>
                            <label class="wk-toggle">
                                <input type="checkbox" id="a11yHighContrast">
                                <span class="wk-toggle-track"></span>
                            </label>
                        </div>

                        <div class="wk-switch-row">
                            <div>
                                <strong>Texto grande</strong>
                                <small>Aumenta el tamaño de lectura en toda la app.</small>
                            </div>
                            <label class="wk-toggle">
                                <input type="checkbox" id="a11yLargeText">
                                <span class="wk-toggle-track"></span>
                            </label>
                        </div>
                    </div>

                    <div class="wk-a11y-rate">
                        <label for="a11yRateSelect">Velocidad de lectura</label>
                        <select id="a11yRateSelect">
                            <option value="0.85">Lenta y pausada (0.85x)</option>
                            <option value="1">Normal (1.0x)</option>
                            <option value="1.2">Rápida (1.2x)</option>
                        </select>
                    </div>

                    <p class="wk-a11y-hint">
                        <strong>Para registrarte o ingresar por voz:</strong> di «Crear cuenta», «Iniciar sesión» o «Invitado» y te guiaré campo por campo (di «arroba» y «punto» para correos). Atajos: <code>Alt+L</code> leer todo · <code>Alt+V</code> hablar.
                    </p>
                </div>
            </section>
        `;

        document.body.appendChild(wrapper);
        bindAccessibilityEvents();
        syncPanelControls();
    }

    function syncPanelControls() {
        const vg = document.getElementById("a11yVoiceGuide");
        const cv = document.getElementById("a11yChatVoice");
        const hc = document.getElementById("a11yHighContrast");
        const lt = document.getElementById("a11yLargeText");
        const rt = document.getElementById("a11yRateSelect");

        if (vg) vg.checked = Boolean(prefs.voiceGuide);
        if (cv) cv.checked = Boolean(prefs.chatReadAloud);
        if (hc) hc.checked = Boolean(prefs.highContrast);
        if (lt) lt.checked = Boolean(prefs.largeText);
        if (rt) rt.value = String(prefs.rate || 1);
    }

    function toggleA11yPanel(forceState = null) {
        const panel = document.getElementById("wkA11yPanel");
        const fab = document.getElementById("wkA11yFab");
        if (!panel || !fab) return;
        const open = forceState !== null ? forceState : panel.hidden;
        panel.hidden = !open;
        fab.setAttribute("aria-expanded", String(open));
        if (open && prefs.voiceGuide) {
            speak("Menú de lector flotante y accesibilidad abierto.", true);
        }
    }

    function bindAccessibilityEvents() {
        document.getElementById("wkDockReadBtn")?.addEventListener("click", startReadingAllScreen);
        document.getElementById("wkDockVoiceBtn")?.addEventListener("click", handleSmartVoiceButton);
        document.getElementById("wkA11yFab")?.addEventListener("click", () => toggleA11yPanel());
        document.getElementById("wkA11yClose")?.addEventListener("click", () => toggleA11yPanel(false));

        document.getElementById("wkStripPrev")?.addEventListener("click", () => stepReader(-1));
        document.getElementById("wkStripNext")?.addEventListener("click", () => stepReader(1));
        document.getElementById("wkStripStop")?.addEventListener("click", () => {
            stopListening();
            stopSpeaking();
        });

        document.getElementById("wkA11yTalkBtn")?.addEventListener("click", handleSmartVoiceButton);
        document.getElementById("wkA11yReadBtn")?.addEventListener("click", () => {
            toggleA11yPanel(false);
            startReadingAllScreen();
        });
        document.getElementById("wkA11yStopBtn")?.addEventListener("click", () => {
            stopListening();
            stopSpeaking();
        });
        document.getElementById("wkA11yPrevBtn")?.addEventListener("click", () => stepReader(-1));
        document.getElementById("wkA11yNextBtn")?.addEventListener("click", () => stepReader(1));

        document.getElementById("a11yVoiceGuide")?.addEventListener("change", (e) => {
            prefs.voiceGuide = e.target.checked;
            savePrefs();
            if (prefs.voiceGuide) {
                speak("Guía por voz automática activada. Al tocar cualquier botón o campo te lo leeré en voz alta.", true);
            } else {
                stopSpeaking();
            }
        });

        document.getElementById("a11yChatVoice")?.addEventListener("change", (e) => {
            prefs.chatReadAloud = e.target.checked;
            savePrefs();
            if (prefs.chatReadAloud) speak("Respuestas del chat con voz activadas.", true);
            else stopSpeaking();
        });

        document.getElementById("a11yHighContrast")?.addEventListener("change", (e) => {
            prefs.highContrast = e.target.checked;
            savePrefs();
            if (prefs.voiceGuide) speak(prefs.highContrast ? "Alto contraste activado." : "Alto contraste desactivado.", true);
        });

        document.getElementById("a11yLargeText")?.addEventListener("change", (e) => {
            prefs.largeText = e.target.checked;
            savePrefs();
            if (prefs.voiceGuide) speak(prefs.largeText ? "Texto grande activado." : "Texto en tamaño normal.", true);
        });

        document.getElementById("a11yRateSelect")?.addEventListener("change", (e) => {
            prefs.rate = Number(e.target.value) || 1;
            savePrefs();
            speak("Velocidad de lectura actualizada.", true);
        });

        document.addEventListener("keydown", (e) => {
            if (e.altKey && e.key.toLowerCase() === "a") {
                e.preventDefault();
                toggleA11yPanel();
            } else if (e.altKey && e.key.toLowerCase() === "v") {
                e.preventDefault();
                handleSmartVoiceButton();
            } else if (e.altKey && e.key.toLowerCase() === "l") {
                e.preventDefault();
                startReadingAllScreen();
            } else if (e.key === "Escape") {
                stopListening();
                stopSpeaking();
                toggleA11yPanel(false);
            }
        });
    }

    /* ----------------------------------------------------------------------
       7. INTEGRACIÓN CON CHATBOT, ERRORES, MODALES Y EXPLORACIÓN TÁCTIL
    ---------------------------------------------------------------------- */
    function enhanceChatbotWithVoice() {
        const ctrls = document.querySelector(".wk-messenger-ctrls");
        const chatForm = document.getElementById("wkChatForm");
        const chatFeed = document.getElementById("wkChatFeed");

        if (ctrls && !document.getElementById("wkChatVoiceToggle")) {
            const voiceBtn = document.createElement("button");
            voiceBtn.type = "button";
            voiceBtn.id = "wkChatVoiceToggle";
            voiceBtn.className = "wk-msg-ctrl-btn";
            voiceBtn.setAttribute("aria-label", "Activar o silenciar respuestas con voz");
            voiceBtn.innerHTML = prefs.chatReadAloud ? speakerOnSvg(16) : speakerOffSvg(16);
            voiceBtn.addEventListener("click", () => {
                prefs.chatReadAloud = !prefs.chatReadAloud;
                savePrefs();
                syncPanelControls();
                if (prefs.chatReadAloud) speak("Respuestas por voz activadas en el asistente.", true);
                else stopSpeaking();
            });
            ctrls.insertBefore(voiceBtn, ctrls.firstChild);
        }

        if (chatForm && !document.getElementById("wkChatMicBtn")) {
            const micBtn = document.createElement("button");
            micBtn.type = "button";
            micBtn.id = "wkChatMicBtn";
            micBtn.className = "wk-chat-mic-btn";
            micBtn.setAttribute("aria-label", "Hablar pregunta al asistente por micrófono");
            micBtn.setAttribute("aria-pressed", "false");
            micBtn.title = "Hablar por micrófono";
            micBtn.innerHTML = micSvg(18);
            micBtn.addEventListener("click", () => {
                listenOnce("Escuchando tu pregunta para el asistente…", (spoken) => {
                    sendToChatbotByVoice(spoken);
                });
            });

            const sendBtn = chatForm.querySelector(".wk-messenger-send");
            if (sendBtn) chatForm.insertBefore(micBtn, sendBtn);
            else chatForm.appendChild(micBtn);
        }

        if (chatFeed) {
            setTimeout(() => {
                const existing = chatFeed.querySelectorAll(".wk-msg-bot");
                if (existing.length) {
                    const last = existing[existing.length - 1].querySelector("div");
                    if (last) lastSpokenBotText = last.textContent.trim();
                }
                chatObserverReady = true;
            }, 400);

            const observer = new MutationObserver(() => {
                if (!chatObserverReady) return;
                const botMsgs = chatFeed.querySelectorAll(".wk-msg-bot");
                if (!botMsgs.length) return;
                const lastDiv = botMsgs[botMsgs.length - 1].querySelector("div");
                const txt = lastDiv ? lastDiv.textContent.trim() : "";
                if (!txt || txt === lastSpokenBotText) return;
                lastSpokenBotText = txt;

                const shouldSpeak = lastInputWasVoice || prefs.chatReadAloud || prefs.voiceGuide;
                lastInputWasVoice = false;
                if (shouldSpeak) speak(txt, true);
            });
            observer.observe(chatFeed, { childList: true, subtree: true });
        }
    }

    function observeAutomaticAnnouncements() {
        /* Anunciar automáticamente errores de formulario cuando aparezcan */
        ["loginError", "regError", "guestError", "wkSmsError", "wkPinError"].forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new MutationObserver(() => {
                if (!el.hidden && el.textContent.trim() && (prefs.voiceGuide || activeGuidedForm || isReadingAll)) {
                    speak(`Error: ${el.textContent.trim()}`, true);
                }
            });
            obs.observe(el, { attributes: true, attributeFilter: ["hidden"], childList: true, characterData: true });
        });

        /* Anunciar automáticamente el código SMS cuando se abra el modal */
        const smsModal = document.getElementById("wkSmsModal");
        if (smsModal) {
            const obsSms = new MutationObserver(() => {
                if (!smsModal.hidden && prefs.voiceGuide) {
                    const strong = document.querySelector("#wkSmsPreview strong");
                    const digits = strong ? strong.textContent.trim().split("").join(" ") : "";
                    speak(
                        `Validación de celular por SMS. Tu código de seis dígitos es: ${digits}. Repito: ${digits}. Pulsa el botón Voz para dictarlo.`,
                        true
                    );
                }
            });
            obsSms.observe(smsModal, { attributes: true, attributeFilter: ["hidden"] });
        }

        /* Anunciar modales de permisos, bienvenida y PIN si la guía automática está activa */
        [
            { id: "wkPermissionModal", titleId: "wkPermTitle", descId: "wkPermDesc" },
            { id: "wkOnboardingModal", titleId: "wkOnbTitle", descId: "wkOnbDesc" },
            { id: "wkPinModal", titleId: "wkPinTitle", descId: null }
        ].forEach(({ id, titleId, descId }) => {
            const modal = document.getElementById(id);
            if (!modal) return;
            const obs = new MutationObserver(() => {
                if (!modal.hidden && prefs.voiceGuide) {
                    const t = document.getElementById(titleId)?.textContent.trim() || "";
                    const d = descId ? document.getElementById(descId)?.textContent.trim() || "" : "";
                    speak(`${t}. ${d}`, true);
                }
            });
            obs.observe(modal, { attributes: true, attributeFilter: ["hidden"] });
        });

        /* Anunciar avisos flotantes (toasts) si la guía automática está activa */
        ["wkToast", "recToast"].forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new MutationObserver(() => {
                if (prefs.voiceGuide && !el.hidden && el.textContent.trim()) {
                    speak(el.textContent.trim(), true);
                }
            });
            obs.observe(el, { attributes: true, attributeFilter: ["hidden"], childList: true, characterData: true });
        });
    }

    /* Lectura automática de elementos al enfocar cuando Guía por voz está activa */
    document.addEventListener("focusin", (e) => {
        if (!prefs.voiceGuide || isReadingAll || activeGuidedForm) return;
        const target = e.target;
        if (!target || target.closest("#wkA11yPanel, #wkReaderDock, #wkReaderStrip")) return;
        if (target.matches("button, a, input, select, textarea, summary")) {
            const text = describeElementForReading(target);
            if (text) speak(text, { force: true, showStrip: true });
        }
    });

    /* Inicialización */
    mountAccessibilityUI();
    enhanceChatbotWithVoice();
    observeAutomaticAnnouncements();
    applyVisualPrefs();
});
