const hamburger = document.querySelector('.hamburger');
const navlink = document.querySelector('.nav-links');

hamburger.addEventListener("click", () => {
    navlink.classList.toggle('active');
});