/* ==========================================================================
   WARMIKALLPA — INTERACCIONES DE LA LANDING PAGE Y MAPA WEB
   Correcciones integradas de pruebas de aceptación: D-01 a D-08 y H-01 a H-03
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ----------------------------------------------------------------------
       1. DESPLAZAMIENTO SUAVE ENTRE SECCIONES
    ---------------------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
        enlace.addEventListener("click", (evento) => {
            const destino = enlace.getAttribute("href");
            if (!destino || destino === "#") return;

            const seccion = document.querySelector(destino);
            if (!seccion) return;

            evento.preventDefault();
            seccion.scrollIntoView({
                behavior: reducirMovimiento ? "auto" : "smooth",
                block: "start"
            });

            if (history.replaceState) {
                history.replaceState(null, "", destino);
            }
        });
    });

    /* ----------------------------------------------------------------------
       2. ANIMACIONES DE APARICIÓN (RESPETANDO REDUCED MOTION — WCAG 2.3.3)
    ---------------------------------------------------------------------- */
    const elementosAnimados = document.querySelectorAll(
        ".tarjeta-funcion, .integrante, .mapa-texto, .mapa-real-contenedor, " +
        ".demo-texto, .demo-panel, .tarjeta-video, .paso-card"
    );

    if ("IntersectionObserver" in window && !reducirMovimiento) {
        const observador = new IntersectionObserver(
            (entradas, observer) => {
                entradas.forEach((entrada) => {
                    if (entrada.isIntersecting) {
                        entrada.target.classList.add("elemento-visible");
                        observer.unobserve(entrada.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );

        elementosAnimados.forEach((el) => {
            el.classList.add("elemento-animado");
            observador.observe(el);
        });
    } else {
        elementosAnimados.forEach((el) => el.classList.add("elemento-visible"));
    }

    /* ----------------------------------------------------------------------
       3. EFECTO DE ONDA EN BOTONES
    ---------------------------------------------------------------------- */
    document.querySelectorAll(".boton, .boton-sos, .boton-cancelar").forEach((boton) => {
        boton.addEventListener("click", (evento) => {
            if (reducirMovimiento || boton.disabled) return;

            const rect = boton.getBoundingClientRect();
            const onda = document.createElement("span");
            onda.className = "efecto-onda";
            const tamano = Math.max(rect.width, rect.height);
            onda.style.width = `${tamano}px`;
            onda.style.height = `${tamano}px`;
            onda.style.left = `${evento.clientX - rect.left - tamano / 2}px`;
            onda.style.top = `${evento.clientY - rect.top - tamano / 2}px`;

            boton.appendChild(onda);
            onda.addEventListener("animationend", () => onda.remove(), { once: true });
        });
    });

    /* ----------------------------------------------------------------------
       4. RESALTE DE SECCIÓN ACTIVA EN NAVEGACIÓN
    ---------------------------------------------------------------------- */
    const enlacesNav = document.querySelectorAll('.menu-principal a[href^="#"]');
    const secciones = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && enlacesNav.length && secciones.length) {
        const spy = new IntersectionObserver(
            (entradas) => {
                entradas.forEach((entrada) => {
                    if (!entrada.isIntersecting) return;
                    const id = entrada.target.id;
                    enlacesNav.forEach((enlace) => {
                        enlace.classList.toggle(
                            "enlace-activo",
                            enlace.getAttribute("href") === `#${id}`
                        );
                    });
                });
            },
            { rootMargin: "-32% 0px -56% 0px" }
        );

        secciones.forEach((sec) => spy.observe(sec));
    }

    /* ----------------------------------------------------------------------
       5. DEMOSTRACIÓN RÁPIDA DE ALERTA SOS (HU-007, HU-012, HU-013, HU-014)
       Incluye mensaje claro offline (H-03) y validación de PIN 1234 (D-07)
    ---------------------------------------------------------------------- */
    const botonSOS = document.getElementById("botonSOS");
    const cancelarSOS = document.getElementById("cancelarSOS");
    const estadoDemo = document.getElementById("estadoDemo");
    const textoEstado = document.getElementById("textoEstado");
    const codigoCaso = document.getElementById("codigoCaso");
    const numeroCaso = document.getElementById("numeroCaso");
    const sinConexion = document.getElementById("sinConexion");
    const pinWrap = document.getElementById("pinCancelarDemoWrap");
    const pinInput = document.getElementById("pinCancelarDemo");
    const pinBtn = document.getElementById("confirmarPinDemo");
    const pinError = document.getElementById("pinErrorDemo");

    let alertaActiva = false;
    let enCola = false;
    let timerDemo = null;
    let timerReset = null;
    let contadorDemo = 1;

    function setEstadoDemo(texto, clase) {
        if (textoEstado) textoEstado.textContent = texto;
        if (!estadoDemo) return;
        estadoDemo.classList.remove(
            "estado-listo",
            "estado-activo",
            "estado-enviada",
            "estado-cola",
            "estado-cancelado"
        );
        if (clase) estadoDemo.classList.add(clase);
    }

    function marcarAlertaEnviada() {
        enCola = false;
        setEstadoDemo("Alerta enviada a tus contactos de confianza (simulado)", "estado-enviada");
    }

    function iniciarDemoSOS() {
        if (alertaActiva || !botonSOS) return;

        clearTimeout(timerDemo);
        clearTimeout(timerReset);

        alertaActiva = true;
        enCola = false;

        botonSOS.classList.add("sos-activo");
        botonSOS.disabled = true;

        if (codigoCaso) codigoCaso.hidden = false;
        if (numeroCaso) {
            numeroCaso.textContent = `WK-2026-${String(contadorDemo).padStart(3, "0")}`;
        }
        if (cancelarSOS) {
            cancelarSOS.hidden = false;
            cancelarSOS.focus();
        }
        if (pinWrap) pinWrap.hidden = true;
        if (pinError) pinError.hidden = true;

        setEstadoDemo("Enviando alerta silenciosa…", "estado-activo");

        timerDemo = setTimeout(() => {
            if (!alertaActiva) return;
            if (sinConexion && sinConexion.checked) {
                enCola = true;
                setEstadoDemo(
                    "Sin conexión. Tu alerta se enviará cuando vuelvas a conectarte.",
                    "estado-cola"
                );
            } else {
                marcarAlertaEnviada();
            }
        }, 1200);
    }

    function finalizarCancelacionDemo() {
        alertaActiva = false;
        enCola = false;
        contadorDemo += 1;

        clearTimeout(timerDemo);
        clearTimeout(timerReset);

        if (botonSOS) {
            botonSOS.classList.remove("sos-activo");
            botonSOS.disabled = false;
            botonSOS.focus();
        }
        if (codigoCaso) codigoCaso.hidden = true;
        if (cancelarSOS) cancelarSOS.hidden = true;
        if (pinWrap) pinWrap.hidden = true;
        if (pinInput) pinInput.value = "";
        if (pinError) pinError.hidden = true;

        setEstadoDemo("Alerta finalizada con código discreto", "estado-cancelado");

        timerReset = setTimeout(() => {
            if (!alertaActiva) setEstadoDemo("Demostración lista", "estado-listo");
        }, 2600);
    }

    if (botonSOS) {
        botonSOS.addEventListener("click", iniciarDemoSOS);
    }

    if (cancelarSOS) {
        cancelarSOS.addEventListener("click", () => {
            if (!alertaActiva) return;
            if (pinWrap) {
                pinWrap.hidden = false;
                if (pinInput) {
                    pinInput.value = "";
                    pinInput.focus();
                }
            } else {
                finalizarCancelacionDemo();
            }
        });
    }

    function validarPinDemo() {
        if (!pinInput) return;
        const valor = pinInput.value.trim();
        if (valor === "1234") {
            finalizarCancelacionDemo();
        } else if (pinError) {
            pinError.textContent = "Código incorrecto. La alerta sigue activa (usa 1234 para la prueba).";
            pinError.hidden = false;
            pinInput.focus();
        }
    }

    if (pinBtn) pinBtn.addEventListener("click", validarPinDemo);
    if (pinInput) {
        pinInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                validarPinDemo();
            }
        });
    }

    if (sinConexion) {
        sinConexion.addEventListener("change", () => {
            if (alertaActiva && enCola && !sinConexion.checked) {
                setEstadoDemo("Conexión recuperada. Enviando alerta…", "estado-activo");
                timerDemo = setTimeout(() => {
                    if (alertaActiva) marcarAlertaEnviada();
                }, 1000);
            }
        });
    }

    /* ----------------------------------------------------------------------
       6. MAPA COLABORATIVO INTERACTIVO WEB (LEAFLET + OSM)
       Corrige D-01, D-02, D-06 y añade filtros reales por transporte y horario (HU-022)
    ---------------------------------------------------------------------- */
    const contenedorMapa = document.getElementById("mapaReal");
    const botonUbicacion = document.getElementById("ubicarme");
    const textoUbicacion = document.getElementById("ubicacionSeleccionada");
    const filtroTransporte = document.getElementById("filtroTransporte");
    const filtroHorario = document.getElementById("filtroHorario");
    const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltrosMapa");
    const estadoFiltrosMapa = document.getElementById("estadoFiltrosMapa");

    const zonasEjemplo = [
        {
            id: "naranjal",
            nombre: "Estación Naranjal (Metropolitano)",
            nivel: "Riesgo alto",
            simbolo: "▲",
            color: "#C82B42",
            pos: [-11.9818, -77.0588],
            transporte: "metropolitano",
            horarios: ["manana", "noche"],
            reportes: 18,
            tipos: "Tocamientos y roces en embarque",
            auxilio: "Módulo ATU y personal PNP en ingreso norte"
        },
        {
            id: "central",
            nombre: "Estación Central · Centro de Lima",
            nivel: "Riesgo medio",
            simbolo: "●",
            color: "#D97706",
            pos: [-12.0567, -77.0365],
            transporte: "metropolitano",
            horarios: ["manana", "tarde", "noche"],
            reportes: 11,
            tipos: "Acoso verbal e invasión de espacio personal",
            auxilio: "Comisaría Alfonso Ugarte (350 m) y orientadores ATU"
        },
        {
            id: "bayovar",
            nombre: "Estación Bayóvar (Línea 1 Metro)",
            nivel: "Riesgo alto",
            simbolo: "▲",
            color: "#C82B42",
            pos: [-11.9585, -76.9936],
            transporte: "metro",
            horarios: ["manana", "noche"],
            reportes: 15,
            tipos: "Roces en andén durante hora punta",
            auxilio: "Personal de seguridad Línea 1 y Módulo de Atención"
        },
        {
            id: "javier-prado",
            nombre: "Corredor Rojo · Av. Javier Prado",
            nivel: "Riesgo medio",
            simbolo: "●",
            color: "#D97706",
            pos: [-12.0908, -77.0226],
            transporte: "corredores",
            horarios: ["tarde", "noche"],
            reportes: 9,
            tipos: "Comentarios inapropiados en paraderos congestionados",
            auxilio: "Serenazgo San Isidro y módulo de orientación"
        },
        {
            id: "miraflores",
            nombre: "Estación Ricardo Palma · Miraflores",
            nivel: "Riesgo bajo",
            simbolo: "✓",
            color: "#1D7A56",
            pos: [-12.1190, -77.0291],
            transporte: "metropolitano",
            horarios: ["manana", "tarde"],
            reportes: 3,
            tipos: "Acoso expresivo aislado",
            auxilio: "Comisaría Miraflores y Serenazgo 24 h"
        },
        {
            id: "ate",
            nombre: "Paradero Ceres · Ate",
            nivel: "Sin datos",
            simbolo: "○",
            color: "#6E687C",
            pos: [-12.0260, -76.9170],
            transporte: "corredores",
            horarios: ["manana", "tarde", "noche"],
            reportes: 0,
            tipos: "Sin reportes suficientes registrados",
            auxilio: "Comisaría de Vitarte (600 m)",
            punteado: true
        }
    ];

    let mapa = null;
    let capaZonas = null;
    let marcadorSeleccionado = null;

    function renderizarZonasWeb() {
        if (!mapa || !capaZonas || typeof L === "undefined") return;

        capaZonas.clearLayers();

        const transSel = filtroTransporte ? filtroTransporte.value : "todos";
        const horaSel = filtroHorario ? filtroHorario.value : "todos";

        const filtradas = zonasEjemplo.filter((z) => {
            const okTrans = transSel === "todos" || z.transporte === transSel;
            const okHora = horaSel === "todos" || z.horarios.includes(horaSel);
            return okTrans && okHora;
        });

        filtradas.forEach((zona) => {
            const circulo = L.circle(zona.pos, {
                radius: 650,
                color: zona.color,
                fillColor: zona.color,
                fillOpacity: 0.25,
                weight: 2.5,
                dashArray: zona.punteado ? "6 6" : null
            });

            circulo.bindTooltip(`${zona.simbolo} ${zona.nivel}`, {
                permanent: true,
                direction: "center",
                className: "zona-etiqueta"
            });

            circulo.bindPopup(`
                <div style="font-family:Inter,sans-serif;max-width:230px;line-height:1.45">
                    <strong style="color:#2F1A52">${zona.nombre}</strong><br>
                    <span style="font-weight:700;color:${zona.color}">${zona.simbolo} ${zona.nivel}</span>
                    · ${zona.reportes} reporte(s) de ejemplo<br>
                    <small style="color:#5B5470"><strong>Situaciones:</strong> ${zona.tipos}</small><br>
                    <small style="color:#0F766E"><strong>Punto de auxilio:</strong> ${zona.auxilio}</small><br>
                    <em style="font-size:11px;color:#5B5470">Datos colaborativos referenciales; sin datos personales.</em>
                </div>
            `);

            circulo.on("click", () => {
                if (textoUbicacion) {
                    textoUbicacion.textContent =
                        `${zona.nombre} · ${zona.simbolo} ${zona.nivel} (${zona.reportes} reportes de ejemplo) · Auxilio: ${zona.auxilio}`;
                }
            });

            circulo.addTo(capaZonas);
        });

        if (estadoFiltrosMapa) {
            if (!filtradas.length) {
                estadoFiltrosMapa.textContent =
                    "No hay reportes de ejemplo para esa combinación. Prueba ampliar los filtros.";
            } else {
                estadoFiltrosMapa.textContent =
                    `Mostrando ${filtradas.length} de ${zonasEjemplo.length} zonas de ejemplo en Lima Metropolitana.`;
            }
        }
    }

    function seleccionarUbicacionWeb(lat, lng, descripcion) {
        if (!mapa || typeof L === "undefined") return;

        if (marcadorSeleccionado) {
            mapa.removeLayer(marcadorSeleccionado);
        }

        marcadorSeleccionado = L.marker([lat, lng], { alt: descripcion }).addTo(mapa);
        marcadorSeleccionado
            .bindPopup(
                `<strong>${descripcion}</strong><br>Lat: ${lat.toFixed(5)} · Lng: ${lng.toFixed(5)}`
            )
            .openPopup();

        if (textoUbicacion) {
            textoUbicacion.textContent =
                `${descripcion} · Latitud ${lat.toFixed(5)} · Longitud ${lng.toFixed(5)}`;
        }
    }

    function iniciarMapaWeb() {
        if (!contenedorMapa || typeof L === "undefined") return;
        if (mapa) {
            mapa.invalidateSize();
            return;
        }

        mapa = L.map("mapaReal", { scrollWheelZoom: false }).setView([-12.055, -77.035], 11);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19
        }).addTo(mapa);

        capaZonas = L.layerGroup().addTo(mapa);
        renderizarZonasWeb();

        mapa.on("click", (evento) => {
            seleccionarUbicacionWeb(
                evento.latlng.lat,
                evento.latlng.lng,
                "Ubicación seleccionada en el mapa"
            );
        });

        setTimeout(() => mapa.invalidateSize(), 200);
    }

    iniciarMapaWeb();

    if (filtroTransporte) filtroTransporte.addEventListener("change", renderizarZonasWeb);
    if (filtroHorario) filtroHorario.addEventListener("change", renderizarZonasWeb);
    if (btnLimpiarFiltros) {
        btnLimpiarFiltros.addEventListener("click", () => {
            if (filtroTransporte) filtroTransporte.value = "todos";
            if (filtroHorario) filtroHorario.value = "todos";
            renderizarZonasWeb();
        });
    }

    if (contenedorMapa && "IntersectionObserver" in window) {
        const obsMapa = new IntersectionObserver(
            (entradas) => {
                entradas.forEach((entrada) => {
                    if (entrada.isIntersecting && mapa) {
                        setTimeout(() => mapa.invalidateSize(), 120);
                    }
                });
            },
            { threshold: 0.1 }
        );
        obsMapa.observe(contenedorMapa);
    }

    if (botonUbicacion) {
        botonUbicacion.addEventListener("click", () => {
            if (!navigator.geolocation) {
                if (textoUbicacion) {
                    textoUbicacion.textContent = "Tu navegador no permite obtener la geolocalización.";
                }
                return;
            }

            botonUbicacion.disabled = true;
            botonUbicacion.textContent = "Buscando…";

            navigator.geolocation.getCurrentPosition(
                (posicion) => {
                    const { latitude: lat, longitude: lng } = posicion.coords;
                    if (mapa) {
                        mapa.setView([lat, lng], 15);
                        seleccionarUbicacionWeb(lat, lng, "Tu ubicación actual");
                    }
                    botonUbicacion.disabled = false;
                    botonUbicacion.textContent = "◎ Mi ubicación";
                },
                () => {
                    if (textoUbicacion) {
                        textoUbicacion.textContent =
                            "Permiso de ubicación no concedido. Puedes tocar cualquier punto del mapa manualmente.";
                    }
                    botonUbicacion.disabled = false;
                    botonUbicacion.textContent = "◎ Mi ubicación";
                },
                { enableHighAccuracy: true, timeout: 9000, maximumAge: 0 }
            );
        });
    }

    /* ----------------------------------------------------------------------
       7. AÑO AUTOMÁTICO EN PIE DE PÁGINA
    ---------------------------------------------------------------------- */
    const footerCopy = document.querySelector(".footer-final p");
    if (footerCopy) {
        footerCopy.textContent = `© ${new Date().getFullYear()} WarmiKallpa · AyniTech`;
    }
});
