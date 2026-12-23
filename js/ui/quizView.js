import { priceTemplate, productImage } from './template.js';

export function initQuiz(quiz, products, store) {
  const card = document.querySelector('#quiz-card');
  const totalSteps = quiz.steps.length;

  // producto según tipo de piel y zona
  function recommendProduct(answers) {
    const skin = answers[0];
    const zone = answers[2];
    const productId = zone === 'Rostro' ? quiz.faceBySkin[skin] : quiz.bodyProduct;

    function hasId(product) {
      return product.id === productId;
    }

    return products.find(hasId);
  }

  // template html botón respuesta
  function optionTemplate(option, selectedAnswer) {
    return `<button data-value="${option.value}" aria-pressed="${selectedAnswer === option.value}">
      <i><img src="assets/img/iconos/quiz/${option.icon}.svg" alt=""></i>
      <span><b>${option.value}</b>${option.text}</span>
    </button>`;
  }

  // template html pregunta y barra progreso
  function questionTemplate(stepNumber, selectedAnswer) {
    const question = quiz.steps[stepNumber];
    const progress = (stepNumber / totalSteps) * 100;
    const isLastStep = stepNumber === totalSteps - 1;

    function createOption(option) {
      return optionTemplate(option, selectedAnswer);
    }

    return `<div class="progress" role="progressbar" aria-label="Progreso" aria-valuenow="${stepNumber}" aria-valuemax="${totalSteps}"><i style="width:${progress}%"></i></div>
      <div class="step">
        <small>Pregunta ${stepNumber + 1} de ${totalSteps}</small>
        <h2 tabindex="-1">${question.title}</h2>
        <p>${question.help}</p>
        <div class="options">${question.options.map(createOption).join('')}</div>
      </div>
      <div class="quiz-nav">
        <button class="btn quiz-back" data-back ${stepNumber === 0 ? 'disabled' : ''}>‹ Volver</button>
        <button class="btn solid" data-next ${selectedAnswer ? '' : 'disabled'}>${isLastStep ? 'Ver mi resultado' : 'Siguiente'} →</button>
      </div>`;
  }

  // template html resultado del quiz
  function resultTemplate(answers) {
    const product = recommendProduct(answers);
    const [skin, activity, zone] = answers;

    return `<div class="sheet">
        <small>TU RESULTADO</small>
        <h2 tabindex="-1">Te recomendamos este protector</h2>
        <div class="chips"><span>Piel ${skin.toLowerCase()}</span><span>${quiz.uses[activity]}</span><span>${zone}</span></div>
        <div class="reco">
          <img src="${productImage(product)}" alt="">
          <div>
            <small>${product.brand}</small>
            <p>${product.name}</p>
            ${priceTemplate(product)}
            <button class="btn solid" data-add="${product.id}" data-label="Agregar al carro">Agregar al carro</button>
          </div>
        </div>
        <button class="link" data-reset>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          Volver a empezar
        </button>
      </div>`;
  }

  // render proegunta o resultado
  function render() {
    const { step, answers } = store.get();
    const isFinished = step === totalSteps;
    card.classList.toggle('done', isFinished);
    card.innerHTML = isFinished ? resultTemplate(answers) : questionTemplate(step, answers[step]);
  }

  // guardar respuesta
  function selectAnswer(selectedButton) {
    const { step, answers } = store.get();
    const newAnswers = [...answers];
    newAnswers[step] = selectedButton.dataset.value;
    store.set({ answers: newAnswers });

    function markButton(button) {
      button.setAttribute('aria-pressed', button === selectedButton);
    }

    card.querySelectorAll('[data-value]').forEach(markButton);
    card.querySelector('[data-next]').disabled = false;
  }

  function goToStep(step) {
    store.set({ step });
    render();
    card.querySelector('h2').focus({ preventScroll: true });
    if (window.matchMedia('(max-width: 600px)').matches) card.scrollIntoView({ block: 'start' });
  }

  // evento boton de las tarjetas
  function handleClick(event) {
    const button = event.target.closest('button');
    if (!button || button.dataset.add) return;

    const { step } = store.get();

    if (button.dataset.value) selectAnswer(button);
    else if ('next' in button.dataset) goToStep(step + 1);
    else if ('back' in button.dataset) goToStep(step - 1);
    else if ('reset' in button.dataset) {
      store.set({ answers: [] });
      goToStep(0);
    }
  }

  card.addEventListener('click', handleClick);
  render();
}