/* =============================================
   NUKAK – MÁS ALLÁ DEL CONFLICTO
   Interactivity · 2026
   ============================================= */

/* ---------- HERO PARTICLES ---------- */
(function () {
    const container = document.getElementById('particles');
    const COLORS = ['#C0392B', '#E8D8B8', '#F5ECD7', '#96281B', '#F39C12'];
    const COUNT = 30;
    for (let i = 0; i < COUNT; i++) {
        const el = document.createElement('div');
        el.className = 'hero-particle';
        const size = Math.random() * 12 + 4;
        el.style.cssText = `
      width:${size}px;height:${size}px;
      background:${COLORS[Math.floor(Math.random() * COLORS.length)]};
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 18 + 10}s;
      animation-delay:${Math.random() * -20}s;
    `;
        container.appendChild(el);
    }
})();

/* ---------- STATE ---------- */
let cartQty = 0;
let quantity = 1;
const PRICE = 72900;

/* ---------- HELPERS ---------- */
function formatCOP(n) {
    return '$ ' + n.toLocaleString('es-CO');
}

function showToast(msg, color = '#27AE60') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.borderLeftColor = color;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

function openModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

function updateCart(added) {
    cartQty += added;
    const badge = document.getElementById('cart-count');
    badge.textContent = cartQty;
    badge.classList.remove('pop');
    void badge.offsetWidth; // reflow
    badge.classList.add('pop');
    badge.addEventListener('animationend', () => badge.classList.remove('pop'), { once: true });
}

function updateModalTotal() {
    const total = formatCOP(quantity * PRICE);
    const unitTxt = quantity === 1 ? '1 unidad' : `${quantity} unidades`;
    document.getElementById('modal-qty-text').textContent = `${unitTxt} — ${total}`;
}

/* ---------- QUANTITY ---------- */
document.getElementById('qty-minus').addEventListener('click', () => {
    if (quantity > 1) { quantity--; document.getElementById('qty-val').textContent = quantity; }
});
document.getElementById('qty-plus').addEventListener('click', () => {
    if (quantity < 10) { quantity++; document.getElementById('qty-val').textContent = quantity; }
});

/* ---------- CART & BUY BUTTONS ---------- */
function handleAddToCart() {
    updateCart(quantity);
    updateModalTotal();
    openModal();
}

document.getElementById('btn-cart').addEventListener('click', () => {
    handleAddToCart();
});
document.getElementById('btn-buy').addEventListener('click', () => {
    handleAddToCart();
});
document.getElementById('btn-sticky').addEventListener('click', () => {
    handleAddToCart();
});
document.querySelectorAll('#btn-nav-comprar, .btn-urgency').forEach(el =>
    el.addEventListener('click', () => {
        document.getElementById('comprar').scrollIntoView({ behavior: 'smooth' });
    })
);

/* ---------- WISHLIST ---------- */
let wished = false;
document.getElementById('btn-wish').addEventListener('click', function () {
    wished = !wished;
    if (wished) {
        this.textContent = '♥ Guardado';
        this.classList.add('wished');
        showToast('💛 Guardado en tus favoritos');
    } else {
        this.textContent = '♡ Guardar';
        this.classList.remove('wished');
        showToast('Eliminado de favoritos', '#C0392B');
    }
});

/* ---------- MODAL ACTIONS ---------- */
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-continue').addEventListener('click', closeModal);
document.getElementById('modal-buy').addEventListener('click', () => {
    closeModal();
    showToast('🔒 Redirigiendo a pasarela de pago…');
});
document.getElementById('modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- CART ICON ---------- */
document.getElementById('cart-icon').addEventListener('click', () => {
    if (cartQty === 0) {
        showToast('🛒 Tu carrito está vacío', '#F39C12');
    } else {
        openModal();
        updateModalTotal();
    }
});

/* ---------- HELPFUL BUTTONS ---------- */
document.querySelectorAll('.help-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        if (this.classList.contains('voted')) return;
        this.classList.add('voted');
        const num = parseInt(this.textContent.match(/\d+/)[0]);
        this.innerHTML = `👍 Sí (${num + 1})`;
        showToast('¡Gracias por tu valoración! 👍');
    });
});

/* ---------- GALLERY THUMBNAILS ---------- */
document.querySelectorAll('.thumb').forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
        document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const mainImg = document.getElementById('main-gallery-img');
        mainImg.style.opacity = '0';
        mainImg.style.transform = 'scale(.96)';
        setTimeout(() => {
            mainImg.src = thumb.dataset.full || 'imag/portadarevistatemporal.png';
            mainImg.style.transition = 'none';
            mainImg.style.opacity = '1';
            mainImg.style.transform = 'scale(1)';
            setTimeout(() => { mainImg.style.transition = ''; }, 50);
        }, 180);
    });
    thumb.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); thumb.click(); }
    });
});

/* ---------- IMAGE ZOOM ---------- */
(function () {
    const gallery = document.querySelector('.gallery-main');
    const img = document.getElementById('main-gallery-img');
    const lens = document.getElementById('zoom-lens');
    const result = document.getElementById('zoom-result');
    
    // Configuración ajustable
    const ZOOM = 2.4; 

    function moveLens(e) {
        if (!img.complete) return; // Esperar a que cargue
        
        const rect = gallery.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        let x = clientX - rect.left - (lens.offsetWidth / 2);
        let y = clientY - rect.top - (lens.offsetHeight / 2);
        
        // Limitar movimiento dentro de la imagen
        x = Math.max(0, Math.min(x, rect.width - lens.offsetWidth));
        y = Math.max(0, Math.min(y, rect.height - lens.offsetHeight));
        
        lens.style.left = x + 'px';
        lens.style.top = y + 'px';

        // Calcular posición del fondo
        // Relación: (posicion_lente / ancho_total_contenedor) * (ancho_total_imagen_zoom - ancho_ventana_resultado)
        const fx = (x / (rect.width - lens.offsetWidth)) * 100;
        const fy = (y / (rect.height - lens.offsetHeight)) * 100;
        
        result.style.backgroundImage = `url('${img.src}')`;
        result.style.backgroundSize = `${rect.width * ZOOM}px auto`;
        result.style.backgroundPosition = `${fx}% ${fy}%`;
    }

    gallery.addEventListener('mousemove', moveLens);
    gallery.addEventListener('touchmove', moveLens, { passive: false });
})();

/* ---------- STOCK BAR ---------- */
(function () {
    const TOTAL = 100;
    const SOLD = 77;
    const pct = (SOLD / TOTAL) * 100;
    setTimeout(() => {
        document.getElementById('stock-fill').style.width = pct + '%';
    }, 800);
})();

/* ---------- COUNTDOWN ---------- */
(function () {
    const END = Date.now() + (11 * 3600 + 43 * 60 + 27) * 1000;

    function tick() {
        const diff = Math.max(0, END - Date.now());
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        document.getElementById('cd-h').textContent = String(h).padStart(2, '0');
        document.getElementById('cd-m').textContent = String(m).padStart(2, '0');
        document.getElementById('cd-s').textContent = String(s).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
})();

/* ---------- STICKY BAR ---------- */
(function () {
    const hero = document.querySelector('.hero');
    const bar = document.getElementById('sticky-bar');

    const obs = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) bar.classList.add('visible');
        else bar.classList.remove('visible');
    }, { threshold: 0 });

    obs.observe(hero);
})();

/* ---------- SCROLL-REVEAL CONTENT CARDS ---------- */
(function () {
    const cards = document.querySelectorAll('.content-card');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay || 0) * 100;
                setTimeout(() => entry.target.classList.add('visible'), delay);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    cards.forEach(c => obs.observe(c));
})();

/* ---------- RATING BARS ANIMATE ---------- */
(function () {
    const fills = document.querySelectorAll('.rbar-fill');
    const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            // Already have width set inline; trigger reflow trick
            fills.forEach(f => {
                const target = f.style.width;
                f.style.width = '0%';
                setTimeout(() => { f.style.width = target; }, 150);
            });
            obs.disconnect();
        }
    }, { threshold: 0.4 });
    const section = document.querySelector('.reviews-section');
    if (section) obs.observe(section);
})();

/* ---------- SMOOTH ENTER FOR HERO ELEMENTS ---------- */
// Already handled via CSS animation-delay on .hero-* elements

/* ---------- KEYBOARD ACCESSIBILITY ---------- */
document.querySelectorAll('.btn-buy, .btn-cart, .btn-urgent').forEach(btn => {
    btn.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
    });
});