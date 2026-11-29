/* =========================================
   THE SECRET VOYAGE OF UCII
   INTERACTIVE GAME SYSTEM
========================================= */

let currentScene = 1;
let isTransitioning = false;
let musicPlaying = false;

const world = document.getElementById("voyage-world");
const shipStage = document.getElementById("ship-stage");
const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");


// =========================================
// 1. LOADING SCREEN (VERSI ANTI-STUCK)
// =========================================

function startLoading() {
    const loadingScreen = document.getElementById("loading-screen");
    const progress = document.getElementById("loading-progress");
    const percent = document.getElementById("loading-percent");
    const startButton = document.getElementById("start-button");
    const smallHint = document.querySelector(".small-hint");

    if (!loadingScreen) return;

    let value = 0;
    
    // Perhitungan waktu otomatis selesai dalam waktu sekitar 2 detik
    const intervalTime = 20; 
    const increment = 1;

    const loadingInterval = setInterval(() => {
        value += increment;

        if (value >= 100) {
            value = 100;
            clearInterval(loadingInterval);

            if (progress) progress.style.width = "100%";
            if (percent) percent.textContent = "100%";

            setTimeout(() => {
                loadingScreen.classList.add("finished");

                setTimeout(() => {
                    if (startButton) startButton.classList.remove("hidden");
                    if (smallHint) smallHint.textContent = "Semua sudah siap. Saatnya berlayar!";
                }, 500);

            }, 400);

        } else {
            if (progress) progress.style.width = value + "%";
            if (percent) percent.textContent = value + "%";
        }

    }, intervalTime);
       }

// =========================================
// 2. TIME OF DAY
// =========================================

function updateTime(sceneNumber) {
    if (!world) return;

    world.classList.remove(
        "time-morning",
        "time-noon",
        "time-sunset",
        "time-night"
    );

    if (sceneNumber <= 3) {
        world.classList.add("time-morning");
    } else if (sceneNumber <= 6) {
        world.classList.add("time-noon");
    } else if (sceneNumber <= 9) {
        world.classList.add("time-sunset");
    } else {
        world.classList.add("time-night");
    }
}


// =========================================
// 3. PROGRESS
// =========================================

function updateProgress(sceneNumber) {
    const counter = document.getElementById("scene-counter");
    const fill = document.getElementById("progress-fill");

    if (counter) counter.textContent = `SCENE ${sceneNumber} / 12`;
    if (fill) {
        const percentage = (sceneNumber / 12) * 100;
        fill.style.width = percentage + "%";
    }
}


// =========================================
// 4. SHOW SCENE
// =========================================

function showScene(sceneNumber) {
    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const targetScene = document.getElementById(`scene-${sceneNumber}`);
    if (!targetScene) return;

    targetScene.classList.add("active");
    currentScene = sceneNumber;

    updateTime(sceneNumber);
    updateProgress(sceneNumber);
}


// =========================================
// 5. SHIP TRANSITION
// =========================================

async function sailToScene(sceneNumber) {
    if (isTransitioning || !shipStage) return;

    isTransitioning = true;

    try {
        const exitAnimation = shipStage.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(110vw)" }
            ],
            {
                duration: 1000,
                easing: "ease-in-out",
                fill: "forwards"
            }
        );

        await exitAnimation.finished;
        showScene(sceneNumber);

        const enterAnimation = shipStage.animate(
            [
                { transform: "translateX(-110vw)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 1300,
                easing: "ease-out",
                fill: "forwards"
            }
        );

        await enterAnimation.finished;
        enterAnimation.cancel();
        shipStage.style.transform = "translateX(0)";

    } catch (error) {
        showScene(sceneNumber);
    }

    isTransitioning = false;
}


// =========================================
// 6. START VOYAGE
// =========================================

function startVoyage() {
    if (isTransitioning) return;

    if (backgroundMusic && !musicPlaying) {
        backgroundMusic.volume = 0.45;

        backgroundMusic.play().then(() => {
            musicPlaying = true;
            if (musicButton) musicButton.textContent = "MUSIC: ON";
        }).catch(() => {
            musicPlaying = false;
        });
    }

    sailToScene(2);
}


// =========================================
// 7. NEXT SCENE
// =========================================

function nextScene(sceneNumber) {
    if (isTransitioning) return;
    if (sceneNumber < 1 || sceneNumber > 12) return;
    sailToScene(sceneNumber);
}


// =========================================
// 8. PASSWORD SYSTEM
// =========================================

const funnyErrors = [
    "Waduh, kapten salah kunci kapal nih 😭",
    "Password-nya belum cocok, coba lagi!",
    "Gerbangnya belum kenal sama kamu wkwk.",
    "Hampir! Jangan menyerah, Kapten!",
    "Aduh, kapal sampai bingung dengarnya 😭"
];

function checkPassword() {
    const input = document.getElementById("passwordInput");
    const error = document.getElementById("passwordError");
    const nextButton = document.getElementById("next-2");

    if (!input || !error) return;

    const password = input.value.trim().toLowerCase();

    if (password === "ucii") {
        error.textContent = "Yeay! Gerbang rahasia berhasil dibuka! ✨";
        input.disabled = true;

        const passwordBtn = document.querySelector(".password-area button");
        if (passwordBtn) passwordBtn.disabled = true;

        if (nextButton) nextButton.classList.remove("hidden");
    } else {
        const randomMessage = funnyErrors[
            Math.floor(Math.random() * funnyErrors.length)
        ];

        error.textContent = randomMessage;
        input.value = "";
        input.style.animation = "none";
        void input.offsetWidth;
        input.style.animation = "shake 0.4s ease";
    }
}

const passwordInputEl = document.getElementById("passwordInput");
if (passwordInputEl) {
    passwordInputEl.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkPassword();
        }
    });
}


// =========================================
// 9. BOARDING TICKET
// =========================================

function revealTicket() {
    const ticket = document.getElementById("boarding-ticket");
    const button = document.getElementById("ticket-button");
    const next = document.getElementById("next-3");

    if (ticket) ticket.classList.add("opened");
    if (button) button.classList.add("hidden");
    if (next) next.classList.remove("hidden");
}


// =========================================
// 10. SHIP BELL
// =========================================

let bellActivated = false;

function ringBell() {
    if (bellActivated) return;
    bellActivated = true;

    const bell = document.getElementById("ship-bell");
    const button = document.getElementById("bell-button");
    const feedback = document.getElementById("bell-feedback");
    const next = document.getElementById("next-4");

    if (bell) {
        bell.textContent = "🔔";
        bell.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(25deg)" },
                { transform: "rotate(-25deg)" },
                { transform: "rotate(15deg)" },
                { transform: "rotate(0deg)" }
            ],
            {
                duration: 700,
                easing: "ease-in-out"
            }
        );
    }

    if (feedback) feedback.textContent = "TENG! Semua awak kapal sudah siap berlayar! ⚓";
    if (button) button.classList.add("hidden");

    setTimeout(() => {
        if (next) next.classList.remove("hidden");
    }, 1200);
}


// =========================================
// 11. MYSTERY ISLAND
// =========================================

let foundObjects = [];

function findObject(number) {
    if (foundObjects.includes(number)) return;

    foundObjects.push(number);

    const buttons = document.querySelectorAll(".explore-item");
    const button = buttons[number - 1];

    if (button) {
        button.classList.add("found");
        button.disabled = true;
        button.textContent = "✓";
    }

    const exploreCounter = document.getElementById("explore-counter");
    if (exploreCounter) {
        exploreCounter.textContent = `Benda ditemukan: ${foundObjects.length}/3`;
    }

    const feedback = document.getElementById("explore-feedback");
    if (feedback) feedback.textContent = "Satu benda berhasil ditemukan! ✨";

    if (foundObjects.length === 3) {
        if (feedback) feedback.textContent = "Hebat! Semua benda rahasia berhasil ditemukan!";
        const next5 = document.getElementById("next-5");
        if (next5) next5.classList.remove("hidden");
    }
}


// =========================================
// 12. PEARL LAGOON
// =========================================

let pearlFound = false;

function findPearl(number) {
    if (pearlFound) return;

    const result = document.getElementById("pearl-result");
    const buttons = document.querySelectorAll(".pearl-option");

    if (number === 2) {
        pearlFound = true;
        if (result) result.textContent = "YEAY! Kamu menemukan mutiara ajaib! 💎";

        if (buttons[1]) {
            buttons[1].classList.add("found");
            buttons[1].disabled = true;
            buttons[1].innerHTML = "💎";
        }

        buttons.forEach((button, index) => {
            if (index !== 1) button.disabled = true;
        });

        setTimeout(() => {
            const next6 = document.getElementById("next-6");
            if (next6) next6.classList.remove("hidden");
        }, 1200);

    } else {
        if (result) result.textContent = "Belum tepat, Kapten! Coba mutiara yang lain 😁";
    }
}


// =========================================
// 13. SUNSET LANTERN
// =========================================

let lanternActivated = false;

function activateLantern() {
    if (lanternActivated) return;
    lanternActivated = true;

    const lantern = document.getElementById("voyage-lantern");
    const button = document.getElementById("lantern-button");
    const feedback = document.getElementById("lantern-feedback");

    if (lantern) {
        lantern.textContent = "🏮";
        lantern.style.filter = "drop-shadow(0 0 35px #ffd77c)";
    }

    if (feedback) feedback.textContent = "Lentera menyala! Jalur senja kini terlihat terang.";
    if (button) button.classList.add("hidden");

    setTimeout(() => {
        const next7 = document.getElementById("next-7");
        if (next7) next7.classList.remove("hidden");
    }, 1200);
}


// =========================================
// 14. STARRY SEA PUZZLE
// =========================================

let starSolved = false;

function chooseStar(number) {
    if (starSolved) return;

    const feedback = document.getElementById("star-feedback");

    if (number === 2) {
        starSolved = true;
        if (feedback) feedback.textContent = "Benar! Kamu berhasil membaca pola bintang! ⭐";

        document.querySelectorAll(".star-options button").forEach(button => {
            button.disabled = true;
        });

        setTimeout(() => {
            const next8 = document.getElementById("next-8");
            if (next8) next8.classList.remove("hidden");
        }, 1200);

    } else {
        if (feedback) feedback.textContent = "Belum cocok. Perhatikan pola bintangnya lagi!";
    }
}


// =========================================
// 15. MYSTERY BOTTLE
// =========================================

let bottleFound = false;

function chooseBottle(number) {
    if (bottleFound) return;

    const feedback = document.getElementById("bottle-feedback");

    if (number === 3) {
        bottleFound = true;
        if (feedback) feedback.textContent = "Tepat! Botol ini berisi petunjuk menuju pulau rahasia!";

        const buttons = document.querySelectorAll(".bottle-options button");
        buttons.forEach((button, index) => {
            button.disabled = true;
            if (index === 2) {
                button.textContent = "✨";
            }
        });

        setTimeout(() => {
            const next9 = document.getElementById("next-9");
            if (next9) next9.classList.remove("hidden");
        }, 1200);

    } else {
        if (feedback) feedback.textContent = "Bukan yang itu, Kapten. Coba botol lainnya!";
    }
}


// =========================================
// 16. SECRET KEY
// =========================================

let secretKeyFound = false;

function findSecretKey(number) {
    if (secretKeyFound) return;

    const feedback = document.getElementById("key-feedback");

    if (number === 3) {
        secretKeyFound = true;
        if (feedback) feedback.textContent = "KUNCI DITEMUKAN! Gerbang rahasia siap dibuka! 🗝️";

        const buttons = document.querySelectorAll(".hidden-key-area button");
        buttons.forEach((button, index) => {
            button.disabled = true;
            if (index === 2) {
                button.textContent = "✨";
            }
        });

        setTimeout(() => {
            const next10 = document.getElementById("next-10");
            if (next10) next10.classList.remove("hidden");
        }, 1200);

    } else {
        if (feedback) feedback.textContent = "Belum ketemu. Coba periksa benda yang lain!";
    }
}


// =========================================
// 17. FINAL TREASURE & BIRTHDAY SURPRISE / GALLERY
// =========================================

let collectedGems = [];
let treasureOpened = false;

function collectGem(number, btnElement) {
    if (collectedGems.includes(number)) return;

    collectedGems.push(number);

    if (btnElement) {
        btnElement.classList.add("collected");
        btnElement.disabled = true;
        btnElement.textContent = "✓";
    }

    const gemCounter = document.getElementById("gem-counter");
    if (gemCounter) gemCounter.textContent = `Permata: ${collectedGems.length}/3`;

    const feedback = document.getElementById("treasure-feedback");
    if (feedback) feedback.textContent = "Satu permata berhasil dikumpulkan!";

    if (collectedGems.length === 3) {
        if (feedback) {
            feedback.textContent = "Luar biasa! Semua permata terkumpul. Klik peti harta karun 🎁 untuk membuka kejutan!";
        }
        
        const chest = document.getElementById("treasure-chest");
        if (chest) chest.style.cursor = "pointer";
    }
}

function openTreasureChest() {
    if (collectedGems.length < 3) {
        const chest = document.getElementById("treasure-chest");
        if (chest) {
            chest.style.animation = "shake 0.4s ease";
            setTimeout(() => chest.style.animation = "objectFloat 3s ease-in-out infinite", 400);
        }
        const feedback = document.getElementById("treasure-feedback");
        if (feedback) feedback.textContent = "Kumpulkan 3 permata terlebih dahulu untuk membuka peti!";
        return;
    }

    if (!treasureOpened) {
        treasureOpened = true;
        const chest = document.getElementById("treasure-chest");
        if (chest) chest.textContent = "✨👑✨";

        const treasureDesc = document.getElementById("treasure-desc");
        if (treasureDesc) treasureDesc.classList.add("hidden");

        const gemList = document.getElementById("gem-list");
        if (gemList) gemList.classList.add("hidden");

        const gemCounter = document.getElementById("gem-counter");
        if (gemCounter) gemCounter.classList.add("hidden");

        const feedback = document.getElementById("treasure-feedback");
        if (feedback) feedback.textContent = "Harta karun rahasia terbuka!";
        
        const hbdWrapper = document.getElementById("hbd-surprise-wrapper");
        if (hbdWrapper) hbdWrapper.classList.remove("hidden");

        const next11 = document.getElementById("next-11");
        if (next11) next11.classList.remove("hidden");
        
        renderSavedVoyagePhotos();
    }
}


// --- FUNGSI GALERI FOTO (LOCALSTORAGE) ---
function previewFileName() {
    const input = document.getElementById("photoInput");
    const label = document.getElementById("selected-file-label");
    if (input && input.files && input.files[0] && label) {
        label.textContent = "Terpilih: " + input.files[0].name;
    }
}

function addVoyagePhoto() {
    const fileInput = document.getElementById("photoInput");
    const captionInput = document.getElementById("captionInput");
    if (!fileInput || !captionInput) return;

    const file = fileInput.files[0];
    const caption = captionInput.value.trim() || "Kenangan Indah ✨";

    if (!file) {
        alert("Pilih foto terlebih dahulu ya, Kapten!");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const photoData = {
            id: Date.now(),
            src: e.target.result,
            caption: caption
        };

        try {
            const photos = JSON.parse(localStorage.getItem("ucii_voyage_gallery")) || [];
            photos.push(photoData);
            localStorage.setItem("ucii_voyage_gallery", JSON.stringify(photos));
            appendPhotoCard(photoData);

            fileInput.value = "";
            captionInput.value = "";
            const label = document.getElementById("selected-file-label");
            if (label) label.textContent = "Foto berhasil disimpan!";
        } catch (err) {
            alert("Ukuran file foto terlalu besar untuk memori browser. Gunakan foto yang lebih kecil ya!");
        }
    };
    reader.readAsDataURL(file);
}

function appendPhotoCard(photo) {
    const grid = document.getElementById("voyagePhotoGrid");
    if (!grid) return;

    const card = document.createElement("div");
    card.className = "voyage-polaroid";
    card.setAttribute("data-id", photo.id);

    card.innerHTML = `
        <button class="btn-delete-photo" onclick="removeVoyagePhoto(${photo.id})" title="Hapus">×</button>
        <img src="${photo.src}" alt="Memory">
        <p>${photo.caption}</p>
    `;

    grid.appendChild(card);
}

function renderSavedVoyagePhotos() {
    const photos = JSON.parse(localStorage.getItem("ucii_voyage_gallery")) || [];
    const grid = document.getElementById("voyagePhotoGrid");
    if (!grid) return;
    grid.innerHTML = "";
    photos.forEach(photo => appendPhotoCard(photo));
}

function removeVoyagePhoto(id) {
    let photos = JSON.parse(localStorage.getItem("ucii_voyage_gallery")) || [];
    photos = photos.filter(p => p.id !== id);
    localStorage.setItem("ucii_voyage_gallery", JSON.stringify(photos));

    const el = document.querySelector(`.voyage-polaroid[data-id="${id}"]`);
    if (el) el.remove();
}


// =========================================
// 18. MUSIC CONTROL
// =========================================

async function toggleMusic() {
    if (!backgroundMusic || !musicButton) return;

    if (musicPlaying) {
        backgroundMusic.pause();
        musicPlaying = false;
        musicButton.textContent = "MUSIC: OFF";
    } else {
        try {
            await backgroundMusic.play();
            musicPlaying = true;
            musicButton.textContent = "MUSIC: ON";
// Langsung jalankan fungsi tanpa menunggu DOMContentLoaded
startLoading();
