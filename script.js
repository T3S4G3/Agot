// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add subtle animation to products on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.producto').forEach(producto => {
    producto.style.opacity = '0';
    producto.style.transform = 'translateY(20px)';
    producto.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(producto);
});

// Product filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.producto');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        products.forEach(product => {
            if (filterValue === 'all' || product.getAttribute('data-category') === filterValue) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
});

// Hero text animation
const heroText = document.querySelector('.hero h2');
const heroP = document.querySelector('.hero p');
const heroBtn = document.querySelector('.hero .btn');

setTimeout(() => {
    heroText.style.opacity = '1';
    heroText.style.transform = 'translateY(0)';
}, 500);

setTimeout(() => {
    heroP.style.opacity = '1';
    heroP.style.transform = 'translateY(0)';
}, 1000);

setTimeout(() => {
    heroBtn.style.opacity = '1';
    heroBtn.style.transform = 'translateY(0)';
}, 1500);

// Initial styles for animations
document.addEventListener('DOMContentLoaded', () => {
    heroText.style.opacity = '0';
    heroText.style.transform = 'translateY(30px)';
    heroText.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

    heroP.style.opacity = '0';
    heroP.style.transform = 'translateY(30px)';
    heroP.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

    heroBtn.style.opacity = '0';
    heroBtn.style.transform = 'translateY(30px)';
    heroBtn.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});
