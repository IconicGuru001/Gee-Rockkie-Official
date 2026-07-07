document.addEventListener('DOMContentLoaded', () => {

    // --- HAMBURGER MENU ---
    // --- MENÚ HAMBURGUESA ---
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on any link
        // Cerrar menú móvil al hacer click en cualquier link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- PRICE TOGGLE SYSTEM (NEW) ---
    // --- SISTEMA DE VISIBILIDAD DE PRECIOS ---
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            // Find the price element inside this specific clicked card
            const priceTag = card.querySelector('.price-tag');
            
            if (priceTag) {
                // Option A: Toggle current card price open/closed
                priceTag.classList.toggle('show');

                /* 
                // OPTION B: Un-comment this block if you want to close other 
                // open prices automatically when a new one is clicked:
                
                serviceCards.forEach(otherCard => {
                    if (otherCard !== card) {
                        const otherPrice = otherCard.querySelector('.price-tag');
                        if (otherPrice) otherPrice.classList.remove('show');
                    }
                });
                */
            }
        });
    });

     // --- BACK TO TOP BUTTON ---
    // --- BOTÓN VOLVER ARRIBA (BACK TO TOP) ---
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- FORM VALIDATION ---
    // --- VALIDACIÓN DE FORMULARIO ---
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Detener el envío nativo para validar = Stop the native submission to validate
            
            let isValid = true;

            // Clear previous states
            // Limpiar estados previos
            if (nameError) nameError.style.display = 'none';
            if (emailError) emailError.style.display = 'none';
            if (messageError) messageError.style.display = 'none';
            if (successMessage) successMessage.style.display = 'none';

            // Validate Name
            // Validar Nombre
            if (nameInput && nameInput.value.trim() === '') {
                nameError.textContent = 'El nombre es obligatorio.';
                nameError.style.display = 'block';
                isValid = false;
            }

            // Validate Email (Must contain @)
            // Validar Email (Debe contener @)
            if (emailInput && !emailInput.value.includes('@')) {
                emailError.textContent = 'Por favor, introduce un correo electrónico válido (debe contener @).';
                emailError.style.display = 'block';
                isValid = false;
            }

            // Validate Message
            // Validar Mensaje
            if (messageInput && messageInput.value.trim() === '') {
                messageError.textContent = 'El mensaje no puede estar vacío.';
                messageError.style.display = 'block';
                isValid = false;
            }

            // If everything is correct, show success
            // Si todo es correcto, mostrar éxito
            if (isValid && successMessage) {
                successMessage.style.display = 'block';
                // Trigger form action if configured natively
                if (typeof contactForm.onsubmit === 'function') {
                    contactForm.onsubmit();
                } else {
                    contactForm.reset();
                }
            }
        });
    }
});











/* document.addEventListener('DOMContentLoaded', () => {

    // --- HAMBURGER MENU ---
    // --- MENÚ HAMBURGUESA ---
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on any link
    // Cerrar menú móvil al hacer click en cualquier link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

     // --- BACK TO TOP BUTTON ---
    // --- BOTÓN VOLVER ARRIBA (BACK TO TOP) ---
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- FORM VALIDATION ---
    // --- VALIDACIÓN DE FORMULARIO ---
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMessage = document.getElementById('successMessage');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Detener el envío nativo para validar = Stop the native submission to validate
        
        let isValid = true;

        // Clear previous states
        // Limpiar estados previos
        nameError.style.display = 'none';
        emailError.style.display = 'none';
        messageError.style.display = 'none';
        successMessage.style.display = 'none';

        // Validate Name
        // Validar Nombre
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'El nombre es obligatorio.';
            nameError.style.display = 'block';
            isValid = false;
        }

        // Validate Email (Must contain @)
        // Validar Email (Debe contener @)
        if (!emailInput.value.includes('@')) {
            emailError.textContent = 'Por favor, introduce un correo electrónico válido (debe contener @).';
            emailError.style.display = 'block';
            isValid = false;
        }

        // Validate Message
        // Validar Mensaje
        if (messageInput.value.trim() === '') {
            messageError.textContent = 'El mensaje no puede estar vacío.';
            messageError.style.display = 'block';
            isValid = false;
        }

        //If everything is correct, show success
        // Si todo es correcto, mostrar éxito
        /*if (isValid) {
            successMessage.style.display = 'block';
            contactForm.reset(); // Limpiar inputs del formulario = Clear form inputs*/

        /*if (isValid) {
            successMessage.style.display = 'block';
            contactForm.onsubmit();
        }
    });
}); */
    
