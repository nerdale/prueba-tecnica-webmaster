export function formatMoney(amount) {
  return '$' + amount.toLocaleString('es-CL');
}

export function productImage(product) {
  return `assets/img/productos/${product.img}.webp`;
}

export function priceTemplate(product) {
  const oldPrice = product.old ? `<s>${formatMoney(product.old)}</s>` : '';
  const discount = product.off ? `<em>-${product.off}%</em>` : '';
  return `<div class="price">${oldPrice}<span><b>${formatMoney(product.price)}</b>${discount}</span></div>`;
}

export function productTemplate(product, position) {
  let badge = '';
  if (!product.stock) badge = '<span>Agotado</span>';
  else if (product.isNew) badge = '<span>Nuevo</span>';

  return `<li class="product ${product.stock ? '' : 'soldout'}" style="animation-delay:${(position % 4) * 60}ms">
    <div class="tag">${product.off ? 'Oferta' : ''}</div>
    <div class="media"><img src="${productImage(product)}" alt="${product.name}" loading="lazy">${badge}</div>
    <div class="info">
      <small>${product.brand}</small>
      <h3 title="${product.name}">${product.name}</h3>
      <span class="delivery">🚚 Despacho &nbsp; 🏪 Retiro</span>
      ${priceTemplate(product)}
      <button class="btn solid" data-add="${product.id}" ${product.stock ? '' : 'disabled'}>${product.stock ? '🛒 Agregar' : 'Sin stock'}</button>
    </div>
  </li>`;
}