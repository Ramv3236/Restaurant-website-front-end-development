
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});


const searchInput = document.querySelector('.search-container input');
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        alert('Searching for: ' + searchInput.value);
    }
});


const allButtons = document.querySelectorAll('.cta-btn, .order-btn');
allButtons.forEach(btn => {
    btn.addEventListener('mousedown', () => {
        btn.style.transform = "scale(0.95)";
    });
    btn.addEventListener('mouseup', () => {
        btn.style.transform = "scale(1.05)";
    });
});
function swapImage(imgSrc) {
const mainFrame = document.getElementById('main-frame');


mainFrame.style.opacity = '0.5';

setTimeout(() => {
    mainFrame.src = imgSrc;
    mainFrame.style.opacity = '1';
}, 150);
}
