document.addEventListener('DOMContentLoaded', () => {

    // --- 1. CARRUSEL DE IMÁGENES ---
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn') || document.getElementById('prevBtn');
    const nextBtn = document.querySelector('.next-btn') || document.getElementById('nextBtn');
    let currentSlide = 0;

    function showSlide(index) {
        if (slides.length === 0) return;

        // Quitar estado activo a todas las imágenes
        slides.forEach((slide) => slide.classList.remove('active'));

        // Control de ciclo infinto
        if (index < 0) {
            currentSlide = slides.length - 1;
        } else if (index >= slides.length) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }

        // Mostrar la diapositiva actual
        slides[currentSlide].classList.add('active');
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showSlide(currentSlide - 1);
        });

        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showSlide(currentSlide + 1);
        });
    }

    // Rotación automática cada 5 segundos
    setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);


    // --- 2. ANIMACIONES REVEAL AL HACER SCROLL ---
    const reveals = document.querySelectorAll('.reveal');

    function checkScroll() {
        const triggerBottom = window.innerHeight * 0.85;

        reveals.forEach((reveal) => {
            const top = reveal.getBoundingClientRect().top;
            if (top < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll();


    // --- 3. MANEJO DEL FORMULARIO DE CONTACTO ---
    const contactForm = document.getElementById('contact-form') || document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Si conectan Formspree o un backend PHP en el futuro,
            // esta función se puede modificar para enviar los datos reales.
            e.preventDefault();
            alert('¡Gracias por tu mensaje! Nos pondremos en contacto a la brevedad.');
            contactForm.reset();
        });
    }

});