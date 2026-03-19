let coins = 0;

const story = {
    start: {
        title: "Has nacido en una comunidad Nukak",
        text: "Hoy tu familia debe moverse a un nuevo territorio en la selva.",
        choices: [
            { text: "Seguir el río", next: "river" },
            { text: "Internarte en la selva", next: "jungle" }
        ]
    },

    river: {
        title: "Ruta del Río",
        text: "El río ofrece peces y transporte, pero también peligros.",
        choices: [
            { text: "Pescar con la familia", next: "fish" },
            { text: "Explorar más profundo", next: "premium" }
        ]
    },

    jungle: {
        title: "Ruta de la Selva",
        text: "La selva ofrece frutos y caza, pero es fácil perderse.",
        choices: [
            { text: "Recolectar frutos", next: "fruit" },
            { text: "Buscar rutas ancestrales", next: "premium" }
        ]
    },

    fish: {
        title: "Pesca Ancestral",
        text: "Tu comunidad obtiene alimento y celebra un ritual.",
        choices: [
            { text: "Continuar viaje", next: "end" }
        ]
    },

    fruit: {
        title: "Recolección",
        text: "Encuentras frutas medicinales usadas por generaciones.",
        choices: [
            { text: "Continuar viaje", next: "end" }
        ]
    },

    premium: {
        title: "Conocimiento Ancestral Bloqueado",
        text: "Para acceder a rutas culturales profundas necesitas Nukak Coins.",
        choices: [
            { text: "Comprar 10 Coins", action: () => buyCoins(10) },
            { text: "Comprar 50 Coins", action: () => buyCoins(50) },
            { text: "Continuar sin premium", next: "end" }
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
        const btn = document.createElement("button");
        btn.innerText = choice.text;

        if (choice.next) {
            btn.onclick = () => showScene(choice.next);
        } else if (choice.action) {
            btn.onclick = choice.action;
        }

        choicesDiv.appendChild(btn);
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
    const introContainer = document.querySelector('.intro-container');
    if (introContainer) {
        introContainer.style.display = 'none';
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