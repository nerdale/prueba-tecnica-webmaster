// animación acordión
export function initAccordion() {
    const buttons = document.querySelectorAll('.item button');

    function toggleAnswer(event) {
        const button = event.currentTarget;
        const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
        const answer = document.getElementById(button.getAttribute('aria-controls'));

        button.setAttribute('aria-expanded', shouldOpen);
        answer.hidden = !shouldOpen;
    }

    // evento para enter y espacio
    function listenToButton(button) {
        button.addEventListener('click', toggleAnswer);
    }

    buttons.forEach(listenToButton);
}