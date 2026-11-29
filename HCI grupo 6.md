
# WarmiKallpa — Tu seguridad, tu decisión

Plataforma web y prototipo funcional interactivo orientado a la prevención del acoso sexual en el transporte público de Lima Metropolitana (Metropolitano, Metro de Lima y corredores complementarios), desarrollado por el equipo **AyniTech** para el curso **1ASI0784 HCI for UX Design** de la **Universidad Peruana de Ciencias Aplicadas (UPC)**[cite: 2].

> **Aviso académico y de privacidad:** Este proyecto corresponde a un prototipo funcional con fines académicos y de validación de usabilidad[cite: 1, 2]. Las alertas, mensajes, viajes compartidos y reportes se gestionan localmente en el navegador sin enviar información a servidores externos ni contactar a servicios reales de emergencia[cite: 1, 2]. No sustituye los canales oficiales ni constituye asesoría legal[cite: 3].

---

## Características principales

* **Alerta silenciosa y simulación SOS:** Activación discreta en un toque, simulación de envío sin conexión (cola offline) y cancelación protegida mediante código PIN (`1234`)[cite: 2].
* **Prototipo interactivo multi-rol (S1 y S2):** Permite alternar entre **Usuaria Principal (S1)** y **Usuario de Confianza (S2)** para probar flujos de alerta, sincronización de ubicación, mensajes, permisos y modo discreto[cite: 1, 2].
* **Mapa colaborativo de Lima Metropolitana:** Visualización interactiva con **Leaflet** y filtros por sistema de transporte y franja horaria, combinando color, íconos y texto accesible[cite: 2].
* **Videos y recursos oficiales:** Material audiovisual de prevención y marco legal (ATU, Poder Judicial, Calandria) y guía rápida con canales institucionales vigentes en el Perú (PNP 105, Línea 100 / MIMP, ATU y Ministerio Público)[cite: 2, 3].

---

## Estructura del proyecto

* `index.html`: Landing page principal, app móvil interactiva (S1/S2), mapa colaborativo con Leaflet, videos informativos, flujo de uso, simulador de alerta SOS y presentación del equipo[cite: 2].
* `recursos.html`: Guía rápida ante situaciones de riesgo y directorio de canales oficiales de atención y denuncia[cite: 3].
* `confirmacion.html`: Pantalla de confirmación tras completar recorridos de demostración y validación de usabilidad[cite: 1].
* `css/estilos.css`: Hoja de estilos principal y diseño adaptable.
* `js/`: Scripts modulares (`menu.js`, `app.js`, `prototipo.js`) para navegación, mapa, simulación de alertas y estado local de la app[cite: 1, 2].
* `iconos/` y `imagenes/`: Logotipos, mockups, iconografía SVG y fotografías del equipo[cite: 1, 2].

---

## Guía rápida para pruebas de usabilidad

* **Usuaria Principal (S1):** `marilyn@warmikallpa.pe` / `Warmi2026!` (o mediante acceso rápido)[cite: 2].
* **Usuario de Confianza (S2):** `jurgen@warmikallpa.pe` / `Confianza2026!` (o mediante acceso rápido)[cite: 2].
* **PIN de cancelación:** `1234`[cite: 2].
* **Código de invitación S2:** `WK-INV-2026`[cite: 2].

---

## Ejecución local y despliegue

1. Clona o descarga el repositorio en tu equipo.
2. Abre `index.html` directamente en tu navegador o sirve la carpeta con un servidor local (por ejemplo, *Live Server* en VS Code) para evitar restricciones de carga de recursos.
3. Compatible con despliegue estático en plataformas como **GitHub Pages**.

---

## Equipo AyniTech (UPC)

* **Luciana Andrea Cerreño Ronceros** — Liderazgo y Coordinación (Ingeniería de Sistemas de Información)[cite: 2]
* **Shaell Andy Gutierrez Chancha** — Accesibilidad y Análisis UX (Ingeniería de Sistemas de Información)[cite: 2]
* **Kevin Abel Granthon Bonilla** — Requerimientos y Validación (Ingeniería de Software)[cite: 2]
* **Joaquín Leonardo Martinez Talavera** — Arquitectura y Despliegue (Ingeniería de Sistemas de Información)[cite: 2]
* **Josué Artemio Romero Ayala** — Product UX/UI e Implementación (Ingeniería de Software)[cite: 2]

---

© 2026 WarmiKallpa · AyniTech — Proyecto académico · UPC[cite: 2].
