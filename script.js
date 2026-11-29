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
// 1. LOADING SCREEN
// =========================================

function startLoading() {
    const loadingScreen = document.getElementById("loading-screen");
    const progress = document.getElementById("loading-progress");
    const percent = document.getElementById("loading-percent");

    let value = 0;

    const loadingInterval = setInterval(() => {
        value += Math.floor(Math.random() * 4) + 1;

        if (value >= 100) {
            value = 100;
            clearInterval(loadingInterval);

            progress.style.width = "100%";
            percent.textContent = "100%";

            setTimeout(() => {
                loadingScreen.classList.add("finished");

                setTimeout(() => {
                    document.getElementById("start-button")
                        .classList.remove("hidden");
                    
                    document.querySelector(".small-hint").textContent =
                        "Semua sudah siap. Saatnya berlayar!";
                }, 900);

            }, 700);

        } else {
            progress.style.width = value + "%";
            percent.textContent = value + "%";
        }

    }, 45);
}


// =========================================
// 2. TIME OF DAY
// =========================================

function updateTime(sceneNumber) {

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

    counter.textContent = `SCENE ${sceneNumber} / 12`;

    const percentage = (sceneNumber / 12) * 100;
    fill.style.width = percentage + "%";
}


// =========================================
// 4. SHOW SCENE
// =========================================

function showScene(sceneNumber) {

    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const targetScene = document.getElementById(
        `scene-${sceneNumber}`
    );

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

    if (isTransitioning) return;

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

    // Musik mulai setelah interaksi pemain.
    if (backgroundMusic && !musicPlaying) {
        backgroundMusic.volume = 0.45;

        backgroundMusic.play().then(() => {
            musicPlaying = true;
            musicButton.textContent = "MUSIC: ON";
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

    const password = input.value.trim().toLowerCase();

    if (password === "ucii") {

        error.textContent = "Yeay! Gerbang rahasia berhasil dibuka! ✨";

        input.disabled = true;

        document.querySelector(".password-area button").disabled = true;

        nextButton.classList.remove("hidden");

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


// Bisa tekan Enter untuk mengecek password.

document.getElementById("passwordInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            checkPassword();
        }

    });


// =========================================
// 9. BOARDING TICKET
// =========================================

function revealTicket() {

    const ticket = document.getElementById("boarding-ticket");
    const button = document.getElementById("ticket-button");
    const next = document.getElementById("next-3");

    ticket.classList.add("opened");

    button.classList.add("hidden");

    next.classList.remove("hidden");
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

    feedback.textContent =
        "TENG! Semua awak kapal sudah siap berlayar! ⚓";

    button.classList.add("hidden");

    setTimeout(() => {
        next.classList.remove("hidden");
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

    button.classList.add("found");
    button.disabled = true;
    button.textContent = "✓";

    document.getElementById("explore-counter").textContent =
        `Benda ditemukan: ${foundObjects.length}/3`;

    const feedback = document.getElementById("explore-feedback");

    feedback.textContent = "Satu benda berhasil ditemukan! ✨";

    if (foundObjects.length === 3) {

        feedback.textContent =
            "Hebat! Semua benda rahasia berhasil ditemukan!";

        document.getElementById("next-5")
            .classList.remove("hidden");
    }
}


// =========================================
// 12. PEARL LAGOON
// =========================================

let pearlFound = false;

function findPearl(number) {

    if (pearlFound) return;

    const result = document.getElementById("pearl-result");

    if (number === 2) {

        pearlFound = true;

        result.textContent =
            "YEAY! Kamu menemukan mutiara ajaib! 💎";

        const buttons = document.querySelectorAll(".pearl-option");

        buttons[1].classList.add("found");
        buttons[1].disabled = true;
        buttons[1].innerHTML = "💎";

        buttons.forEach((button, index) => {
            if (index !== 1) button.disabled = true;
        });

        setTimeout(() => {
            document.getElementById("next-6")
                .classList.remove("hidden");
        }, 1200);

    } else {

        result.textContent =
            "Belum tepat, Kapten! Coba mutiara yang lain 😁";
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

    lantern.textContent = "🏮";
    lantern.style.filter =
        "drop-shadow(0 0 35px #ffd77c)";

    feedback.textContent =
        "Lentera menyala! Jalur senja kini terlihat terang.";

    button.classList.add("hidden");

    setTimeout(() => {
        document.getElementById("next-7")
            .classList.remove("hidden");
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

        feedback.textContent =
            "Benar! Kamu berhasil membaca pola bintang! ⭐";

        document.querySelectorAll(".star-options button")
            .forEach(button => button.disabled = true);

        setTimeout(() => {
            document.getElementById("next-8")
                .classList.remove("hidden");
        }, 1200);

    } else {

        feedback.textContent =
            "Belum cocok. Perhatikan pola bintangnya lagi!";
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

        feedback.textContent =
            "Tepat! Botol ini berisi petunjuk menuju pulau rahasia!";

        const buttons = document.querySelectorAll(
            ".bottle-options button"
        );

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === 2) {
                button.textContent = "✨";
            }
        });

        setTimeout(() => {
            document.getElementById("next-9")
                .classList.remove("hidden");
        }, 1200);

    } else {

        feedback.textContent =
            "Bukan yang itu, Kapten. Coba botol lainnya!";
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

        feedback.textContent =
            "KUNCI DITEMUKAN! Gerbang rahasia siap dibuka! 🗝️";

        const buttons = document.querySelectorAll(
            ".hidden-key-area button"
        );

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === 2) {
                button.textContent = "✨";
            }
        });

        setTimeout(() => {
            document.getElementById("next-10")
                .classList.remove("hidden");
        }, 1200);

    } else {

        feedback.textContent =
            "Belum ketemu. Coba periksa benda yang lain!";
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

    // Jika dipanggil dari tombol permata biasa
    if (btnElement) {
        btnElement.classList.add("collected");
        btnElement.disabled = true;
        btnElement.textContent = "✓";
    }

    document.getElementById("gem-counter").textContent =
        `Permata: ${collectedGems.length}/3`;

    const feedback = document.getElementById("treasure-feedback");

    feedback.textContent = "Satu permata berhasil dikumpulkan!";

    if (collectedGems.length === 3) {
        feedback.textContent =
            "Luar biasa! Semua permata terkumpul. Klik peti harta karun 🎁 untuk membuka kejutan!";
        
        // Buat peti bisa diklik untuk membuka surat & galeri
        const chest = document.getElementById("treasure-chest");
        chest.style.cursor = "pointer";
    }
}

// Fungsi khusus membuka peti harta karun dan menampilkan surprise HBD + Galeri Foto
function openTreasureChest() {
    if (collectedGems.length < 3) {
        const chest = document.getElementById("treasure-chest");
        chest.style.animation = "shake 0.4s ease";
        setTimeout(() => chest.style.animation = "objectFloat 3s ease-in-out infinite", 400);
        document.getElementById("treasure-feedback").textContent = "Kumpulkan 3 permata terlebih dahulu untuk membuka peti!";
        return;
    }

    if (!treasureOpened) {
        treasureOpened = true;
        document.getElementById("treasure-chest").textContent = "✨👑✨";
        document.getElementById("treasure-desc").classList.add("hidden");
        document.getElementById("gem-list").classList.add("hidden");
        document.getElementById("gem-counter").classList.add("hidden");
        document.getElementById("treasure-feedback").textContent = "Harta karun rahasia terbuka!";
        
        // Tampilkan kartu ucapan HBD & galeri foto
        document.getElementById("hbd-surprise-wrapper").classList.remove("hidden");
        document.getElementById("next-11").classList.remove("hidden");
        
        renderSavedVoyagePhotos();
    }
}


// --- FUNGSI GALERI FOTO (LOCALSTORAGE) ---
function previewFileName() {
    const input = document.getElementById("photoInput");
    const label = document.getElementById("selected-file-label");
    if (input.files && input.files[0]) {
        label.textContent = "Terpilih: " + input.files[0].name;
    }
}

function addVoyagePhoto() {
    const fileInput = document.getElementById("photoInput");
    const captionInput = document.getElementById("captionInput");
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

        const photos = JSON.parse(localStorage.getItem("ucii_voyage_gallery")) || [];
        photos.push(photoData);

        try {
            localStorage.setItem("ucii_voyage_gallery", JSON.stringify(photos));
            appendPhotoCard(photoData);

            // Reset input
            fileInput.value = "";
            captionInput.value = "";
            document.getElementById("selected-file-label").textContent = "Foto berhasil disimpan!";
        } catch (err) {
            alert("Ukuran file foto terlalu besar untuk memori browser. Gunakan foto yang lebih kecil ya!");
        }
    };
    reader.readAsDataURL(file);
}

function appendPhotoCard(photo) {
    const grid = document.getElementById("voyagePhotoGrid");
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

        } catch (error) {

            musicButton.textContent = "MUSIC ERROR";

            setTimeout(() => {
                musicButton.textContent = "MUSIC: OFF";
            }, 1800);
        }
    }
}


// =========================================
// 19. RESTART GAME
// =========================================

function restartVoyage() {

    if (isTransitioning) return;

    // Reset password
    const passwordInput = document.getElementById("passwordInput");
    if (passwordInput) {
        passwordInput.value = "";
        passwordInput.disabled = false;
    }

    const passwordError = document.getElementById("passwordError");
    if (passwordError) passwordError.textContent = "";

    const passwordBtn = document.querySelector(".password-area button");
    if (passwordBtn) passwordBtn.disabled = false;

    // Reset all next buttons
    document.querySelectorAll(".next-button").forEach(button => {
        button.classList.add("hidden");
    });

    // Reset ticket
    const boardingTicket = document.getElementById("boarding-ticket");
    if (boardingTicket) boardingTicket.classList.remove("opened");

    const ticketButton = document.getElementById("ticket-button");
    if (ticketButton) ticketButton.classList.remove("hidden");

    // Reset bell
    bellActivated = false;
    const bell = document.getElementById("ship-bell");
    if (bell) bell.textContent = "🔔"; 

    const bellButton = document.getElementById("bell-button");
    if (bellButton) bellButton.classList.remove("hidden");

    const bellFeedback = document.getElementById("bell-feedback");
    if (bellFeedback) bellFeedback.textContent = "";

    // Reset exploration (Mystery Island)
    foundObjects = [];
    document.querySelectorAll(".explore-item").forEach((btn, index) => {
        btn.classList.remove("found");
        btn.disabled = false;
        btn.textContent = `Benda ${index + 1}`; // sesuaikan teks tombol aslimu jika perlu
    });

    const exploreCounter = document.getElementById("explore-counter");
    if (exploreCounter) exploreCounter.textContent = "Benda ditemukan: 0/3";

    const exploreFeedback = document.getElementById("explore-feedback");
    if (exploreFeedback) exploreFeedback.textContent = "";

    // Reset pearl lagoon
    pearlFound = false;
    document.querySelectorAll(".pearl-option").forEach((btn, index) => {
        btn.classList.remove("found");
        btn.disabled = false;
        btn.textContent = `Mutiara ${index + 1}`; // sesuaikan teks tombol aslimu
    });

    const pearlResult = document.getElementById("pearl-result");
    if (pearlResult) pearlResult.textContent = "";

    // Reset lantern
    lanternActivated = false;
    const lantern = document.getElementById("voyage-lantern");
    if (lantern) {
        lantern.textContent = "🏮";
        lantern.style.filter = "none";
    }

    const lanternButton = document.getElementById("lantern-button");
    if (lanternButton) lanternButton.classList.remove("hidden");

    const lanternFeedback = document.getElementById("lantern-feedback");
    if (lanternFeedback) lanternFeedback.textContent = "";

    // Reset star puzzle
    starSolved = false;
    document.querySelectorAll(".star-options button").forEach(btn => {
        btn.disabled = false;
    });

    const starFeedback = document.getElementById("star-feedback");
    if (starFeedback) starFeedback.textContent = "";

    // Reset bottle
    bottleFound = false;
    document.querySelectorAll(".bottle-options button").forEach((btn, index) => {
        btn.disabled = false;
        btn.textContent = `Botol ${index + 1}`;
    });

    const bottleFeedback = document.getElementById("bottle-feedback");
    if (bottleFeedback) bottleFeedback.textContent = "";

    // Reset secret key
    secretKeyFound = false;
    document.querySelectorAll(".hidden-key-area button").forEach((btn, index) => {
        btn.disabled = false;
        btn.textContent = `Area ${index + 1}`;
    });

    const keyFeedback = document.getElementById("key-feedback");
    if (keyFeedback) keyFeedback.textContent = "";

    // Reset final treasure & HBD surprise
    collectedGems = [];
    treasureOpened = false;

    const gemCounter = document.getElementById("gem-counter");
    if (gemCounter) {
        gemCounter.textContent = "Permata: 0/3";
        gemCounter.classList.remove("hidden");
    }

    const gemList = document.getElementById("gem-list");
    if (gemList) {
        gemList.classList.remove("hidden");
        gemList.querySelectorAll("button").forEach((btn, index) => {
            btn.classList.remove("collected");
            btn.disabled = false;
            btn.textContent = `Permata ${index + 1}`;
        });
    }

    const treasureChest = document.getElementById("treasure-chest");
    if (treasureChest) {
        treasureChest.textContent = "🎁";
        treasureChest.style.cursor = "default";
        treasureChest.style.animation = "objectFloat 3s ease-in-out infinite";
    }

    const treasureDesc = document.getElementById("treasure-desc");
    if (treasureDesc) treasureDesc.classList.remove("hidden");

    const treasureFeedback = document.getElementById("treasure-feedback");
    if (treasureFeedback) treasureFeedback.textContent = "";

    const hbdWrapper = document.getElementById("hbd-surprise-wrapper");
    if (hbdWrapper) hbdWrapper.classList.add("hidden");

    // Kembali ke Scene 1
    sailToScene(1);
                                                  }
