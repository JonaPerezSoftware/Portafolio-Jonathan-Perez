# 🌌 Portafolio — Jonathan Abraham Pérez Chiquito

Portafolio personal de desarrollo web construido como sitio web estático con un diseño premium, modo oscuro/claro, animaciones fluidas y un campo de estrellas interactivo de fondo.

<p align="center">
  <img src="screenshots/hero-dark.png" alt="Vista principal del portafolio en modo oscuro" width="90%">
</p>

---

## 📋 Descripción

Sitio web tipo **Single Page Application** (SPA estática) que presenta mi perfil profesional, habilidades técnicas, proyectos destacados e información de contacto. Diseñado con un enfoque visual moderno que incluye:

- **Soporte bilingüe (Español / Inglés)** con cambio instantáneo de idioma, persistencia en `localStorage` y animaciones fluidas.
- **Modo oscuro y claro** con transición suave y persistencia en `localStorage`.
- **Campo de estrellas animado** en canvas como fondo inmersivo.
- **Animaciones de scroll** con Intersection Observer para revelación progresiva de secciones.
- **Filtros interactivos** tanto para habilidades (por categoría) como para proyectos (por tecnología).
- **Modal de detalles** para cada proyecto con galería de imágenes/video y descripción extendida bilingüe.
- **Formulario de contacto** con validación en tiempo real en ambos idiomas.
- **Diseño 100% responsivo** adaptado a desktop, tablet y móvil.

---

## 🛠️ Tecnologías

| Categoría | Tecnologías |
|-----------|-------------|
| **Estructura** | HTML5 semántico |
| **Estilos** | CSS3 vanilla (variables CSS, grid, flexbox, glassmorphism, gradientes) |
| **Lógica** | JavaScript ES6+ (clases, módulos, i18n, Intersection Observer, Canvas API) |
| **Diseño** | Sistema de diseño propio con tokens (colores, tipografía, espaciado, sombras) |
| **Tipografía** | [Inter](https://fonts.google.com/specimen/Inter), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Fira Code](https://fonts.google.com/specimen/Fira+Code) (Google Fonts) |
| **Iconos** | Emojis nativos Unicode |

> **Sin frameworks ni dependencias externas.** Todo el código es vanilla HTML, CSS y JavaScript.

---

## 📁 Estructura del Proyecto

```
portfolio/
├── index.html                 # Página principal
├── design-system.html         # Guía del sistema de diseño
├── README.md
├── assets/
│   └── images/                # Imágenes, videos y avatar
├── css/
│   ├── variables.css          # Tokens de diseño y modo claro/oscuro
│   ├── base.css               # Reset y estilos base
│   ├── layout.css             # Contenedor y estructura general
│   ├── components.css         # Botones, tarjetas, badges, modales, filtros
│   ├── sections.css           # Estilos por sección (hero, about, skills, projects, contact)
│   ├── animations.css         # Keyframes y transiciones
│   ├── responsive.css         # Media queries (1024px, 768px, 480px)
│   └── design-system.css      # Estilos exclusivos de la guía de diseño
├── js/
│   ├── main.js                # Controlador principal (inicialización)
│   ├── i18n.js                # Sistema de internacionalización y traducciones (ES / EN)
│   ├── stars.js               # Campo de estrellas en canvas
│   ├── theme.js               # Gestión del tema oscuro/claro
│   ├── navigation.js          # Navbar, scroll suave, menú móvil
│   ├── filters.js             # Filtros de proyectos y habilidades
│   ├── modal.js               # Modal de detalles de proyecto (imágenes y video)
│   ├── form.js                # Validación del formulario de contacto
│   └── animations.js          # Intersection Observer para animaciones de scroll
└── screenshots/               # Capturas de pantalla
```

---

## 🚀 Instrucciones de Visualización

### Opción 1: Link directo

Ingresa a este link: https://jonaperezsoftware.github.io/Portafolio-Jonathan-Perez/ 

### Opción 2: Servidor local con Python

```bash
# Clonar el repositorio
git clone https://github.com/JonaPerezSoftware/Portafolio-Jonathan-Perez.git
cd Portafolio-Jonathan-Perez

# Iniciar servidor local
python -m http.server 8080
```

Luego abrir en el navegador: **[http://localhost:8080](http://localhost:8080)**

### Opción 3: Servidor local con Node.js

```bash
# Instalar un servidor estático
npx -y serve .
```

### Opción 4: Abrir directamente

Simplemente abre el archivo `index.html` en tu navegador. Algunas funcionalidades como las fuentes de Google pueden requerir conexión a internet.

### Opción 5: Live Server (VS Code)

Si usas Visual Studio Code, instala la extensión **Live Server** y haz clic derecho sobre `index.html` → **"Open with Live Server"**.

---

## 📸 Capturas de Pantalla

### 🌑 Modo Oscuro — Hero

<p align="center">
  <img src="screenshots/hero-dark.png" alt="Sección Hero en modo oscuro" width="90%">
</p>

### 🌕 Modo Claro — Hero

<p align="center">
  <img src="screenshots/hero-light.png" alt="Sección Hero en modo claro" width="90%">
</p>

### 👤 Sobre Mí

<p align="center">
  <img src="screenshots/about.png" alt="Sección Sobre Mí" width="90%">
</p>

### 💡 Habilidades / Tech Stack

<p align="center">
  <img src="screenshots/skills.png" alt="Sección de Habilidades con filtros por categoría" width="90%">
</p>

### 🚀 Proyectos

<p align="center">
  <img src="screenshots/projects.png" alt="Sección de Proyectos con filtros por tecnología" width="90%">
</p>

### 📬 Contacto

<p align="center">
  <img src="screenshots/contact.png" alt="Sección de Contacto con formulario" width="90%">
</p>

---

## ✨ Características Destacadas

- 🌗 **Modo oscuro / claro** con transición animada y persistencia en localStorage
- ✨ **Campo de estrellas** interactivo animado en Canvas
- 🎯 **Filtros por categoría** en habilidades (Frontend, Backend, Bases de datos, IA & Data, Herramientas)
- 🔎 **Filtros por tecnología** en proyectos (Angular, Laravel, PHP, JavaScript, MySQL, SQL Server, HTML, CSS, Python, Deep Learning, CNN, C/C++, Machine Learning, Computer Vision)
- 📱 **Diseño responsivo y armonioso** adaptado a desktop, tablet y móvil
- 🖼️ **Galería de imágenes y video** fluida en el modal de detalles de proyecto
- 🔒 **Aviso de repositorio privado** para proyectos empresariales con código confidencial
- 📊 **Barras de nivel** animadas en las habilidades
- 🎨 **Glassmorphism** y efectos de gradiente cósmico
- ♿ **Accesibilidad** con roles ARIA, `aria-selected`, navegación por teclado

---

## 🗂️ Proyectos Incluidos

| Proyecto | Descripción | Tecnologías |
|---|---|---|
| **La Pequeña Zarahy** | Sitio web para negocio de ropa infantil | HTML, CSS, JavaScript |
| **Talento Humano — Primobanano** | Módulo de contratación empresarial (confidencial) | Angular, Laravel, PHP, MySQL, SQL Server |
| **Clasificador de Galaxias con CNN** | Comparativa de 4 arquitecturas Deep Learning sobre el dataset Galaxy Zoo | Python, TensorFlow/Keras, CNN |
| **Clasificador Inteligente ESP32-CAM** | IA embebida para clasificación de objetos escolares con control de actuadores | C/C++, Edge Impulse, Machine Learning, Computer Vision |

---

## 👤 Autor

**Jonathan Abraham Pérez Chiquito**

- 💼 Ingeniería en Software
- 📧 Contacto disponible en el portafolio
- 📱 WhatsApp: [0988 175 009](https://wa.me/593988175009)
- 🐙 GitHub: [@JonaPerezSoftware](https://github.com/JonaPerezSoftware)

---

## 📄 Licencia

Este proyecto es de uso personal y académico. Todos los derechos reservados © 2026 Jonathan Pérez.
