document.addEventListener('DOMContentLoaded', () => {
    // Hide Loader
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                document.body.style.overflow = 'auto'; // Re-enable scrolling if disabled
            }, 500); // Wait for transition
        }, 800); // Small delay to show logo
    }

    // Scroll Indicator Behavior
    const scrollBtn = document.getElementById('scrollBtn');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }

    // Intersection Observer for scroll animations
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // Map Interaction
    const mapaColombia = document.getElementById('mapaColombia');
    const overlayMap = document.getElementById('overlayMap');
    const btnCerrar = document.getElementById('btnCerrar');
    const btnExplorar = document.getElementById('btnExplorar');

    if (mapaColombia && overlayMap && btnCerrar) {
        mapaColombia.addEventListener('click', () => {
            overlayMap.classList.add('active');
        });

        btnCerrar.addEventListener('click', () => {
             overlayMap.classList.remove('active');
        });
    }

    if (btnExplorar) {
        btnExplorar.addEventListener('click', () => {
            window.location.href = 'territorios.html';
        });
    }

    // Selva Parallax Effect
    const selvaSection = document.querySelector('.selva-section');
    if (selvaSection) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset;
            const sectionOffset = selvaSection.offsetTop;
            const windowHeight = window.innerHeight;

            if (scrollPosition + windowHeight > sectionOffset && scrollPosition < sectionOffset + selvaSection.offsetHeight) {
                const relativeScroll = (scrollPosition + windowHeight - sectionOffset) / (windowHeight + selvaSection.offsetHeight);
                // Move background between 10% and 90% for a much more visible effect
                const yPos = 10 + (relativeScroll * 80); 
                selvaSection.style.backgroundPosition = `center ${yPos}%`;
            }
        });
    }
});
