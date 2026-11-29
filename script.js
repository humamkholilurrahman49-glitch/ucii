
/* =========================================
   THE SECRET VOYAGE OF UCII
   MAIN VOYAGE CONTROLLER
========================================= */

let currentScene = 1;
let pearlAnswer = Math.floor(Math.random() * 3) + 1;
let pearlFound = false;

const totalScenes = 12;

const world = document.getElementById("voyage-world");
const ship = document.getElementById("voyage-ship");
const shipStage = document.getElementById("ship-stage");

/* =========================================
   TIME OF DAY
========================================= */

function getTimeOfDay(sceneNumber) {
    if (sceneNumber <= 3) {
        return "time-morning";
    }

    if (sceneNumber <= 6) {
        return "time-noon";
    }

    if (sceneNumber <= 9) {
        return "time-sunset";
    }

    return "time-night";
}

function updateTime(sceneNumber) {
    const timeClass = getTimeOfDay(sceneNumber);

    world.classList.remove(
        "time-morning",
        "time-noon",
        "time-sunset",
        "time-night"
    );

    world.classList.add(timeClass);
}

/* =========================================
   UPDATE PROGRESS
========================================= */

function updateProgress(sceneNumber) {
    const counter = document.getElementById("scene-counter");
    const progress = document.getElementById("progress-fill");

    counter.textContent =
        String(sceneNumber).padStart(2, "0") +
        " / " +
        String(totalScenes).padStart(2, "0");

    progress.style.width =
        (sceneNumber / totalScenes * 100) + "%";
}

/* =========================================
   SHIP MOVEMENT
========================================= */

function sailToNextScene(callback) {
    if (!shipStage) {
        callback();
        return;
    }

    shipStage.classList.add("ship-sailing");

    setTimeout(() => {
        callback();

        shipStage.classList.remove("ship-sailing");
    }, 1100);
}

/* =========================================
   SCENE NAVIGATION
========================================= */

function showScene(sceneNumber) {
    if (sceneNumber < 1 || sceneNumber > totalScenes) {
        return;
    }

    currentScene = sceneNumber;

    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const nextSceneElement =
        document.getElementById("scene-" + sceneNumber);

    if (nextSceneElement) {
        nextSceneElement.classList.add("active");
    }

    updateTime(sceneNumber);
    updateProgress(sceneNumber);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function startVoyage() {
    sailToNextScene(() => {
        showScene(2);
    });
}

function nextScene(sceneNumber) {
    sailToNextScene(() => {
        showScene(sceneNumber);
    });
}

/* =========================================
   SECRET PASSWORD
========================================= */

function checkPassword() {
    const passwordInput =
        document.getElementById("passwordInput");

    const passwordError =
        document.getElementById("passwordError");

    const password =
        passwordInput.value.trim().toLowerCase();

    if (password === "ucii") {
        passwordError.textContent = "";

        sailToNextScene(() => {
            showScene(3);
        });

    } else {
        passwordError.textContent =
            "That is not the right password. Try again!";

        passwordInput.value = "";
        passwordInput.focus();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const passwordInput =
        document.getElementById("passwordInput");

    if (passwordInput) {
        passwordInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                checkPassword();
            }
        });
    }

    showScene(1);
});

/* =========================================
   PEARL LAGOON GAME
========================================= */

function findPearl(choice) {
    if (pearlFound) {
        return;
    }

    const shells = document.querySelectorAll(".shell");
    const message = document.getElementById("pearlMessage");

    if (choice === pearlAnswer) {
        pearlFound = true;

        message.textContent =
            "You found the hidden pearl! ✨";

        shells[choice - 1].textContent = "✦";

        shells.forEach(shell => {
            shell.disabled = true;
        });

    } else {
        message.textContent =
            "Not this shell! Try another one.";

        shells[choice - 1].textContent = "×";
        shells[choice - 1].disabled = true;
    }
}

function resetPearlGame() {
    pearlAnswer = Math.floor(Math.random() * 3) + 1;
    pearlFound = false;

    const shells = document.querySelectorAll(".shell");
    const message = document.getElementById("pearlMessage");

    shells.forEach(shell => {
        shell.textContent = "♡";
        shell.disabled = false;
    });

    message.textContent =
        "Choose one mysterious shell!";
}

/* =========================================
   MESSAGE IN A BOTTLE
========================================= */

function openLetter() {
    const letter =
        document.getElementById("secretLetter");

    letter.classList.toggle("show");
}

/* =========================================
   RESTART VOYAGE
========================================= */

function restartVoyage() {
    resetPearlGame();

    document.getElementById("passwordInput").value = "";
    document.getElementById("passwordError").textContent = "";

    document.getElementById("secretLetter").classList.remove("show");

    sailToNextScene(() => {
        showScene(1);
    });
}
