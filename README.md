# 🎄 Christmas letter pages (v1.3 — Static 3D GitHub Pages)

Aplicación web estática (HTML, CSS y JavaScript modular con Three.js) para crear, sellar con código secreto y abrir cartas de Navidad interactivas con animación 3D, soporte multiidioma (`ES`, `FR`, `EN`), vista previa de PDF sin emojis decorativos y exportación a PDF/impresión.
Diseñada como **v3 estática** (sin servidor ni base de datos propia) y concebida para escalar hacia gestión multiusuario y funciones de pago en futuras versiones.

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

## Características principales

- **Barra de navegación fija en todas las vistas:** logo de **Noel Holo-Card** en la esquina superior izquierda y accesos rápidos a **Menú principal**, **Crear carta** y **Tengo un código**.
- **Estética navideña 3D:** fondo rojo festivo, nieve en tiempo real, decoración flotante con Three.js y medallón de Santa Claus 3D (`assets/3d/santa-3d.png`) con respaldo automático sin eventos inline (compatible con CSP `script-src 'self'`).
- **Multiidioma (`ES` / `FR` / `EN`):** español por defecto con selector `Traduction` y plantillas de inspiración.
- **Editor con historial:** inserción de emojis navideños, contador de caracteres, borrador en `sessionStorage`, plantillas y deshacer/rehacer (`↩` / `↪`, `Ctrl+Z` / `Ctrl+Y`).
- **Enlaces sellados y modo demo:** codificación en URL (`?d=`), sello SHA-256 truncado, apertura automática del moño, escritura progresiva y carta de demostración (`?demo=1`, código `NOEL26`).
- **PDF limpio y botones de alta sensibilidad:** pausa la inclinación 3D al interactuar para facilitar el clic en **Vista previa PDF** y **Guardar en PDF / Imprimir**, sin guirnaldas de emojis alrededor de la carta impresa.

---
## Documentación
- [Cahier des charges (ES / FR)](./docs/cahier-des-charges-christmas-letter.html)

---

## 📁 Arborescencia del Proyecto

```text
christmas-letter-pages/
├── .github/
│   └── workflows/
│       └── update-metrics.yml
├── assets/
│   ├── 3d/
│   │   ├── boot-3d.png
│   │   ├── cookie-3d.png
│   │   ├── hat-3d.png
│   │   ├── ornament-3d.png
│   │   ├── reindeer-3d.png
│   │   └── santa-3d.png
│   └── audio/
├── data/
│   └── metrics.json
├── docs/
│   └── cahier-des-charges-christmas-letter.html
├── index.html
├── style.css
├── app.js
├── three.module.js
└── README.md
