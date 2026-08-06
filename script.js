document.addEventListener('DOMContentLoaded', () => {

    // --- 0. ANIMACIÓN PUERTAS DE CONTENEDOR AL CARGAR ---
    const loaderContainer = document.getElementById('loader-container');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (loaderContainer) {
                loaderContainer.classList.add('loaded');
                setTimeout(() => {
                    loaderContainer.classList.add('hidden');
                }, 1200);
            }
        }, 300);
    });

    // --- 1. CARRUSEL DE IMÁGENES ---
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn') || document.getElementById('prevBtn');
    const nextBtn = document.querySelector('.next-btn') || document.getElementById('nextBtn');
    let currentSlide = 0;

    function showSlide(index) {
        if (slides.length === 0) return;

        slides.forEach((slide) => slide.classList.remove('active'));

        if (index < 0) {
            currentSlide = slides.length - 1;
        } else if (index >= slides.length) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }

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

    // --- 3. ENVÍO DE FORMULARIO SILENCIOSO A GMAIL (AJAX - SIN REDIRECCIÓN) ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const btnSubmit = document.getElementById('btn-submit');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            btnSubmit.disabled = true;
            btnSubmit.innerText = "Enviando...";
            formStatus.className = "form-status";
            formStatus.style.display = "none";

            const formData = new FormData(contactForm);
            
            formData.append("_subject", "Nueva consulta desde Mas Com Ex");
            formData.append("_captcha", "false");
            formData.append("_template", "table");

            try {
                const response = await fetch("https://formsubmit.co/ajax/mjvocoscorti@escuelasproa.edu.ar", {
                    method: "POST",
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.innerText = "¡Muchas gracias! Tu solicitud se ha enviado con éxito.";
                    formStatus.classList.add("form-status", "success");
                    contactForm.reset();
                } else {
                    throw new Error("Ocurrió un problema al enviar el formulario.");
                }
            } catch (error) {
                formStatus.innerText = "Hubo un error al enviar el mensaje. Intenta de nuevo más tarde.";
                formStatus.classList.add("form-status", "error");
            } finally {
                btnSubmit.disabled = false;
                btnSubmit.innerText = "Enviar Solicitud";
            }
        });
    }

});