document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.world-section');
    const dots = document.querySelectorAll('.scroll-dot');
    
    // Intersection Observer for highlighting sections
    const observerOptions = {
        threshold: 0.6
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active from all
                sections.forEach(s => s.classList.remove('active'));
                dots.forEach(d => d.classList.remove('active'));
                
                // Add to current
                entry.target.classList.add('active');
                
                // Find corresponding dot
                const index = Array.from(sections).indexOf(entry.target);
                if (dots[index]) {
                    dots[index].classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            sections[index].scrollIntoView({ behavior: 'smooth' });
        });
    });
});
