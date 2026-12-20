# 🎄 Christmas letter pages (v1.2 — Static 3D GitHub Pages)

Aplicación web estática desplegada en **GitHub Pages** para redactar cartas navideñas profundas con emojis, protección por código secreto, apertura automática de caja con moño, animaciones 3D automáticas, música de fondo, exportación a PDF/impresión y métricas acumuladas en el repositorio.

Diseñada como **v1 estática** (sin servidor ni base de datos propia) y concebida para escalar hacia gestión multiusuario y funciones de pago en futuras versiones.

---

## ✨ Funcionalidades

* **Estética ilustrada + futurista:** papel navideño con medallón de Papá Noel, bastones de caramelo y adornos inferiores combinado con rejilla y resplandor futuristas.
* **Animaciones 3D automáticas:** escenario con Three.js local e inclinación/flotación automática continua sin necesidad de pulsar botones extra para animar.
* **Cartas profundas (hasta 6 000 caracteres):** contador en tiempo real, plantillas iniciales, borrador en `sessionStorage`, atajo `Ctrl/Cmd + Enter` y aviso si el enlace supera los 2 500 caracteres.
* **Sello SHA-256 y escritura progresiva:** firma corta verificable con Web Crypto API y revelación progresiva del texto (con opción de completar al instante tocando la carta).
* **Caja con moño automática, música y PDF/impresión:** al validar el código secreto se abre el moño automáticamente, se activa la música de fondo y aparece el aviso *"No olvides guardar esta carta, después se borrará"* junto al botón para guardar en PDF o imprimir.
* **Compartir enlace:** botones **Copiar** y **Enviar enlace** (uso de Web Share API cuando está disponible o `mailto:` como respaldo).
* **Métricas acumuladas en GitHub:** lectura de `data/metrics.json` y actualización vía GitHub Actions (`.github/workflows/update-metrics.yml`) sin exponer tokens en el frontend.
* **Seguridad estática:** política `Content-Security-Policy` (`'self'`), `three.module.js` local, renderizado seguro mediante `.textContent` y validación estricta de tipos y longitudes.

---

## 📁 Arborescencia del Proyecto

```text
noel-holo-card/
├── .github/
│   └── workflows/
│       └── update-metrics.yml
├── data/
│   └── metrics.json
├── index.html
├── style.css
├── app.js
├── three.module.js
└── README.md
