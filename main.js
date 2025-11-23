// main.js

console.log("Script interactiv incarcat!");

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ANIMATIE CARDURI (Staggered effect) ---
    const boxes = document.querySelectorAll('.box');
    boxes.forEach((box, index) => {
        box.style.animationDelay = `${index * 0.2}s`; // Fiecare card apare putin mai tarziu
    });

    // --- 2. MENIU MOBIL (Hamburger) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');

    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('active');
            // Schimbam iconita daca e nevoie (optional)
        });
    }

    // --- 3. SALUT DINAMIC (In functie de ora) ---
    const heroTitle = document.querySelector('#showcase h1');
    if(heroTitle && window.location.pathname.includes('index.html')) {
        const hour = new Date().getHours();
        let greeting = "Bine ai venit!";
        
        if (hour < 12) greeting = "Bună dimineața! Poftă bună!";
        else if (hour < 18) greeting = "Bună ziua! Te așteptăm la masă.";
        else greeting = "Bună seara! Relaxează-te la noi.";

        // Adaugam salutul subtil sub titlu
        const subtitle = document.createElement('p');
        subtitle.textContent = greeting;
        subtitle.style.color = "#ffe66d";
        subtitle.style.fontSize = "1.2rem";
        subtitle.style.fontWeight = "bold";
        heroTitle.parentNode.insertBefore(subtitle, heroTitle.nextSibling);
    }

    // --- 4. FORMULAR CONTACT ---
    const formBtn = document.querySelector('form button');
    if(formBtn) {
        formBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Oprim refresh-ul paginii
            alert("🎉 Mesajul tău a zburat către noi! Mulțumim!");
        });
    }
});