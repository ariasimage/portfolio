// Si un proyecto no tiene demo, se deja demo vacía (demo: '',) y el botón no se pinta.
const projects = [
  {
    title: 'Portfolio personal',
    description:
      'Mi portfolio, desarrollado durante el bootcamp de The Bridge: modo oscuro persistente, widget del tiempo, cheatsheets, página de recursos y formulario de contacto.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'WeatherAPI'],
    github: 'https://github.com/ariasimage/portfolio',
    demo: '',
  },
  {
    title: 'Project Break I · Dashboard',
    description:
      'Dashboard personal con reloj en tiempo real, previsión del tiempo, generador de contraseñas, gestor de enlaces y fondos aleatorios.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'WeatherAPI', 'localStorage'],
    github: 'https://github.com/ariasimage/project-break-dashboard',
    demo: 'https://ariasimage.github.io/project-break-dashboard/',
  },
];

export default projects;
