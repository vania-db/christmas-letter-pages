# 🎄 Noel Holo-Card (v1.1 — Static 3D GitHub Pages)

Aplicación web estática desplegada en **GitHub Pages** para redactar cartas de Navidad interactivas con estilo ilustrado y futurista, animaciones 3D automáticas, selector de emojis y apertura automática de la caja con moño tras validar un código secreto.

Diseñada como **v1 estática** (sin servidor ni base de datos) y preparada para evolucionar hacia persistencia multiusuario y funciones de pago en futuras versiones.

---

## ✨ Funcionalidades

* **Estilo ilustrado + futurista:** diseño de papel navideño con medallón de Papá Noel, bastones de caramelo y adornos inferiores combinado con rejilla y resplandor futuristas.
* **Animaciones 3D automáticas:** escenario con Three.js (anillo holográfico, adornos orbitando y nieve 3D) e inclinación/flotación automática continua sin necesidad de pulsar botones extra.
* **Selector de emojis:** inserción rápida de emojis navideños y afectivos directamente en el mensaje.
* **Código secreto y apertura automática del moño:** la carta se desbloquea con el código definido por el remitente y el moño/caja se abre de forma automática.
* **Seguridad en frontend estático:** política `Content-Security-Policy` restrictiva (`'self'`), `three.module.js` alojado localmente sin depender de CDNs externos, renderizado seguro con `.textContent` y validación estricta de campos y longitudes.

---

## 🛠️ Stack Técnico

* **HTML5** (estructura de vistas de creación y lectura + CSP)
* **CSS3** (animaciones 3D `@keyframes`, variables CSS, diseño responsive)
* **JavaScript (ES Modules + Three.js local)** (codificación/decodificación UTF-8 URL-safe, validación de datos, escena 3D)
* **GitHub Pages** (alojamiento estático)

---

## 📁 Arborescencia del Proyecto

```text
noel-holo-card/
├── index.html
├── style.css
├── app.js
├── three.module.js
└── README.md