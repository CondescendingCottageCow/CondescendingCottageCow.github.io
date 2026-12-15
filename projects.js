const projectToggle = document.querySelector('#project-toggle');
const projectDetails = document.querySelector('#project-details');

// Enable the toggle when JavaScript loads.
projectDetails.hidden = true;
projectToggle.hidden = false;

projectToggle.addEventListener('click', () => {
    projectDetails.hidden = !projectDetails.hidden;
    projectToggle.setAttribute('aria-expanded', String(!projectDetails.hidden));

    // TODO: Use projectDetails.hidden to choose the button's textContent.
});
