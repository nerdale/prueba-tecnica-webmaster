let timer;

export function fadeSwap(element, render) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    render();
    return;
  }

  function showNewContent() {
    render();
    element.classList.remove('out');
  }

  element.classList.add('out');
  clearTimeout(timer);
  timer = setTimeout(showNewContent, 150);
}