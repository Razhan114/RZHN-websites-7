// External JS for animations and interactivity
document.addEventListener('DOMContentLoaded', () => {
    console.log('External script loaded');
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('mouseover', () => link.style.color = '#d4af37');
        link.addEventListener('mouseout', () => link.style.color = '#fff');
    });
});
