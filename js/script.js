// js/script.js

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const menuLateral = document.getElementById('menu-lateral');
    const closeMenuBtn = document.querySelector('.close-menu');
    const overlay = document.querySelector('.overlay');

    // Função para abrir e fechar o menu
    function toggleMenu() {
        menuLateral.classList.toggle('aberto');
        overlay.classList.toggle('ativo');
    }

    // Eventos de clique para o botão do menu e a sobreposição
    menuToggle.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);
});
// script.js

// ... (código anterior para o menu lateral) ...

document.addEventListener('DOMContentLoaded', () => {
    // ... (código do menu lateral) ...

    // --- Funcionalidade do Carrossel ---
    const slidesContainer = document.querySelector('.carrossel .slides');
    const slides = document.querySelectorAll('.carrossel img');
    const prevBtn = document.querySelector('.carrossel .prev');
    const nextBtn = document.querySelector('.carrossel .next');

    let currentIndex = 0;
    const totalSlides = slides.length;

    function goToSlide(index) {
        if (index < 0) {
            currentIndex = totalSlides - 1;
        } else if (index >= totalSlides) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        slidesContainer.style.transform = `translateX(${-currentIndex * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
    });
});