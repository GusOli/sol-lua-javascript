const toggleContainer = document.querySelector('.toggle-container');
const body = document.querySelector('body');

toggleContainer.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});