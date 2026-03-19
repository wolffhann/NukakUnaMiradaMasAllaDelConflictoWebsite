// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    // Smooth cursor movement with easing
    const speed = 0.2;
    const followerSpeed = 0.1;

    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;

    followerX += (mouseX - followerX) * followerSpeed;
    followerY += (mouseY - followerY) * followerSpeed;

    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
    cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;

    requestAnimationFrame(animateCursor);
}

animateCursor();

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .instrument-visual');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform += ' scale(2)';
        cursorFollower.style.transform += ' scale(1.5)';
        cursorFollower.style.opacity = '1';
    });

    el.addEventListener('mouseleave', () => {
        cursor.style.transform = cursor.style.transform.replace(' scale(2)', '');
        cursorFollower.style.transform = cursorFollower.style.transform.replace(' scale(1.5)', '');
        cursorFollower.style.opacity = '0.5';
    });
});

// ===== SCROLL PROGRESS =====
const scrollProgress = document.querySelector('.scroll-progress');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;

    scrollProgress.style.width = scrollPercentage + '%';
});

// ===== PARALLAX EFFECTS =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Hero parallax
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 700);
    }

    // Instrument images parallax & zoom
    const instrumentImages = document.querySelectorAll('.instrument-image');
    instrumentImages.forEach((img, index) => {
        const rect = img.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;

        if (scrollPercent > 0 && scrollPercent < 1) {
            const scale = 1 + (scrollPercent * 0.2);
            img.style.transform = `scale(${scale})`;
        }
    });
});

// ===== REVEAL ON SCROLL =====
const revealElements = document.querySelectorAll('.reveal-text');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== SOUND WAVE ANIMATION ON SCROLL =====
const soundWaves = document.querySelectorAll('.sound-wave');

const waveObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const spans = entry.target.querySelectorAll('span');
        if (entry.isIntersecting) {
            spans.forEach((span, i) => {
                span.style.animationPlayState = 'running';
            });
        } else {
            spans.forEach(span => {
                span.style.animationPlayState = 'paused';
            });
        }
    });
}, { threshold: 0.5 });

soundWaves.forEach(wave => waveObserver.observe(wave));

// ===== SMOOTH SCROLL FOR NAVIGATION =====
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

// ===== SOUND TOGGLE (PLACEHOLDER) =====
const soundToggle = document.getElementById('soundToggle');
let soundEnabled = true;

if (soundToggle) {
    soundToggle.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        const icon = soundToggle.querySelector('.sound-icon');
        icon.textContent = soundEnabled ? '🔊' : '🔇';

        // Add pulse effect
        soundToggle.style.transform = 'scale(1.2)';
        setTimeout(() => {
            soundToggle.style.transform = 'scale(1)';
        }, 200);

        // Here you would toggle actual audio if implemented
        console.log('Sound:', soundEnabled ? 'ON' : 'OFF');
    });
}

// ===== INSTRUMENT SECTION INTERACTIONS =====
const instrumentSections = document.querySelectorAll('.instrument-section');

instrumentSections.forEach(section => {
    const visual = section.querySelector('.instrument-visual');
    const content = section.querySelector('.instrument-content');

    if (visual && content) {
        section.addEventListener('mouseenter', () => {
            visual.style.transform = 'translateX(10px)';
            content.style.transform = 'translateX(-10px)';
        });

        section.addEventListener('mouseleave', () => {
            visual.style.transform = 'translateX(0)';
            content.style.transform = 'translateX(0)';
        });
    }
});

// ===== RITUAL BLOCKS STAGGER ANIMATION =====
const ritualBlocks = document.querySelectorAll('.ritual-block');

const ritualObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);
        }
    });
}, { threshold: 0.2 });

ritualBlocks.forEach((block, index) => {
    block.style.opacity = '0';
    block.style.transform = 'translateY(30px)';
    block.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    ritualObserver.observe(block);
});

// ===== LETTER BY LETTER REVEAL (HERO TITLE) =====
function revealTextLetterByLetter(element, delay = 50) {
    const text = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';

    text.split('').forEach((char, index) => {
        setTimeout(() => {
            element.textContent += char;
        }, delay * index);
    });
}

// Apply to hero title after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        const titleLines = document.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            setTimeout(() => {
                revealTextLetterByLetter(line, 60);
            }, index * 800);
        });
    }, 500);
});

// ===== SCROLL INDICATOR HIDE ON SCROLL =====
const scrollIndicator = document.querySelector('.scroll-indicator');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100 && scrollIndicator) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
    } else if (scrollIndicator) {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll-based animations are handled here
    });
}, { passive: true });

// ===== PRELOAD OPTIMIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');

    // Log initialization
    console.log('🎵 Nukak Music Experience Initialized');
    console.log('✨ Premium interactions active');
});

// ===== EASTER EGG: KONAMI CODE =====
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join('') === konamiSequence.join('')) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        console.log('🌈 ¡Código secreto activado!');
    }
});

// ===== ACCESSIBILITY ENHANCEMENTS =====
// Reduce motion for users who prefer it
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
    });
}

// ===== DYNAMIC BACKGROUND PARTICLES (OPTIONAL ENHANCEMENT) =====
function createParticles() {
    const particleCount = 20;
    const hero = document.querySelector('.hero');

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--color-primary);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5};
            animation: float ${5 + Math.random() * 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        hero.appendChild(particle);
    }
}

// Add particle animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(10px, -10px); }
        50% { transform: translate(-10px, 10px); }
        75% { transform: translate(10px, 10px); }
    }
    
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Initialize particles
createParticles();

// ===== CONSOLE ART =====
console.log(`
%c
╔═══════════════════════════════════════╗
║                                       ║
║     🎵 SONIDOS DE LA SELVA 🎵        ║
║                                       ║
║     Música Nukak - Experiencia        ║
║     Inmersiva y Sensorial             ║
║                                       ║
╚═══════════════════════════════════════╝
`, 'color: #d4c5a0; font-size: 12px; font-family: monospace;');
