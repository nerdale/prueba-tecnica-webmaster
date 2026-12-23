import { initHeader } from './ui/headerView.js';
import { createStore } from './state/store.js';
import { initCatalog } from './ui/catalogView.js';
import { initCart } from './ui/cartView.js';
import { initQuiz } from './ui/quizView.js';
import { initAccordion } from './ui/accordion.js';

//initHeader();

const topbar = document.querySelector('.topbar');
const closeButton = topbar.querySelector('button');

function closeTopbar() {
  topbar.hidden = true;
}

closeButton.addEventListener('click', closeTopbar);

async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
}

async function init() {
  initHeader();
  initCart();
  initAccordion();
  topbar.querySelector('button').addEventListener('click', closeTopbar);

  try {
    const catalog = await loadJSON('data/products.json');
    initCatalog(catalog, createStore({ filter: 'todos', limit: 4 }));

    const quiz = await loadJSON('data/quiz.json');
    initQuiz(quiz, catalog.products, createStore({ step: 0, answers: [] }));
  } catch (error) {
    console.error(error);
    document.querySelector('.grid').innerHTML = '<li>No pudimos cargar los productos.</li>';
  }
}

init();