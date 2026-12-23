export function initHeader() {

  // elementos del HTML que usa el header
  const bar = document.querySelector('.header-bar');
  const links = Array.from(bar.querySelectorAll('nav a'));
  const menu = bar.querySelector('.menu');

  // menú
  function setMenu(open) {
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? '✕ Cerrar' : '☰ Menú';
  }

  function isOpen() {
    return menu.getAttribute('aria-expanded') === 'true';
  }

  function toggleMenu() {
    setMenu(!isOpen());
    //console.log('toggle', isOpen());
  }

  function closeMenu() {
    setMenu(false);
  }

  function handleKeydown(event) {
    if (event.key === 'Escape' && isOpen()) {
      closeMenu();
      menu.focus();
    }
  }

  // cierra menú 
  function listenToLink(link) {
    link.addEventListener('click', closeMenu);
  }
  
  bar.classList.add('js');
  function hasReachedSection(link) {
    // link.hash es el destino del enlace
    const section = document.querySelector(link.hash);
    // evita un error si la sección no existe
    return section?.getBoundingClientRect().top <= window.innerHeight * 0.4;
  }


  // header
  function onScroll() {
    const hero = document.querySelector('.hero-bg');
    bar.classList.toggle('compact', hero?.getBoundingClientRect().bottom <= bar.offsetHeight);

    const currentLink = links.filter(hasReachedSection).pop();

    function markCurrentLink(link) {
      if (link === currentLink) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }

    links.forEach(markCurrentLink);
  }



  // eventos
  menu.addEventListener('click', toggleMenu);
  links.forEach(listenToLink);
  window.addEventListener('keydown', handleKeydown);
  window.addEventListener('scroll', onScroll, { passive: true });

  onScroll();
}