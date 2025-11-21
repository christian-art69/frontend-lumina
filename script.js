document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple reveal animation on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.feature-card, .showcase-content, .showcase-image');

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Fetch Product Data from Backend
    fetch('http://localhost:3000/api/products')
        .then(response => response.json())
        .then(data => {
            if (data && data.length > 0) {
                const product = data[0];
                document.getElementById('product-subtitle').textContent = product.subtitle;
                document.getElementById('product-name').textContent = product.name;
                document.getElementById('product-description').textContent = product.description;
                document.getElementById('product-price').textContent = `${product.currency}${product.price.toLocaleString('es-CL')}`;

                // Optionally update image if dynamic
                // document.querySelector('.showcase-image img').src = product.image;
            }
        })
        .catch(error => {
            console.error('Error fetching products:', error);
            document.getElementById('product-subtitle').textContent = "Error al cargar";
            document.getElementById('product-description').textContent = "No se pudo conectar con el servidor.";
        });
});
