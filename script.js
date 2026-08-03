document.addEventListener("DOMContentLoaded", () => {
	// ANIMACIÓN AL DESPLAZARSE (REVEAL ON SCROLL)
	const reveals = document.querySelectorAll(".reveal");

	const revealOnScroll = () => {
		const windowHeight = window.innerHeight;
		reveals.forEach((element) => {
			const elementTop = element.getBoundingClientRect().top;
			const revealPoint = 100;

			if (elementTop < windowHeight - revealPoint) {
				element.classList.add("active");
			}
		});
	};

	// Ejecuta una vez al cargar y cada vez que hay scroll
	revealOnScroll();
	window.addEventListener("scroll", revealOnScroll);

	// ENVÍO DE FORMULARIO SIMULADO
	const form = document.getElementById("contact-form");
	if (form) {
		form.addEventListener("submit", (e) => {
			e.preventDefault();
			alert("¡Gracias por comunicarte con MAS Com Ex! Nos pondremos en contacto a la brevedad.");
			form.reset();
		});
	}
});