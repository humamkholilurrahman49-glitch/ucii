
/* ==========================================
   THE SECRET VOYAGE OF UCII
   CINEMATIC VOYAGE ENGINE
========================================== */

let currentScene = 1;
let pearlFound = false;
let isTransitioning = false;

const totalScenes = 12;

const world = document.getElementById("voyage-world");
const shipStage = document.getElementById("ship-stage");
const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

/* ==========================================
   TIME OF DAY
========================================== */

function getTimeOfDay(number) {
    if (number <= 3) return "morning";
    if (number <= 6) return "noon";
    if (number <= 9) return "sunset";
    return "night";
}

function updateTime(number) {
    if (!world) return;

    world.classList.remove(
        "time-morning",
        "time-noon",
        "time-sunset",
        "time-night"
    );

    world.classList.add("time-" + getTimeOfDay(number));
}

/* ==========================================
   PROGRESS
========================================== */

function updateProgress(number) {
    const counter = document.getElementById("scene-counter");
    const fill = document.getElementById("progress-fill");

    if (counter) {
        counter.textContent = `SCENE ${number} / ${totalScenes}`;
    }

    if (fill) {
        fill.style.width = `${number / totalScenes * 100}%`;
    }
}

/* ==========================================
   SCENE DISPLAY
========================================== */

function showScene(number) {
    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const target = document.getElementById("scene-" + number);

    if (target) {
        target.classList.add("active");
    }

    currentScene = number;

    updateTime(number);
    updateProgress(number);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* ==========================================
   CINEMATIC SHIP JOURNEY
========================================== */

function sailToNextScene(callback) {
    if (isTransitioning) return;

    isTransitioning = true;

    if (!shipStage) {
        callback();
        isTransitioning = false;
        return;
    }

    shipStage.classList.remove("ship-entering");
    shipStage.classList.add("ship-sailing");

    setTimeout(() => {
        callback();

        shipStage.classList.remove("ship-sailing");
        shipStage.classList.add("ship-entering");

        setTimeout(() => {
            shipStage.classList.remove("ship-entering");
            isTransitioning = false;
        }, 1300);

    }, 1100);
}

/* ==========================================
   START VOYAGE
========================================== */

function startVoyage() {
    sailToNextScene(() => {
        showScene(2);
    });
}

/* ==========================================
   NEXT SCENE
========================================== */

function nextScene(number) {
    if (number < 1 || number > totalScenes) return;

    sailToNextScene(() => {
        showScene(number);
    });
}

/* ==========================================
   PASSWORD
========================================== */

function checkPassword() {
    const input = document.getElementById("passwordInput");
    const error = document.getElementById("passwordError");

    if (!input) return;

    if (input.value.trim().toLowerCase() === "ucii") {
        if (error) error.textContent = "";

        sailToNextScene(() => {
            showScene(3);
        });

    } else {
        if (error) {
            error.textContent = "Oops! Try again, little explorer.";
        }

        input.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-7px)" },
                { transform: "translateX(7px)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 350
            }
        );
    }
}

/* ==========================================
   PASSWORD ENTER KEY
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("passwordInput");

    if (input) {
        input.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                checkPassword();
            }
        });
    }
});

/* ==========================================
   PEARL GAME
========================================== */

function findPearl(number) {
    if (pearlFound) return;

    const result = document.getElementById("pearl-result");

    if (number === 2) {
        pearlFound = true;

        if (result) {
            result.textContent = "✨ You found the magical pearl! ✨";
        }

        document.querySelectorAll(".pearl-option").forEach(button => {
            button.disabled = true;
        });

    } else {
        if (result) {
            result.textContent = "Not here! Try another pearl.";
        }
    }
}

function resetPearlGame() {
    pearlFound = false;

    const result = document.getElementById("pearl-result");

    if (result) result.textContent = "";

    document.querySelectorAll(".pearl-option").forEach(button => {
        button.disabled = false;
    });
}

/* ==========================================
   SECRET LETTER
========================================== */

function openLetter() {
    const letter = document.getElementById("birthday-letter");

    if (letter) {
        letter.classList.toggle("show");
    }
}

/* ==========================================
   BACKGROUND MUSIC
========================================== */

let musicPlaying = false;

async function toggleMusic() {
    if (!backgroundMusic || !musicButton) {
        alert("Audio atau tombol musik tidak ditemukan!");
        return;
    }

    if (!musicPlaying) {
        try {
            backgroundMusic.volume = 0.5;

            await backgroundMusic.play();

            musicPlaying = true;
            musicButton.textContent = "🔇 MUSIC OFF";

        } catch (error) {
            console.error("Music error:", error);
            alert("Musik gagal diputar. Periksa file MP3.");
        }

    } else {
        backgroundMusic.pause();

        musicPlaying = false;
        musicButton.textContent = "🎵 MUSIC ON";
    }
}

/* ==========================================
   RESTART
========================================== */

function restartVoyage() {
    pearlFound = false;
    resetPearlGame();

    sailToNextScene(() => {
        showScene(1);
    });
}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    showScene(1);

    if (backgroundMusic) {
        backgroundMusic.volume = 0.5;
    }
});
   
