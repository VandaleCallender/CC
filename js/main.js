// Main JavaScript for Content Catalyst Website

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

// Story Section Animations
const storyLines = document.querySelectorAll('.story-line');
const storyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 200);
        }
    });
}, observerOptions);

storyLines.forEach(line => {
    storyObserver.observe(line);
});

// Animated Counter for Stats
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
        if (element.dataset.count === '50') {
            element.textContent = Math.floor(current) + '+';
        }
    }, 40);
};

// Stats Animation
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.animated) {
            const target = parseInt(entry.target.dataset.count);
            animateCounter(entry.target, target);
            entry.target.animated = true;
        }
    });
}, observerOptions);

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// Parallax Effect for Neural Mesh
const neuralMesh = document.querySelector('.neural-mesh');
let scrollY = 0;
let ticking = false;

function updateParallax() {
    const speed = 0.5;
    if (neuralMesh) {
        neuralMesh.style.transform = `translateY(${scrollY * speed}px)`;
    }
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    requestTick();
});

// Modal Functionality
const modal = document.getElementById('blueprint-modal');
const modalClose = document.querySelector('.modal-close');
const blueprintForm = document.getElementById('blueprint-form');
const formSuccess = document.querySelector('.form-success');

// CTA Button Event Listeners
document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        
        switch(action) {
            case 'blueprint':
                openModal();
                break;
            case 'event':
                // Scroll to event section or open event registration
                document.querySelector('.event-section').scrollIntoView({ behavior: 'smooth' });
                break;
            case 'community':
                // Handle community join action
                console.log('Join community action');
                break;
        }
    });
});

function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Form Submission
blueprintForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate form submission
    const formData = {
        email: e.target.querySelector('input[type="email"]').value,
        role: e.target.querySelector('select').value
    };
    
    console.log('Form submitted:', formData);
    
    // Show success state
    blueprintForm.style.display = 'none';
    formSuccess.style.display = 'block';
    
    // Set cookie to remember download
    setCookie('blueprint_downloaded', 'true', 30);
});

// Cookie Functions
function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// Check if blueprint already downloaded
if (getCookie('blueprint_downloaded') === 'true') {
    // Modify CTAs if user already has blueprint
    document.querySelectorAll('[data-action="blueprint"]').forEach(button => {
        button.textContent = 'Access Your Blueprint';
    });
}

// Ecosystem Card Hover Effects
const ecosystemCards = document.querySelectorAll('.ecosystem-card');
ecosystemCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Smooth Scroll for All Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Add scroll-triggered fade-in for all sections
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px'
});

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    sectionObserver.observe(section);
});

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    // Reset scroll position
    window.scrollTo(0, 0);
    
    // Initialize animations
    console.log('Content Catalyst website initialized');
});