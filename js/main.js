import { initHeader } from './ui/headerView.js';

initHeader();

const topbar = document.querySelector('.topbar');
const closeButton = topbar.querySelector('button');

function closeTopbar() {
  topbar.hidden = true;
}

closeButton.addEventListener('click', closeTopbar);