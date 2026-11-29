
/* =========================================
   THE SECRET VOYAGE OF UCII
   3D CINEMATIC VOYAGE ENGINE
========================================= */

let currentScene = 1;
let pearlAnswer = 0;
let pearlFound = false;

const totalScenes = 12;

const world = document.getElementById("voyage-world");
const shipStage = document.getElementById("ship-stage");
const ship = document.getElementById("voyage-ship");

/* =========================================
   TIME OF DAY SYSTEM
========================================= */

function getTimeOfDay(sceneNumber) {
    if (sceneNumber <= 3) return "morning";
    if (sceneNumber <= 6) return "noon";
    if (sceneNumber <= 9) return "sunset";
    return "night";
}

function updateTime(sceneNumber) {
    if (!world) return;

    world.classList.remove(
        "time-morning",
        "time-noon",
        "time-sunset",
        "time-night"
    );

    world.classList.add(
        "time-" + getTimeOfDay(sceneNumber)
    );
}

/* =========================================
   PROGRESS SYSTEM
========================================= */

function updateProgress(sceneNumber) {
    const counter = document.getElementById("scene-counter");
    const fill = document.getElementById("progress-fill");

    if (counter) {
        counter.textContent = `SCENE ${sceneNumber} / ${totalScenes}`;
    }

    if (fill) {
        fill.style.width =
            (sceneNumber / totalScenes * 100) + "%";
    }
}

/* =========================================
   CINEMATIC SHIP JOURNEY
========================================= */

function sailToNextScene(callback) {
    if (!shipStage) {
        callback();
        return;
    }

    shipStage.classList.remove(
        "ship-entering",
        "ship-sailing"
    );

    shipStage.style.animation = "none";
    shipStage.style.transform = "translateX(0)";

    void shipStage.offsetWidth;

    shipStage.style.animation = "";

    shipStage.classList.add("ship-sailing");

    setTimeout(() => {
        callback();

        shipStage.classList.remove("ship-sailing");

        shipStage.style.transform = "translateX(-110vw)";

        void shipStage.offsetWidth;

        shipStage.style.transform = "";

        shipStage.classList.add("ship-entering");

        setTimeout(() => {
            shipStage.classList.remove("ship-entering");
        }, 1200);

    }, 1100);
}

/* =========================================
   SCENE TRANSITION
========================================= */

function showScene(sceneNumber) {
    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const targetScene = document.getElementById(
        "scene-" + sceneNumber
    );

    if (targetScene) {
        targetScene.classList.add("active");
    }

    currentScene = sceneNumber;

    updateTime(sceneNumber);
    updateProgress(sceneNumber);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =========================================
   START VOYAGE
========================================= */

function startVoyage() {
    sailToNextScene(() => {
        showScene(2);
    });
}

/* =========================================
   NEXT SCENE
========================================= */

function nextScene(sceneNumber) {
    if (sceneNumber < 1 || sceneNumber > totalScenes) {
        return;
    }

    sailToNextScene(() => {
        showScene(sceneNumber);
    });
}

/* =========================================
   PASSWORD SYSTEM
========================================= */

function checkPassword() {
    const input = document.getElementById("passwordInput");
    const error = document.getElementById("passwordError");

    if (!input) return;

    if (input.value.trim().toLowerCase() === "ucii") {
        if (error) {
            error.textContent = "";
        }

        sailToNextScene(() => {
            showScene(3);
        });

    } else {
        if (error) {
            error.textContent =
                "Hmm... sepertinya password-nya belum tepat. Coba lagi!";
        }

        input.classList.add("shake");

        setTimeout(() => {
            input.classList.remove("shake");
        }, 500);
    }
}

/* ENTER TO SUBMIT PASSWORD */

document.addEventListener("DOMContentLoaded", () => {
    const passwordInput = document.getElementById("passwordInput");

    if (passwordInput) {
        passwordInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                checkPassword();
            }
        });
    }
});

/* =========================================
   PEARL MINI GAME
========================================= */

function findPearl(number) {
    if (pearlFound) return;

    pearlAnswer++;

    if (number === 2) {
        pearlFound = true;

        const result = document.getElementById("pearl-result");

        if (result) {
            result.textContent =
                "✨ You found the magical pearl! ✨";
        }

        const buttons = document.querySelectorAll(".pearl-option");

        buttons.forEach(button => {
            button.disabled = true;
        });

    } else {
        const result = document.getElementById("pearl-result");

        if (result) {
            result.textContent =
                "Belum ketemu! Coba cari di tempat lain.";
        }
    }
}

function resetPearlGame() {
    pearlAnswer = 0;
    pearlFound = false;

    const result = document.getElementById("pearl-result");

    if (result) {
        result.textContent = "";
    }

    document.querySelectorAll(".pearl-option").forEach(button => {
        button.disabled = false;
    });
}

/* =========================================
   SECRET LETTER
========================================= */

function openLetter() {
    const letter = document.getElementById("birthday-letter");

    if (letter) {
        letter.classList.toggle("show");
    }
}

/* =========================================
   REPLAY VOYAGE
========================================= */

function restartVoyage() {
    pearlAnswer = 0;
    pearlFound = false;

    resetPearlGame();

    sailToNextScene(() => {
        showScene(1);
    });
}

/* =========================================
   CINEMATIC CAMERA EFFECT
========================================= */

let cameraPosition = 0;

window.addEventListener("scroll", () => {
    if (!shipStage || window.innerWidth < 600) return;

    cameraPosition = window.scrollY * 0.04;

    shipStage.style.marginTop =
        cameraPosition + "px";
});

/* =========================================
   INITIALIZE WORLD
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    showScene(1);

    if (ship) {
        ship.style.transformOrigin = "center center";
    }
});
/* =========================================
   BACKGROUND MUSIC SYSTEM
========================================= */

const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

let musicPlaying = false;

function toggleMusic() {
    if (!backgroundMusic) return;

    if (!musicPlaying) {
        backgroundMusic.volume = 0.45;

        backgroundMusic.play().then(() => {
            musicPlaying = true;

            if (musicButton) {
                musicButton.textContent = "🎵 MUSIC ON";
            }
        }).catch(error => {
            console.log("Music playback failed:", error);
        });

    } else {
        backgroundMusic.pause();
        musicPlaying = false;

        if (musicButton) {
            musicButton.textContent = "🔇 MUSIC OFF";
        }
    }
}
