// Main JavaScript File

document.addEventListener('DOMContentLoaded', () => {
    console.log('Berbinar Website Loaded');

    // Sticky Navbar Effect (Optional enhancement)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile Menu Toggle (To be implemented later)
});
