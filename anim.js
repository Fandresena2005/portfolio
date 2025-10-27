// Menu mobile
document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('#navbar ul').classList.toggle('active');
});

// Navigation fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            // Fermer le menu mobile après avoir cliqué sur un lien
            document.querySelector('#navbar ul').classList.remove('active');
        }
    });
});

// Fix pour la hauteur de la section d'accueil sur mobile
function setWelcomeHeight() {
    const welcomeSection = document.getElementById('welcome-section');
    if (window.innerWidth < 768) {
        welcomeSection.style.height = 'auto';
        welcomeSection.style.padding = '100px 0';
    } else {
        welcomeSection.style.height = '100vh';
        welcomeSection.style.padding = '0';
    }
}

// Animation des barres de compétences au scroll
function animateSkills() {
    const skillBars = document.querySelectorAll('.progress');
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            const width = bar.getAttribute('data-width');
            if (width) {
                bar.style.width = width + '%';
            }
        }
    });
}

// Effet de particules
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Taille aléatoire
        const size = Math.random() * 10 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Position aléatoire
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Couleur aléatoire
        const colors = ['#2563eb', '#3b82f6', '#a855f7', '#f97316'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = randomColor;
        
        // Animation aléatoire
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// Mode sombre/clair
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            // Sauvegarder le choix
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            // Sauvegarder le choix
            localStorage.setItem('theme', 'light');
        }
    });
}

// Charger le thème sauvegardé
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark' && themeToggle) {
        document.body.classList.add('dark-mode');
        const icon = themeToggle.querySelector('i');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

// Effet de navbar au scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Animation des compétences
    animateSkills();
});

// Initialisation
window.addEventListener('DOMContentLoaded', function() {
    setWelcomeHeight();
    createParticles();
    animateSkills();
    loadSavedTheme(); // Charger le thème sauvegardé
});

window.addEventListener('resize', setWelcomeHeight);