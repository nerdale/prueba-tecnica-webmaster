// muestra "agregado" al presionar un botón de compra y añadir un producto
export function initCart() {
  function handleAddClick(event) {
    const button = event.target.closest('[data-add]');
    if (!button) return;

    function restoreLabel() {
      button.textContent = button.dataset.label || '🛒 Agregar';
    }

    button.textContent = '✓ Agregado';
    setTimeout(restoreLabel, 1500);
  }

  document.addEventListener('click', handleAddClick);
}