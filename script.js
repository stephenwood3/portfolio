/*
 * script.js
 *
 * This file provides basic interactivity for the Professional Experience
 * Portfolio. It enables toggling of artefact visibility while maintaining
 * accessibility through ARIA attributes. The script waits for the DOM to
 * be fully loaded before attaching event listeners.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Find all buttons that control artefact visibility
    const toggleButtons = document.querySelectorAll('.toggle-artefact');
    toggleButtons.forEach((button, index) => {
        const artefactContainer = button.nextElementSibling;
        if (!artefactContainer) return;

        // Generate a unique ID for the controlled container
        const uniqueId = `artefact-${index}`;
        artefactContainer.setAttribute('id', uniqueId);
        artefactContainer.setAttribute('aria-hidden', 'true');
        button.setAttribute('aria-controls', uniqueId);
        button.setAttribute('aria-expanded', 'false');

        button.addEventListener('click', () => {
            const expanded = button.getAttribute('aria-expanded') === 'true';
            // Toggle the hidden state
            artefactContainer.hidden = expanded;
            artefactContainer.setAttribute('aria-hidden', expanded ? 'true' : 'false');
            button.setAttribute('aria-expanded', (!expanded).toString());
        });
    });

    // Smooth scroll to the standards section when the CTA button is clicked.
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (event) => {
            const targetSection = document.getElementById('standards');
            if (targetSection) {
                event.preventDefault();
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});