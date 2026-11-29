
/* =========================================
   THE SECRET VOYAGE OF UCII
   JAVASCRIPT - COMPLETE 12 SCENES
========================================= */

// SCENE NAVIGATION

let currentScene = 1;

function showScene(sceneNumber) {
  const scenes = document.querySelectorAll(".scene");

  scenes.forEach(scene => {
    scene.classList.remove("active");
  });

  const targetScene = document.getElementById("scene-" + sceneNumber);

  if (targetScene) {
    targetScene.classList.add("active");
    currentScene = sceneNumber;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
}

// START VOYAGE

function startVoyage() {
  showScene(2);
}

// NEXT SCENE

function nextScene(sceneNumber) {
  if (sceneNumber >= 1 && sceneNumber <= 12) {
    showScene(sceneNumber);
  }
}

// PASSWORD GATE

function checkPassword() {
  const input = document.getElementById("passwordInput");
  const error = document.getElementById("passwordError");

  const password = input.value.trim().toLowerCase();

  if (password === "ucii") {
    error.style.display = "none";
    input.value = "";

    showScene(3);
  } else {
    error.style.display = "block";
    input.value = "";
    input.focus();
  }
}

// ENTER KEY FOR PASSWORD

document.addEventListener("DOMContentLoaded", function() {
  const passwordInput = document.getElementById("passwordInput");

  if (passwordInput) {
    passwordInput.addEventListener("keydown", function(event) {
      if (event.key === "Enter") {
        checkPassword();
      }
    });
  }
});

// PEARL LAGOON GAME

let pearlLocation = Math.floor(Math.random() * 3) + 1;
let pearlFound = false;

function findPearl(shellNumber) {
  const result = document.getElementById("pearlResult");
  const shells = document.querySelectorAll(".shell");

  if (pearlFound) {
    result.textContent =
      "You already found the hidden treasure!";

    return;
  }

  if (shellNumber === pearlLocation) {
    result.textContent =
      "✨ AMAZING! You found the magical pearl! ✨";

    shells[shellNumber - 1].textContent = "💎";

    pearlFound = true;
  } else {
    result.textContent =
      "Not this shell, traveler. Try another one!";

    shells[shellNumber - 1].textContent = "🐚";

    shells[shellNumber - 1].style.opacity = "0.5";
    shells[shellNumber - 1].disabled = true;
  }
}

// RESET PEARL GAME

function resetPearlGame() {
  pearlLocation = Math.floor(Math.random() * 3) + 1;
  pearlFound = false;

  const result = document.getElementById("pearlResult");
  const shells = document.querySelectorAll(".shell");

  result.textContent =
    "The treasure is waiting to be discovered...";

  shells.forEach(shell => {
    shell.textContent = "🐚";
    shell.style.opacity = "1";
    shell.disabled = false;
  });
}

// MESSAGE IN A BOTTLE

function openLetter() {
  const letter = document.getElementById("letterContent");

  if (letter.style.display === "block") {
    letter.style.display = "none";
  } else {
    letter.style.display = "block";

    letter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

// RESTART VOYAGE

function restartVoyage() {
  resetPearlGame();

  const letter = document.getElementById("letterContent");

  if (letter) {
    letter.style.display = "none";
  }

  const error = document.getElementById("passwordError");

  if (error) {
    error.style.display = "none";
  }

  showScene(1);
}

// INITIALIZE

document.addEventListener("DOMContentLoaded", function() {
  showScene(1);
});


