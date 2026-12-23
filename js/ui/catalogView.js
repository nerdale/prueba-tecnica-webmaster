import { productTemplate } from './template.js';
import { fadeSwap } from './motion.js';

export function initCatalog(catalog, store) {
  const filterBar = document.querySelector('.filters');
  const grid = document.querySelector('.grid');
  const moreButton = document.querySelector('#more');
  const pager = document.querySelector('.pager');
  const mobile = window.matchMedia('(max-width: 600px)');

  function filterProducts(category) {
    function belongsToCategory(product) {
      return category === 'todos' || product.cats.includes(category);
    }
    return catalog.products.filter(belongsToCategory);
  }

  function filterTemplate([category, label]) {
    return `<button data-filter="${category}">${label}<span>${filterProducts(category).length}</span></button>`;
  }

  // muestra prodctos disponibles primero y los sin stock al final
  function sortByStock(firstProduct, secondProduct) {
    return secondProduct.stock - firstProduct.stock;
  }

  function cardStep() {
    return grid.firstElementChild.offsetWidth + 12;
  }

  function updatePager() {
    const total = grid.children.length;
    const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 4;
    const position = atEnd ? total : Math.round(grid.scrollLeft / cardStep()) + 1;
    pager.querySelector('span').textContent = `${position} de ${total}`;
    pager.firstElementChild.disabled = grid.scrollLeft < 4;
    pager.lastElementChild.disabled = atEnd;
  }

  function render() {
    const { filter, limit } = store.get();
    const matches = filterProducts(filter);
    const visible = mobile.matches ? [...matches].sort(sortByStock) : matches.slice(0, limit);

    function markActiveFilter(button) {
      button.setAttribute('aria-pressed', button.dataset.filter === filter);
    }

    filterBar.querySelectorAll('button').forEach(markActiveFilter);
    grid.innerHTML = visible.map(productTemplate).join('');
    moreButton.hidden = mobile.matches || matches.length <= limit;
    requestAnimationFrame(updatePager);
  }

  function renderFromStart() {
    render();
    grid.scrollLeft = 0;
  }

  function handleStateChange(state, previousState) {
    if (state.filter !== previousState.filter) fadeSwap(grid, renderFromStart);
    else render();
  }

  function handleFilterClick(event) {
    const button = event.target.closest('button');
    if (button) store.set({ filter: button.dataset.filter, limit: 4 });
  }

  function handlePagerClick(event) {
    const button = event.target.closest('button');
    if (button) grid.scrollBy({ left: button.dataset.dir * cardStep(), behavior: 'smooth' });
  }

  function showMore() {
    store.set({ limit: store.get().limit + 4 });
  }

  filterBar.innerHTML = Object.entries(catalog.filters).map(filterTemplate).join('');
  filterBar.addEventListener('click', handleFilterClick);
  pager.addEventListener('click', handlePagerClick);
  moreButton.addEventListener('click', showMore);
  grid.addEventListener('scroll', updatePager, { passive: true });
  mobile.addEventListener('change', render);
  store.subscribe(handleStateChange);
  render();
}