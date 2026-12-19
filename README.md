# Portfolio · Javier Arias

Portfolio personal desarrollado durante el bootcamp **Full Stack de The Bridge** (Módulo 1, Sprints 1 a 6). Está hecho con HTML, CSS y JavaScript vanilla, sin frameworks ni librerías.

🔗 **Web publicada:** https://ariasimage.github.io/portfolio/
📁 **Repositorio:** https://github.com/ariasimage/portfolio

---

## Páginas

| Página | Contenido |
| --- | --- |
| `index.html` | Home: hero, sección About, Skills, Projects y Cheatsheets |
| `about.html` | Biografía, experiencia, educación y valores personales |
| `contacto.html` | Formulario de contacto conectado a FormSubmit |
| `recursos.html` | Recursos de aprendizaje organizados por pestañas |
| `cheatsheet-html.html` | Guía rápida de HTML5 |
| `cheatsheet-css.html` | Guía rápida de CSS3 |
| `cheatsheet-js.html` | Guía rápida de JavaScript |

---

## Funcionalidades

- **Header y footer reutilizables:** se generan con JavaScript desde `js/templates/template.js` y se inyectan en todas las páginas.
- **Menú hamburguesa:** menú lateral que se abre desde la derecha en móvil y tablet. A partir de 1024 px pasa a menú horizontal.
- **Modo oscuro persistente:** botón en el header que oscurece toda la web. La preferencia se guarda en `localStorage` (clave `theme`), así que se mantiene al cambiar de página o volver otro día.
- **Widget del tiempo:** muestra en el header la temperatura, el icono y la ciudad del usuario. Usa la geolocalización del navegador y la API de [WeatherAPI.com](https://www.weatherapi.com/) con `fetch` y `async/await`. Si el usuario no da permiso de ubicación, el widget no se muestra y la web sigue funcionando.
- **Skills dinámicas:** las tarjetas de tecnologías se pintan desde `js/data/skills.js`.
- **Proyectos dinámicos:** las tarjetas de proyectos se pintan desde `js/data/projects.js`. El botón "Demo en vivo" solo aparece si el proyecto tiene demo.
- **Cheatsheets:** tres guías de referencia con navegación sticky entre secciones.
- **Recursos con pestañas:** generados desde `js/data/resources.js`.
- **Formulario de contacto:** envía los mensajes por email con [FormSubmit](https://formsubmit.co/), sin backend propio. Incluye:
  - un aviso de "Mensaje enviado" al volver a la página;
  - un campo trampa (`_honey`) contra bots.
- **Responsive:** diseño mobile first, con media queries `min-width` (768, 1024 y 1240 px).

---

## Tecnologías

- **HTML5** semántico y accesible (`aria-*`, `alt`, `label`).
- **CSS3** con variables (custom properties), Flexbox, nomenclatura BEM y enfoque mobile first.
- **JavaScript (ES6+)** con módulos (`import` / `export`), manipulación del DOM, `fetch`, `async/await`, `localStorage` y la API de geolocalización.
- **APIs externas:** WeatherAPI.com y FormSubmit.
- **Git y GitHub**, con publicación en GitHub Pages.

---

## Estructura del proyecto

```
portfolio/
├── index.html
├── about.html
├── contacto.html
├── recursos.html
├── cheatsheet-html.html
├── cheatsheet-css.html
├── cheatsheet-js.html
├── assets/
│   └── img/                  # Iconos SVG de las skills
├── css/
│   ├── reset.css
│   └── styles.css            # Estilos generales; media queries agrupadas al final
└── js/
    ├── main.js               # Punto de entrada: carga templates e inicializa todo
    ├── data/
    │   ├── cheatsheets.js
    │   ├── projects.js
    │   ├── resources.js
    │   └── skills.js
    ├── templates/
    │   └── template.js       # Header y footer
    └── utils/
        ├── cheatsheetsList.js
        ├── darkMode.js
        ├── formMessage.js
        ├── menu.js
        ├── projectsList.js
        ├── resourcesGenerator.js
        ├── skillsList.js
        └── weather.js
```

---

## Evolución por sprints

| Sprint | Feature |
| --- | --- |
| 1 a 3 | Maquetación con HTML y CSS: home, página de contacto y página About |
| 4 | Dinamismo con JavaScript: módulos ES6, header y footer con templates, menú hamburguesa, modo oscuro y sección Skills |
| 5 | Contenido: cheatsheets de HTML, CSS y JS, sección de cheatsheets en la home, página de recursos con pestañas y modo oscuro persistente con `localStorage` |
| 6 | Widget del tiempo con WeatherAPI, formulario con FormSubmit, sección Projects y menú lateral optimizado |

---

## Cómo verlo en local

El proyecto usa módulos de JavaScript (`type="module"`), así que **no funciona abriendo los HTML con doble clic** (`file://`). Hay que servirlo con un servidor local, por ejemplo con la extensión **Live Server** de VS Code:

1. Clona el repositorio:
   ```bash
   git clone https://github.com/ariasimage/portfolio.git
   ```
2. Abre la carpeta en VS Code.
3. Haz clic derecho en `index.html` → **Open with Live Server**.

---

## Autor

**Javier Arias** · Frontend developer y diseñador web

- GitHub: [@ariasimage](https://github.com/ariasimage)
- LinkedIn: [javier-arias-frontend](https://www.linkedin.com/in/javier-arias-frontend/)
