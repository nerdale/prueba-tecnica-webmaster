/** Permite abrir y cerrar las preguntas frecuentes. */
export function initAccordion() {
    const buttons = document.querySelectorAll('.item button');

    /** Cambia el estado de la pregunta presionada. */
    function toggleAnswer(event) {
        const button = event.currentTarget;
        const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
        // aria-controls indica el id de la respuesta de este botón
        const answer = document.getElementById(button.getAttribute('aria-controls'));

        button.setAttribute('aria-expanded', shouldOpen);
        answer.hidden = !shouldOpen;
    }

    // Al ser botones, también funcionan con Enter y Espacio
    function listenToButton(button) {
        button.addEventListener('click', toggleAnswer);
    }

    buttons.forEach(listenToButton);
}