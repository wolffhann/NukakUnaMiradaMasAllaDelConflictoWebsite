let coins = 0;


const IMAGENES = {

    // --- ESCENA INICIO ---
    start_rio: "imag/rionukak.png",            // Opción: "Seguir el río"
    start_selva: "imag/selvanukak.jpg",           // Opción: "Internarte en la selva"

    // --- ESCENA RÍO ---
    river_pescar: "imag/nukakpesca.png",         // Opción: "Pescar con la familia"
    river_explorar: "imag/nukakrio.jpg",             // Opción: "Explorar más profundo"

    // --- ESCENA SELVA ---
    jungle_frutos: "imag/cosechanukak.webp",           // Opción: "Recolectar frutos"
    jungle_rutas: "imag/nukakcaminando.jpg", // Opción: "Buscar rutas ancestrales"

    // --- ESCENA PESCA ---
    fish_continuar: "imag/adentrarsemasnukak.jpg",             // Opción: "Continuar viaje"

    // --- ESCENA FRUTOS ---
    fruit_continuar: "imag/seguirviajenukak.jpg",           // Opción: "Continuar viaje"

    // --- ESCENA PREMIUM ---
    premium_10: "imag/nukakcultura.jpg",         // Opción: "Comprar 10 Coins"
    premium_50: "imag/colombia_indigenas_nukak.jpg", // Opción: "Comprar 50 Coins"
    premium_free: "imag/selvanukak.jpg",           // Opción: "Continuar sin premium"

};

// =====================================================================
// 📖  HISTORIA — Usa la configuración de IMAGENES de arriba
// =====================================================================

const story = {
    start: {
        title: "Has nacido en una comunidad Nukak",
        text: "Hoy tu familia debe moverse a un nuevo territorio en la selva.",
        choices: [
            { text: "Seguir el río", desc: "El río guía a tu familia hacia nuevas tierras.", image: IMAGENES.start_rio, next: "river" },
            { text: "Internarte en la selva", desc: "La selva densa esconde caminos ancestrales.", image: IMAGENES.start_selva, next: "jungle" }
        ]
    },

    river: {
        title: "Ruta del Río",
        text: "El río ofrece peces y transporte, pero también peligros.",
        choices: [
            { text: "Pescar con la familia", desc: "Unidos en la orilla, la comunidad se alimenta.", image: IMAGENES.river_pescar, next: "fish" },
            { text: "Explorar más profundo", desc: "El río se adentra en territorios desconocidos.", image: IMAGENES.river_explorar, next: "premium" }
        ]
    },

    jungle: {
        title: "Ruta de la Selva",
        text: "La selva ofrece frutos y caza, pero es fácil perderse.",
        choices: [
            { text: "Recolectar frutos", desc: "Frutos medicinales que han nutrido a tu pueblo.", image: IMAGENES.jungle_frutos, next: "fruit" },
            { text: "Buscar rutas ancestrales", desc: "Caminos olvidados que los mayores conocen.", image: IMAGENES.jungle_rutas, next: "premium" }
        ]
    },

    fish: {
        title: "Pesca Ancestral",
        text: "Tu comunidad obtiene alimento y celebra un ritual.",
        choices: [
            { text: "Continuar viaje", desc: "El camino sigue, con el río como guía.", image: IMAGENES.fish_continuar, next: "end" }
        ]
    },

    fruit: {
        title: "Recolección",
        text: "Encuentras frutas medicinales usadas por generaciones.",
        choices: [
            { text: "Continuar viaje", desc: "La selva te ha dado sustento. Es hora de seguir.", image: IMAGENES.fruit_continuar, next: "end" }
        ]
    },

    premium: {
        title: "Conocimiento Ancestral Bloqueado",
        text: "Para acceder a rutas culturales profundas necesitas Nukak Coins.",
        choices: [
            { text: "Comprar 10 Coins", desc: "Accede a contenido cultural exclusivo.", image: IMAGENES.premium_10, action: () => buyCoins(10) },
            { text: "Comprar 50 Coins", desc: "Desbloquea toda la experiencia ancestral.", image: IMAGENES.premium_50, action: () => buyCoins(50) },
            { text: "Continuar sin premium", desc: "Sigue el viaje con lo que tienes.", image: IMAGENES.premium_free, next: "end" }
        ]
    },

    end: {
        title: "Fin del viaje",
        text: "Has experimentado la vida nómada Nukak. Este prototipo muestra cómo monetizar contenido cultural interactivo.",
        choices: []
    }
};

function showScene(scene) {
    const s = story[scene];
    document.getElementById("title").innerText = s.title;
    document.getElementById("text").innerText = s.text;

    const choicesDiv = document.getElementById("choices");
    choicesDiv.innerHTML = "";

    s.choices.forEach(choice => {
        const card = document.createElement("div");
        card.className = "choice-card";

        const img = document.createElement("img");
        img.src = choice.image;
        img.alt = choice.text;
        img.className = "choice-card-img";
        card.appendChild(img);

        const info = document.createElement("div");
        info.className = "choice-card-info";

        const title = document.createElement("p");
        title.className = "choice-card-title";
        title.innerText = choice.text;
        info.appendChild(title);

        if (choice.desc) {
            const desc = document.createElement("p");
            desc.className = "choice-card-desc";
            desc.innerText = choice.desc;
            info.appendChild(desc);
        }

        card.appendChild(info);

        if (choice.next) {
            card.onclick = () => showScene(choice.next);
        } else if (choice.action) {
            card.onclick = choice.action;
        }

        choicesDiv.appendChild(card);
    });
}

function buyCoins(amount) {
    coins += amount;
    document.getElementById("coins").innerText = "Nukak Coins: " + coins;
    alert("Simulación de pago. Has comprado " + amount + " Nukak Coins.");
}

// function to start the game
function startGame() {
    // Hide intro
    const introSection = document.getElementById('intro-section');
    if (introSection) {
        introSection.style.display = 'none';
    }

    // Hide magazine banner (Phase 3)
    const magazineBanner = document.getElementById('magazine-banner');
    if (magazineBanner) {
        magazineBanner.style.display = 'none';
    }

    // Expand main area to full width (Phase 3)
    const mainArea = document.querySelector('.main-content-area');
    if (mainArea) {
        mainArea.style.gridColumn = 'span 12';
    }

    // Show game container
    const gameContainer = document.getElementById('game-container');
    if (gameContainer) {
        gameContainer.style.display = 'block';
    }

    // Start the story
    showScene("start");
}

// Remove the auto-start line
// showScene("start");