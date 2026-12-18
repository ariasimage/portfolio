import projectsData from '../data/projects.js';

const projectsList = () => {
  const projectsContainer = document.getElementById('projects-list');
  if (!projectsContainer) return;

  const projectsHTML = projectsData
    .map((project) => {
      // El botón de demo solo se pinta si el proyecto tiene demo
      let demoButton = '';
      if (project.demo) {
        demoButton = `
          <a
            class="project-card__btn project-card__btn--solid"
            href="${project.demo}"
            target="_blank"
            rel="noopener noreferrer"
            >Demo en vivo</a
          >
        `;
      }

      return `
        <article class="project-card">
          <div class="project-card__body">
            <h3 class="project-card__title">${project.title}</h3>
            <p class="project-card__description">${project.description}</p>
            <ul class="project-card__tags">
              ${project.tags.map((tag) => `<li>${tag}</li>`).join('')}
            </ul>
          </div>
          <div class="project-card__actions">
            <a
              class="project-card__btn"
              href="${project.github}"
              target="_blank"
              rel="noopener noreferrer"
              >Ver en GitHub</a
            >
            ${demoButton}
          </div>
        </article>
      `;
    })
    .join('');

  projectsContainer.innerHTML = projectsHTML;
};

export default projectsList;
