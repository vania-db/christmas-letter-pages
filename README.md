# 🎄 Noel Secret Letter (v1 — Static GitHub Pages)

Aplicación web estática desplegada en **GitHub Pages** que permite redactar una carta de Navidad personalizada, proteger su lectura mediante un código secreto y compartir un enlace único con animaciones y botones sorpresa.

Esta primera versión (**v1**) está diseñada para funcionar **sin servidor ni base de datos**, priorizando la rapidez de despliegue y la simplicidad, con una base técnica pensada para evolucionar en futuras versiones.

---

## ✨ Funcionalidades (v1 Estática)

* **Creación de cartas:** formulario para indicar destinatario, remitente, código secreto y mensaje.
* **Generación de enlace compartible:** codificación segura en UTF-8 (Base64 URL-safe) dentro del parámetro de consulta de la URL (`?d=...`).
* **Bloqueo por código:** pantalla de acceso antes de mostrar el contenido de la carta.
* **Animaciones y sorpresas:** efecto de nieve continua, lluvia de confeti y botón sorpresa interactivo.
* **Despliegue estático:** compatible al 100 % con GitHub Pages.

---

## 🛠️ Stack Técnico

* **HTML5** (estructura semántica de vistas de creación y lectura)
* **CSS3** (animaciones `@keyframes`, variables CSS, diseño responsive)
* **JavaScript (Vanilla JS)** (gestión de URLSearchParams, codificación/decodificación UTF-8, DOM y efectos visuales)
* **GitHub Pages** (alojamiento estático)

---

## 📁 Estructura del Proyecto

```text
noel-secret-letter/
├── index.html   # Interfaz para crear la carta o abrir una carta recibida
├── style.css    # Estilos navideños, nieve, tarjetas y animaciones
├── app.js       # Lógica de generación de enlace, validación de código y sorpresas
└── README.md    # Documentación del proyecto
