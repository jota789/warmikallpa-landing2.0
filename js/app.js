/*WARMIKALLPA — INTERACCIONES DE LA LANDING PAGE Y MAPA DE CALOR WEB*/

document.addEventListener("DOMContentLoaded", () => {
    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /*1. DESPLAZAMIENTO SUAVE ENTRE SECCIONES */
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

    /*2. ANIMACIONES DE APARICIÓN AL DESPLAZARSE */
    const elementosAnimados = document.querySelectorAll(
        ".tarjeta-funcion, .integrante, .mapa-texto, .mapa-real-contenedor, " +
        ".demo-texto, .demo-panel, .tarjeta-video"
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

    /* 3. EFECTO DE ONDA TÁCTIL EN BOTONES */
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

    /* 4. RESALTE DE SECCIÓN ACTIVA EN LA BARRA DE NAVEGACIÓN*/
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

    /*  5. DEMOSTRACIÓN DIRECTA DE ALERTA SOS (CON COLA OFFLINE Y PIN ) */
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
        }, 1100);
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
        }, 2500);
    }

    if (botonSOS) botonSOS.addEventListener("click", iniciarDemoSOS);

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
            pinError.textContent = "Código incorrecto. La alerta sigue activa (usa 1234).";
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
                }, 900);
            }
        });
    }

    /*  6. MAPA DE CALOR INTERACTIVO + RASTREADOR DE ZONAS (LEAFLET + OSM) */
    const contenedorMapa = document.getElementById("mapaReal");
    const botonUbicacion = document.getElementById("ubicarme");
    const textoUbicacion = document.getElementById("ubicacionSeleccionada");
    const filtroTransporte = document.getElementById("filtroTransporte");
    const filtroHorario = document.getElementById("filtroHorario");
    const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltrosMapa");
    const estadoFiltrosMapa = document.getElementById("estadoFiltrosMapa");
    const trackerBox = document.getElementById("webZoneTracker");

    const zonasCalor = [
        {
            id: "naranjal",
            nombreCorto: "Naranjal",
            nombre: "Estación Naranjal (Metropolitano)",
            nivel: "Calor alto",
            simbolo: "▲",
            colorHalo: "#FB7185",
            colorMedio: "#F43F5E",
            colorCentro: "#BE123C",
            pos: [-11.9818, -77.0588],
            radioBase: 1150,
            transporte: "metropolitano",
            horarios: ["manana", "noche"],
            reportes: 18,
            tipos: "Tocamientos y roces durante el embarque en hora punta",
            auxilio: "Módulo ATU y personal policial en el ingreso norte"
        },
        {
            id: "bayovar",
            nombreCorto: "Bayóvar",
            nombre: "Estación Bayóvar (Metro Línea 1)",
            nivel: "Calor alto",
            simbolo: "▲",
            colorHalo: "#FB7185",
            colorMedio: "#F43F5E",
            colorCentro: "#BE123C",
            pos: [-11.9585, -76.9936],
            radioBase: 1100,
            transporte: "metro",
            horarios: ["manana", "noche"],
            reportes: 15,
            tipos: "Roces no consentidos en andén con alta aglomeración",
            auxilio: "Seguridad de estación Línea 1 y Módulo de Atención"
        },
        {
            id: "central",
            nombreCorto: "Est. Central",
            nombre: "Estación Central · Centro de Lima",
            nivel: "Calor moderado",
            simbolo: "●",
            colorHalo: "#FDBA74",
            colorMedio: "#FB923C",
            colorCentro: "#C2410C",
            pos: [-12.0567, -77.0365],
            radioBase: 950,
            transporte: "metropolitano",
            horarios: ["manana", "tarde", "noche"],
            reportes: 11,
            tipos: "Acoso verbal e invasión del espacio personal en transbordos",
            auxilio: "Comisaría Alfonso Ugarte (350 m) y orientadores ATU"
        },
        {
            id: "javier-prado",
            nombreCorto: "Javier Prado",
            nombre: "Corredor Rojo · Av. Javier Prado",
            nivel: "Calor moderado",
            simbolo: "●",
            colorHalo: "#FDBA74",
            colorMedio: "#FB923C",
            colorCentro: "#C2410C",
            pos: [-12.0908, -77.0226],
            radioBase: 900,
            transporte: "corredores",
            horarios: ["tarde", "noche"],
            reportes: 9,
            tipos: "Comentarios inapropiados en paraderos de alta demanda",
            auxilio: "Serenazgo San Isidro y módulo de orientación"
        },
        {
            id: "miraflores",
            nombreCorto: "Miraflores",
            nombre: "Estación Ricardo Palma · Miraflores",
            nivel: "Calor bajo",
            simbolo: "✓",
            colorHalo: "#86EFAC",
            colorMedio: "#4ADE80",
            colorCentro: "#15803D",
            pos: [-12.1190, -77.0291],
            radioBase: 760,
            transporte: "metropolitano",
            horarios: ["manana", "tarde"],
            reportes: 3,
            tipos: "Acoso expresivo aislado en horarios pico",
            auxilio: "Comisaría Miraflores y Serenazgo 24 horas"
        },
        {
            id: "ate",
            nombreCorto: "Ceres · Ate",
            nombre: "Paradero Ceres · Ate",
            nivel: "Sin datos",
            simbolo: "○",
            colorHalo: "#CBD5E1",
            colorMedio: "#94A3B8",
            colorCentro: "#64748B",
            pos: [-12.0260, -76.9170],
            radioBase: 720,
            transporte: "corredores",
            horarios: ["manana", "tarde", "noche"],
            reportes: 0,
            tipos: "Aún no hay suficientes reportes en esta zona",
            auxilio: "Comisaría de Vitarte (600 m)",
            punteado: true
        }
    ];

    let mapa = null;
    let capaCalor = null;
    let marcadorSeleccionado = null;
    let zonaRastreadaId = null;
    const popupsPorId = {};

    function dibujarCapaCalor(zona) {
        const esSinDatos = Boolean(zona.punteado);

        if (!esSinDatos) {
            /* Halo exterior difuso del mapa de calor */
            L.circle(zona.pos, {
                radius: zona.radioBase,
                stroke: false,
                fillColor: zona.colorHalo,
                fillOpacity: 0.28,
                interactive: false
            }).addTo(capaCalor);

            /* Capa intermedia de intensidad térmica */
            L.circle(zona.pos, {
                radius: zona.radioBase * 0.64,
                stroke: false,
                fillColor: zona.colorMedio,
                fillOpacity: 0.42,
                interactive: false
            }).addTo(capaCalor);
        }

        /* Núcleo interactivo con etiqueta accesible */
        const nucleo = L.circle(zona.pos, {
            radius: esSinDatos ? zona.radioBase * 0.72 : zona.radioBase * 0.36,
            color: zona.colorCentro,
            fillColor: zona.colorCentro,
            fillOpacity: esSinDatos ? 0.2 : 0.62,
            weight: 2.5,
            dashArray: esSinDatos ? "6 6" : null
        }).addTo(capaCalor);

        nucleo.bindTooltip(`${zona.simbolo} ${zona.nombreCorto} · ${zona.nivel}`, {
            permanent: true,
            direction: "top",
            offset: [0, -8],
            className: "zona-etiqueta"
        });

        nucleo.bindPopup(`
            <div style="font-family:Inter,sans-serif;max-width:240px;line-height:1.45">
                <strong style="color:#2A164B;font-size:14px">${zona.nombre}</strong><br>
                <span style="font-weight:700;color:${zona.colorCentro}">${zona.simbolo} ${zona.nivel}</span>
                · ${zona.reportes} reporte(s)<br>
                <small style="color:#5A526E"><strong>Reportes frecuentes:</strong> ${zona.tipos}</small><br>
                <small style="color:#0E7C73"><strong>Punto de auxilio:</strong> ${zona.auxilio}</small>
            </div>
        `);

        nucleo.on("click", () => {
            zonaRastreadaId = zona.id;
            actualizarChipsRastreador();
            if (textoUbicacion) {
                textoUbicacion.textContent =
                    `${zona.nombre} · ${zona.simbolo} ${zona.nivel} (${zona.reportes} reportes) · Auxilio: ${zona.auxilio}`;
            }
        });

        popupsPorId[zona.id] = nucleo;
    }

    function actualizarChipsRastreador(listaVisible) {
        if (!trackerBox) return;
        const lista = listaVisible || zonasCalor;
        trackerBox.innerHTML = lista
            .map(
                (z) => `
                <button
                    type="button"
                    class="rastreador-btn ${zonaRastreadaId === z.id ? "is-active" : ""}"
                    data-track-zone="${z.id}"
                >
                    <span style="color:${zonaRastreadaId === z.id ? "#FFFFFF" : z.colorCentro}">${z.simbolo}</span>
                    <span>${z.nombreCorto}</span>
                </button>
            `
            )
            .join("");

        trackerBox.querySelectorAll("[data-track-zone]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const z = zonasCalor.find((item) => item.id === btn.dataset.trackZone);
                if (!z || !mapa) return;
                zonaRastreadaId = z.id;
                actualizarChipsRastreador(lista);
                mapa.flyTo(z.pos, 14, { duration: reducirMovimiento ? 0 : 0.85 });
                const layer = popupsPorId[z.id];
                if (layer) setTimeout(() => layer.openPopup(), 350);
                if (textoUbicacion) {
                    textoUbicacion.textContent =
                        `Rastreando ${z.nombre} · ${z.simbolo} ${z.nivel} (${z.reportes} reportes) · Auxilio: ${z.auxilio}`;
                }
            });
        });
    }

    function renderizarZonasWeb() {
        if (!mapa || !capaCalor || typeof L === "undefined") return;

        capaCalor.clearLayers();
        Object.keys(popupsPorId).forEach((k) => delete popupsPorId[k]);

        const transSel = filtroTransporte ? filtroTransporte.value : "todos";
        const horaSel = filtroHorario ? filtroHorario.value : "todos";

        const filtradas = zonasCalor.filter((z) => {
            const okTrans = transSel === "todos" || z.transporte === transSel;
            const okHora = horaSel === "todos" || z.horarios.includes(horaSel);
            return okTrans && okHora;
        });

        filtradas.forEach(dibujarCapaCalor);
        actualizarChipsRastreador(filtradas);

        if (estadoFiltrosMapa) {
            if (!filtradas.length) {
                estadoFiltrosMapa.textContent =
                    "No hay reportes para esa combinación. Prueba seleccionar otro horario o sistema.";
            } else {
                estadoFiltrosMapa.textContent =
                    `Mostrando ${filtradas.length} de ${zonasCalor.length} zonas en el mapa de calor.`;
            }
        }
    }

    function seleccionarUbicacionWeb(lat, lng, descripcion) {
        if (!mapa || typeof L === "undefined") return;

        if (marcadorSeleccionado) mapa.removeLayer(marcadorSeleccionado);
        marcadorSeleccionado = L.marker([lat, lng], { alt: descripcion }).addTo(mapa);
        marcadorSeleccionado
            .bindPopup(`<strong>${descripcion}</strong><br>Lat: ${lat.toFixed(5)} · Lng: ${lng.toFixed(5)}`)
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

        mapa = L.map("mapaReal", { scrollWheelZoom: false }).setView([-12.045, -77.025], 11);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19
        }).addTo(mapa);

        capaCalor = L.layerGroup().addTo(mapa);
        renderizarZonasWeb();

        mapa.on("click", (evento) => {
            seleccionarUbicacionWeb(
                evento.latlng.lat,
                evento.latlng.lng,
                "Paradero marcado en el mapa"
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
            zonaRastreadaId = null;
            renderizarZonasWeb();
            if (mapa) mapa.flyTo([-12.045, -77.025], 11, { duration: reducirMovimiento ? 0 : 0.7 });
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
                    textoUbicacion.textContent = "Tu navegador no permite obtener tu ubicación.";
                }
                return;
            }
            botonUbicacion.disabled = true;
            botonUbicacion.textContent = "Ubicando…";

            navigator.geolocation.getCurrentPosition(
                (posicion) => {
                    const { latitude: lat, longitude: lng } = posicion.coords;
                    if (mapa) {
                        mapa.flyTo([lat, lng], 15, { duration: reducirMovimiento ? 0 : 0.8 });
                        seleccionarUbicacionWeb(lat, lng, "Tu ubicación actual");
                    }
                    botonUbicacion.disabled = false;
                    botonUbicacion.textContent = "◎ Mi ubicación";
                },
                () => {
                    if (textoUbicacion) {
                        textoUbicacion.textContent =
                            "No se concedió el permiso de ubicación. Puedes tocar cualquier punto del mapa.";
                    }
                    botonUbicacion.disabled = false;
                    botonUbicacion.textContent = "◎ Mi ubicación";
                },
                { enableHighAccuracy: true, timeout: 9000, maximumAge: 0 }
            );
        });
    }
       /* 7. AÑO AUTOMÁTICO EN PIE DE PÁGINA*/
    const footerCopy = document.querySelector(".footer-final p");
    if (footerCopy) {
        footerCopy.textContent = `© ${new Date().getFullYear()} WarmiKallpa · AyniTech`;
    }
});
