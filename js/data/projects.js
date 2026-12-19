// Si un proyecto no tiene demo, se deja demo vacía (demo: '',) y el botón no se pinta.
const projects = [
  {
    title: 'Portfolio personal',
    description:
      'Portfolio personal con integración de APIs, dark mode y diseño responsive. Proyecto desarrollado con HTML5, CSS3 y JavaScript vanilla usando arquitectura modular.',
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
