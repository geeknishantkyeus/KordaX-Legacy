// Mobile Navbar Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar background on scroll + Parallax
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const heroBg = document.querySelector('.hero');
    
    // Navbar enhancement
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(30px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.92)';
        navbar.style.backdropFilter = 'blur(25px)';
    }
    
    // Hero parallax
    const scrolled = window.pageYOffset;
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const statsObserverOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -120px 0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            statsObserver.unobserve(entry.target);
        }
    });
}, statsObserverOptions);

// Main observer for other elements (exclude stats)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.closest('.stats')) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card, .pricing-card, .why-item, .about-text p, .stat-item').forEach(el => {
    observer.observe(el);
});

// Stats Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 150;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}

// Trigger counters when stats section is visible
const statsCounterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsCounterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

statsCounterObserver.observe(document.querySelector('.stats'));

// Observe stats elements for smooth transition
statsObserver.observe(document.querySelector('.stats'));
statsObserver.observe(document.querySelector('.stats-container'));
document.querySelectorAll('.stat-item').forEach(el => observer.observe(el));


// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced hero animations with stagger and slide-in
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroSubtext = document.querySelector('.hero-subtext');
    const heroCta = document.querySelector('.hero-cta');
    const heroImg = document.querySelector('.hero-img');

    // Safe GSAP check - fixes "gsap is not defined" runtime error
    if (typeof gsap !== 'undefined' && heroTitle && heroSubtitle && heroCta) {
        const tl = gsap.timeline();
        tl.fromTo(heroTitle, {opacity: 0, y: 60}, {opacity: 1, y: 0, duration: 1, ease: "power3.out"})
          .fromTo(heroSubtitle, {opacity: 0, y: 40}, {opacity: 1, y: 0, duration: 0.8, ease: "power2.out"}, "-=0.5")
          .fromTo(heroSubtext ? heroSubtext : heroSubtitle, {opacity: 0, y: 30}, {opacity: 1, y: 0, duration: 0.7, ease: "power2.out"}, "-=0.4")
          .fromTo(heroCta, {opacity: 0, y: 40, scale: 0.95}, {opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)"}, "-=0.3")
          .fromTo(heroImg || heroSubtitle, {opacity: 0, x: 80, scale: 0.9}, {opacity: 1, x: 0, scale: 1, duration: 1.2, ease: "power3.out"}, "-=0.5");
    } else {
        // Fallback CSS animation for hero elements if GSAP unavailable
        [heroTitle, heroSubtitle, heroCta, heroImg].forEach(el => {
            if (el) el.style.opacity = '1';
        });
    }
});

// Button hover effects
document.querySelectorAll('.cta-primary, .cta-secondary').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-4px) scale(1.02)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0) scale(1)';
    });
});

// Preload images for better performance
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.src = img.src; // Trigger preload
});

console.log('Kordax Legacy website loaded successfully! 🚀');



