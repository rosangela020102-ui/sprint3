# Rossy's Page 💕 | Sprint 3 - Proyecto Personal

¡Hola! Este es mi primer **proyecto web personal**, desarrollado como parte de mi camino de aprendizaje en el mundo de la tecnología y el desarrollo web. Es una página interactiva, dinámica y totalmente responsiva diseñada para dar a conocer mis intereses, habilidades y guías educativas de referencia.

---

## 🚀 Características del Proyecto

* **Diseño Semántico y Accesible:** Estructurado completamente con HTML5 semántico (`<header>`, `<main>`, `<section>`, `<footer>`).
* **Estilos Modernos y Flexibles:** Maquetación construida desde cero con CSS3 utilizando **Flexbox** (para el formulario y menús) y **Grid CSS** (para la sección de habilidades).
* **Modularización con JavaScript (ES6):** Organización del código basada en módulos (`import`/`export`) para separar los datos, las plantillas y la lógica.
* **Componentes Dinámicos:** Generación automática de elementos en el DOM (tarjetas de habilidades y guías) a partir de arrays de datos.
* **Modo Oscuro Integrado:** Selector de tema (Claro/Oscuro) que cambia los emojis dinámicamente y recuerda la preferencia del usuario mediante `localStorage`.
* **Diseño Adaptativo (Responsive):** Menú hamburguesa interactivo para móviles y reestructuración de layouts con Media Queries.

---

## 📁 Estructura del Proyecto

El proyecto está organizado de manera limpia y modular siguiendo las buenas prácticas de desarrollo:

```text
sprint3/
├── css/
│   ├── reset.css       # Limpieza de estilos por defecto del navegador
│   └── styles.css      # Variables globales, layouts, componentes y Media Queries
├── js/
│   ├── data/
│   │   ├── skills.js       # Array de objetos con información de habilidades
│   │   ├── cheatsheets.js  # Datos para las guías educativas
│   │   └── resources.js    # Datos de recursos útiles (fase experimental)
│   ├── templates/
│   │   └── template.js     # Plantillas inyectables de Header y Footer
│   ├── utils/
│   │   ├── darkMode.js     # Lógica del modo oscuro y localStorage
│   │   ├── menu.js         # Control del menú hamburguesa móvil
│   │   ├── skillsList.js   # Renderizado dinámico de habilidades
│   │   └── cheatsheetsList.js # Renderizado y enrutamiento seguro de guías
│   └── main.js         # Cerebro del proyecto (orquestador de módulos)
├── index.html          # Página principal (Home)
├── about.html          # Sección "Acerca de mí" y biografía
├── form.html           # Formulario de contacto adaptativo
├── cheatsheet-html.html # Guía de estudio HTML (física)
├── cheatsheet-css.html  # Guía de estudio CSS (física)
└── cheatsheet-js.html   # Guía de estudio JS (física)