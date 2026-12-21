const menu = () => {
  const hamburger = document.querySelector('.nav__hamburguer');
  const navLinks = document.querySelector('#nav-principal');

  if (hamburger && navLinks) {
    const closeMenu = () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Abrir menú');
    };

    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú' : 'Abrir menú',
      );
    });

    document.addEventListener('click', (e) => {
      const isLink = e.target.closest('.nav__links--li a');
      const isOutside =
        !navLinks.contains(e.target) && !hamburger.contains(e.target);

      if (isLink || isOutside) {
        closeMenu();
      }
    });

    // Cerrar el menú con la tecla Esc y devolver el foco al botón
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMenu();
        hamburger.focus();
      }
    });
  }
};

export default menu;
