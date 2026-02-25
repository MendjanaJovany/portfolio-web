// Fonctionnalité pour le menu de navigation mobile (responsive)
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const navLinks = document.querySelectorAll('.mobile-nav a');

    // Bascule l'affichage du menu
    menuToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
    });

    // Ferme le menu lorsque l'utilisateur clique sur un lien (pour la navigation sur la même page)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
        });
    });

    // Optionnel: Empêcher l'envoi par défaut du formulaire de contact pour un test simple
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Empêche le rechargement de la page
            event.preventDefault(); 
            
            // Logique de validation ou d'envoi AJAX irait ici.
            // Pour l'instant, juste une alerte de confirmation :
            alert("Merci pour votre message, Jovany Pricilia vous recontactera bientôt !");
            
            // Pourrait réinitialiser le formulaire:
            // contactForm.reset(); 
        });
    }
});