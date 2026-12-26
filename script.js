const UCII_AVATAR = 'assets/images/Screenshot_20261226-123358_1.png';
const LILUL_AVATAR = 'assets/images/Screenshot_20261226-114631_1.png';
const BGM_PATH = 'assets/music/background.mp3';
const APP_PASSWORD = 'UCII';

const VoyageFX = {
  audioEnabled: true,
  audioCtx: null,
  bgm: null,

  initBgm() {
    if (!this.bgm) {
      this.bgm = new Audio(BGM_PATH);
      this.bgm.loop = true;
      this.bgm.volume = 0.45;
    }
    if (this.audioEnabled) {
      this.bgm.play().catch(() => {});
    }
  },

  toggleBgm(enabled) {
    this.audioEnabled = enabled;
    this.initBgm();
    if (!this.bgm) return;
    if (enabled) {
      this.bgm.play().catch(() => {});
    } else {
      this.bgm.pause();
    }
  },

  initAudio() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.audioCtx = new AudioContext();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  },

  playTone(freq = 523.25, duration = 0.16, type = 'sine', volume = 0.08) {
    if (!this.audioEnabled) return;
    this.initAudio();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start();
    osc.stop(this.audioCtx.currentTime + duration);
  },

  playSuccess() {
    this.playTone(523.25, 0.12, 'triangle', 0.09);
    setTimeout(() => this.playTone(659.25, 0.12, 'triangle', 0.09), 110);
    setTimeout(() => this.playTone(783.99, 0.28, 'triangle', 0.1), 220);
  },

  playError() {
    this.playTone(220, 0.18, 'sawtooth', 0.06);
  },

  fadeTransition(callback, delay = 450) {
    const overlay = document.getElementById('fade-overlay');
    overlay.classList.add('active');
    setTimeout(() => {
      if (callback) callback();
      setTimeout(() => {
        overlay.classList.remove('active');
      }, 150);
    }, delay);
  }
};

const VOYAGE_DIALOGUES = {
  harbor: [
    { speaker: 'Lilul', cls: 'lilul', text: 'Selamat datang di The Little Harbor! Angin paginya pas sekali buat berlayar hari ini.' },
    { speaker: 'Ucii', cls: 'ucii', text: 'Wah, dermaganya cantik sekali! Kapal biru pastel itu yang akan kita naiki?' }
  ],
  meet: [
    { speaker: 'Lilul', cls: 'lilul', text: 'Betul! Kenalkan, aku Lilul, kapten sekaligus pemandu perjalananmu hari ini.' },
    { speaker: 'Lilul', cls: 'lilul', text: 'Aku sudah menyiapkan rute menuju sebuah pulau rahasia khusus untuk merayakan hari spesialmu, Ucii.' },
    { speaker: 'Ucii', cls: 'ucii', text: 'Pulau rahasia? Kedengarannya seru! Ayo kita berangkat, Kapten!' }
  ],
  boarding: [
    { speaker: 'Lilul', cls: 'lilul', text: 'Sebelum naik ke kapal, ini Boarding Pass khusus milikmu. Simpan baik-baik ya!' }
  ],
  departure: [
    { speaker: 'Lilul', cls: 'lilul', text: 'Jangkar diangkat! Layar cream & pink stabilo sudah mengembang sempurna.' },
    { speaker: 'Ucii', cls: 'ucii', text: 'Dadah dermaga kecil! Petualangan kita resmi dimulai!' }
  ],
  floating: [
    { speaker: 'Lilul', cls: 'lilul', text: 'Lihat di depan, kita sampai di The Floating Islands!' },
    { speaker: 'Lilul', cls: 'lilul', text: 'Bantu aku mengumpulkan 5 lentera emas yang mengapung supaya jalur ke cakrawala terbuka.' }
  ],
  golden: [
    { speaker: 'Ucii', cls: 'ucii', text: 'Langitnya berubah jadi warna keemasan... tenang dan indah sekali di sini.' },
    { speaker: 'Lilul', cls: 'lilul', text: 'Momen senja ini salah satu bagian favoritku. Sebentar lagi malam berbintang akan menyambut kita.' }
  ],
  starlit: [
    { speaker: 'Lilul', cls: 'lilul', text: 'Selamat datang di The Starlit Sea. Pulau rahasia sudah dekat, tapi tertutup kabut malam.' },
    { speaker: 'Lilul', cls: 'lilul', text: 'Ikuti urutan cahaya bintang di mini-game ini untuk menemukan petunjuk arah!' }
  ],
  secret: [
    { speaker: 'Ucii', cls: 'ucii', text: 'Kabutnya mulai menghilang! Itu... Pulau Rahasia yang kita cari!' },
    { speaker: 'Lilul', cls: 'lilul', text: 'Kita berhasil sampai, Ucii! Di sana sudah ada kejutan ulang tahun yang menunggumu.' }
  ]
};

const DialogueSystem = {
  lines: [],
  index: 0,
  onComplete: null,

  start(sceneKey, onComplete) {
    this.lines = VOYAGE_DIALOGUES[sceneKey] || [];
    this.index = 0;
    this.onComplete = onComplete;

    if (this.lines.length === 0) {
      if (onComplete) onComplete();
      return;
    }

    document.getElementById('dialogue-container').classList.remove('hidden');
    this.render();
  },

  render() {
    const current = this.lines[this.index];
    const speakerEl = document.getElementById('speaker-name');
    const avatarEl = document.getElementById('speaker-avatar');

    speakerEl.textContent = current.speaker;
    speakerEl.className = `speaker-badge ${current.cls}`;

    if (avatarEl) {
      avatarEl.src = current.cls === 'ucii' ? UCII_AVATAR : LILUL_AVATAR;
      avatarEl.alt = current.speaker;
    }

    document.getElementById('dialogue-text').textContent = current.text;
    document.getElementById('dialogue-progress').textContent = `${this.index + 1}/${this.lines.length}`;
  },

  next() {
    VoyageFX.playTone(620, 0.08, 'sine', 0.05);
    this.index++;
    if (this.index >= this.lines.length) {
      this.close();
      if (this.onComplete) this.onComplete();
    } else {
      this.render();
    }
  },

  close() {
    document.getElementById('dialogue-container').classList.add('hidden');
  }
};

const MiniGames = {
  startGame1(onWin) {
    const modal = document.getElementById('minigame-1-modal');
    const area = document.getElementById('mg1-area');
    const scoreEl = document.getElementById('mg1-score');
    const feedback = document.getElementById('mg1-feedback');

    let score = 0;
    scoreEl.textContent = '0';
    feedback.textContent = 'Ketuk lentera emas yang muncul!';
    area.innerHTML = '';
    modal.classList.add('active');

    const spawnLantern = () => {
      const btn = document.createElement('button');
      btn.className = 'lantern-item';
      btn.textContent = '🏮';
      btn.style.left = `${12 + Math.random() * 72}%`;
      btn.style.top = `${14 + Math.random() * 64}%`;
      btn.addEventListener('click', () => {
        score++;
        scoreEl.textContent = String(score);
        VoyageFX.playTone(440 + score * 90, 0.12, 'triangle', 0.09);
        btn.remove();
        if (score >= 5) {
          feedback.textContent = 'Berhasil! Jalur ke cakrawala sudah terbuka.';
          VoyageFX.playSuccess();
          setTimeout(() => {
            modal.classList.remove('active');
            if (onWin) onWin();
          }, 800);
        } else {
          spawnLantern();
        }
      });
      area.appendChild(btn);
    };

    spawnLantern();
  },

  startGame2(onWin) {
    const modal = document.getElementById('minigame-2-modal');
    const buttons = Array.from(document.querySelectorAll('#mg2-grid .star-btn'));
    const stepEl = document.getElementById('mg2-step');
    const feedback = document.getElementById('mg2-feedback');
    const replayBtn = document.getElementById('btn-mg2-replay');

    const sequence = [0, 2, 1, 3];
    let playerIndex = 0;
    let isShowing = false;

    stepEl.textContent = '0';
    modal.classList.add('active');

    const playSequence = () => {
      isShowing = true;
      playerIndex = 0;
      stepEl.textContent = '0';
      feedback.textContent = 'Perhatikan urutan yang menyala...';
      buttons.forEach(b => b.classList.remove('lit'));

      sequence.forEach((id, i) => {
        setTimeout(() => {
          const target = buttons[id];
          target.classList.add('lit');
          VoyageFX.playTone(360 + id * 110, 0.2, 'sine', 0.08);
          setTimeout(() => target.classList.remove('lit'), 380);
          if (i === sequence.length - 1) {
            setTimeout(() => {
              isShowing = false;
              feedback.textContent = 'Giliranmu! Ketuk sesuai urutan.';
            }, 420);
          }
        }, 550 + i * 620);
      });
    };

    buttons.forEach(btn => {
      btn.onclick = () => {
        if (isShowing) return;
        const id = Number(btn.dataset.id);
        btn.classList.add('lit');
        setTimeout(() => btn.classList.remove('lit'), 200);

        if (id === sequence[playerIndex]) {
          playerIndex++;
          stepEl.textContent = String(playerIndex);
          VoyageFX.playTone(500 + playerIndex * 80, 0.12, 'triangle', 0.08);

          if (playerIndex === sequence.length) {
            feedback.textContent = 'Urutan benar! Kabut mulai menghilang.';
            VoyageFX.playSuccess();
            setTimeout(() => {
              modal.classList.remove('active');
              if (onWin) onWin();
            }, 850);
          }
        } else {
          VoyageFX.playError();
          feedback.textContent = 'Oops, belum tepat. Coba perhatikan urutannya lagi ya!';
          setTimeout(playSequence, 700);
        }
      };
    });

    replayBtn.onclick = () => {
      if (!isShowing) playSequence();
    };

    playSequence();
  }
};

const Voyage3D = {
  scene: null,
  camera: null,
  renderer: null,
  shipGroup: null,
  sailMesh: null,
  ocean: null,
  stars: null,
  floatingGroup: null,
  secretIslandGroup: null,
  ambientLight: null,
  sunLight: null,
  clock: new THREE.Clock(),

  init() {
    const canvas = document.getElementById('scene-canvas');
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#8ecae6');
    this.scene.fog = new THREE.Fog('#8ecae6', 14, 48);

    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 4.2, 10.5);
    this.camera.lookAt(0, 1.2, 0);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1c1, 1.1);
    this.sunLight.position.set(8, 12, 8);
    this.scene.add(this.sunLight);

    this.buildOcean();
    this.buildShipAndCharacters();
    this.buildFloatingIslands();
    this.buildSecretIsland();
    this.buildStars();

    window.addEventListener('resize', () => this.onResize());
    this.animate();
  },

  buildOcean() {
    const geo = new THREE.PlaneGeometry(80, 80, 28, 28);
    const mat = new THREE.MeshStandardMaterial({
      color: '#4ea8de',
      roughness: 0.35,
      metalness: 0.15,
      flatShading: true
    });
    this.ocean = new THREE.Mesh(geo, mat);
    this.ocean.rotation.x = -Math.PI / 2;
    this.scene.add(this.ocean);
  },

  buildShipAndCharacters() {
    this.shipGroup = new THREE.Group();

    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.85, 5.2),
      new THREE.MeshStandardMaterial({ color: '#90dbf4', roughness: 0.5 })
    );
    hull.position.y = 0.45;
    this.shipGroup.add(hull);

    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.14, 4.7),
      new THREE.MeshStandardMaterial({ color: '#c69c6d' })
    );
    deck.position.y = 0.92;
    this.shipGroup.add(deck);

    const goldMat = new THREE.MeshStandardMaterial({ color: '#f4c95d', metalness: 0.6, roughness: 0.3 });
    const trim = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.14, 5.3), goldMat);
    trim.position.y = 0.82;
    this.shipGroup.add(trim);

    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 3.6, 10),
      new THREE.MeshStandardMaterial({ color: '#8d5524' })
    );
    mast.position.set(0, 2.6, -0.3);
    this.shipGroup.add(mast);

    this.sailMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 1.9, 0.1),
      new THREE.MeshStandardMaterial({ color: '#fff6e5' })
    );
    this.sailMesh.position.set(0, 3.0, -0.15);
    this.shipGroup.add(this.sailMesh);

    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.32, 0.28, 0.12),
      new THREE.MeshStandardMaterial({ color: '#ff4fa3' })
    );
    stripe.position.set(0, 2.45, -0.15);
    this.shipGroup.add(stripe);

    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 8, 16), goldMat);
    wheel.position.set(0, 1.45, 2.1);
    this.shipGroup.add(wheel);

    const lilul = this.createChibi({
      headColor: '#ffe0bd',
      hairColor: '#1f1f24',
      bodyColor: '#36393f',
      pantsColor: '#d9c5a0',
      isUcii: false
    });
    lilul.position.set(-0.55, 1.0, 0.9);
    this.shipGroup.add(lilul);

    const ucii = this.createChibi({
      headColor: '#ffe0bd',
      hairColor: '#f8f4e8',
      bodyColor: '#ffffff',
      pantsColor: '#4ea8de',
      isUcii: true
    });
    ucii.position.set(0.55, 1.0, 0.9);
    this.shipGroup.add(ucii);

    this.scene.add(this.shipGroup);
  },

  createChibi({ headColor, hairColor, bodyColor, pantsColor, isUcii }) {
    const g = new THREE.Group();
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), new THREE.MeshStandardMaterial({ color: headColor }));
    head.position.y = 0.92;
    g.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 16, 16),
      new THREE.MeshStandardMaterial({ color: hairColor })
    );
    hair.position.set(0, 0.97, -0.04);
    g.add(hair);

    if (isUcii) {
      const gMat = new THREE.MeshBasicMaterial({ color: '#111111' });
      const lLens = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.015, 6, 12), gMat);
      lLens.position.set(-0.11, 0.92, 0.3);
      const rLens = lLens.clone();
      rLens.position.x = 0.11;
      g.add(lLens, rLens);
    }

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.45, 12), new THREE.MeshStandardMaterial({ color: bodyColor }));
    body.position.y = 0.48;
    g.add(body);

    const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.28, 10), new THREE.MeshStandardMaterial({ color: pantsColor }));
    legs.position.y = 0.16;
    g.add(legs);

    return g;
  },

  makeIslandPiece(radius, height, grassColor) {
    const piece = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.ConeGeometry(radius, height, 8),
      new THREE.MeshStandardMaterial({ color: '#c69c6d', flatShading: true })
    );
    base.rotation.x = Math.PI;
    piece.add(base);

    const grass = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.04, radius * 0.94, 0.42, 8),
      new THREE.MeshStandardMaterial({ color: grassColor, flatShading: true })
    );
    grass.position.y = height * 0.5 + 0.1;
    piece.add(grass);

    return piece;
  },

  buildFloatingIslands() {
    this.floatingGroup = new THREE.Group();

    const mainIsland = this.makeIslandPiece(2.5, 2.1, '#80ed99');
    mainIsland.position.set(0, 2.2, -16);
    this.floatingGroup.add(mainIsland);

    const leftIsland = this.makeIslandPiece(1.3, 1.4, '#a8e6cf');
    leftIsland.position.set(-5.8, 3.2, -14);
    this.floatingGroup.add(leftIsland);

    const rightIsland = this.makeIslandPiece(1.5, 1.6, '#ffb5c8');
    rightIsland.position.set(6.0, 2.7, -15);
    this.floatingGroup.add(rightIsland);

    this.floatingGroup.visible = false;
    this.scene.add(this.floatingGroup);
  },

  buildSecretIsland() {
    this.secretIslandGroup = new THREE.Group();

    const base = this.makeIslandPiece(4.4, 2.6, '#70e000');
    base.position.set(0, 0.6, -15);
    this.secretIslandGroup.add(base);

    const tower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.65, 2.6, 12),
      new THREE.MeshStandardMaterial({ color: '#fff6e5' })
    );
    tower.position.set(0, 3.1, -15);
    this.secretIslandGroup.add(tower);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.7, 0.9, 12),
      new THREE.MeshStandardMaterial({ color: '#ff4fa3' })
    );
    roof.position.set(0, 4.8, -15);
    this.secretIslandGroup.add(roof);

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#f4c95d' })
    );
    beacon.position.set(0, 5.45, -15);
    this.secretIslandGroup.add(beacon);

    this.secretIslandGroup.visible = false;
    this.scene.add(this.secretIslandGroup);
  },

  buildStars() {
    const starGeo = new THREE.BufferGeometry();
    const pts = [];
    for (let i = 0; i < 180; i++) {
      pts.push((Math.random() - 0.5) * 60, 6 + Math.random() * 18, -10 - Math.random() * 35);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#fff6e5', size: 0.22 }));
    this.stars.visible = false;
    this.scene.add(this.stars);
  },

  setMood(mood) {
    const moods = {
      morning:  { sky: '#8ecae6', fog: '#8ecae6', fogNear: 14, fogFar: 48, ocean: '#4ea8de', amb: 0.85, sun: 0xfff8dc, stars: false, floating: false, secret: false },
      floating: { sky: '#7cc6fe', fog: '#b8e0ff', fogNear: 16, fogFar: 52, ocean: '#3a9bdc', amb: 0.95, sun: 0xffffff, stars: false, floating: true,  secret: false },
      sunset:   { sky: '#ffb5c8', fog: '#ff9ebb', fogNear: 14, fogFar: 46, ocean: '#3a506b', amb: 0.72, sun: 0xf4c95d, stars: false, floating: false, secret: false },
      night:    { sky: '#14213d', fog: '#14213d', fogNear: 12, fogFar: 42, ocean: '#0f1b33', amb: 0.42, sun: 0xf4c95d, stars: true,  floating: false, secret: false },
      secret:   { sky: '#1d3557', fog: '#5c809c', fogNear: 10, fogFar: 36, ocean: '#2a9d8f', amb: 0.72, sun: 0xf4c95d, stars: true,  floating: false, secret: true }
    };
    const m = moods[mood] || moods.morning;
    this.scene.background = new THREE.Color(m.sky);
    this.scene.fog = new THREE.Fog(m.fog, m.fogNear, m.fogFar);
    this.ocean.material.color.set(m.ocean);
    this.ambientLight.intensity = m.amb;
    this.sunLight.color.setHex(m.sun);
    this.stars.visible = m.stars;
    this.floatingGroup.visible = m.floating;
    this.secretIslandGroup.visible = m.secret;
  },

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  },

  animate() {
    requestAnimationFrame(() => this.animate());
    const t = this.clock.getElapsedTime();

    if (this.shipGroup) {
      this.shipGroup.position.y = Math.sin(t * 1.8) * 0.14;
      this.shipGroup.rotation.z = Math.sin(t * 1.3) * 0.04;
      this.shipGroup.rotation.x = Math.cos(t * 1.1) * 0.025;
    }

    if (this.sailMesh) {
      this.sailMesh.scale.x = 1 + Math.sin(t * 2.5) * 0.03;
    }

    if (this.floatingGroup && this.floatingGroup.visible) {
      this.floatingGroup.children.forEach((piece, idx) => {
        piece.position.y += Math.sin(t * 1.1 + idx) * 0.004;
        piece.rotation.y = Math.sin(t * 0.4 + idx) * 0.12;
      });
    }

    if (this.secretIslandGroup && this.secretIslandGroup.visible) {
      this.secretIslandGroup.position.y = Math.sin(t * 0.8) * 0.08;
    }

    this.camera.position.x = Math.sin(t * 0.25) * 1.1;
    this.camera.lookAt(0, 1.4, 0);

    this.renderer.render(this.scene, this.camera);
  }
};

const VOYAGE_SCENES = [
  { id: 1, title: 'Loading Screen', mood: 'morning' },
  { id: 2, title: 'The Little Harbor', mood: 'morning' },
  { id: 3, title: 'Meet Your Guide', mood: 'morning' },
  { id: 4, title: 'Boarding Pass & All Aboard', mood: 'morning' },
  { id: 5, title: 'The Morning Departure', mood: 'morning' },
  { id: 6, title: 'The Floating Islands', mood: 'floating' },
  { id: 7, title: 'The Golden Horizon', mood: 'sunset' },
  { id: 8, title: 'The Starlit Sea', mood: 'night' },
  { id: 9, title: 'The Secret Island', mood: 'secret' },
  { id: 10, title: 'The Final Surprise', mood: 'secret' }
];

let currentSceneIdx = 0;

document.addEventListener('DOMContentLoaded', () => {
  Voyage3D.init();
  bindEvents();
});

function bindEvents() {
  const gateInput = document.getElementById('gate-input');
  const gateSubmit = document.getElementById('gate-submit');
  const gateError = document.getElementById('gate-error');

  const checkPassword = () => {
    const val = gateInput.value.trim().toUpperCase();
    if (val === APP_PASSWORD) {
      VoyageFX.playSuccess();
      VoyageFX.initBgm();
      document.getElementById('password-gate').classList.remove('active');
      startLoadingScreen();
    } else {
      VoyageFX.playError();
      gateError.textContent = 'Password belum tepat. Coba ketik UCII ya!';
    }
  };

  gateSubmit.addEventListener('click', checkPassword);
  gateInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkPassword();
  });

  document.getElementById('btn-dialogue-next').addEventListener('click', () => DialogueSystem.next());
  document.getElementById('btn-next-scene').addEventListener('click', () => {
    document.getElementById('next-scene-bar').classList.add('hidden');
    VoyageFX.fadeTransition(() => goToScene(currentSceneIdx + 1));
  });

  document.getElementById('btn-board-ship').addEventListener('click', () => {
    VoyageFX.playSuccess();
    document.getElementById('boarding-pass-modal').classList.remove('active');
    showNextButton();
  });

  document.getElementById('treasure-chest').addEventListener('click', () => {
    VoyageFX.playSuccess();
    document.getElementById('treasure-stage').classList.add('hidden');
    document.getElementById('letter-stage').classList.remove('hidden');
  });

  document.getElementById('btn-replay-voyage').addEventListener('click', () => {
    document.getElementById('final-surprise-modal').classList.remove('active');
    document.getElementById('treasure-stage').classList.remove('hidden');
    document.getElementById('letter-stage').classList.add('hidden');
    VoyageFX.fadeTransition(() => goToScene(1));
  });

  const audioBtn = document.getElementById('btn-audio');
  audioBtn.addEventListener('click', () => {
    const nextState = !VoyageFX.audioEnabled;
    VoyageFX.toggleBgm(nextState);
    audioBtn.textContent = nextState ? '🔊' : '🔇';
  });

  document.getElementById('btn-map').addEventListener('click', renderMap);
  document.getElementById('btn-close-map').addEventListener('click', () => {
    document.getElementById('map-modal').classList.remove('active');
  });
}

function startLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  const bar = document.getElementById('loading-bar');
  screen.classList.add('active');

  let progress = 0;
  const timer = setInterval(() => {
    progress += 10;
    bar.style.width = `${progress}%`;
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        screen.classList.remove('active');
        document.getElementById('hud-top').classList.remove('hidden');
        goToScene(1);
      }, 300);
    }
  }, 180);
}

function goToScene(idx) {
  currentSceneIdx = idx;
  const s = VOYAGE_SCENES[idx];
  document.getElementById('scene-badge').textContent = `Scene ${s.id} / 10`;
  document.getElementById('scene-title-hud').textContent = s.title;
  document.getElementById('next-scene-bar').classList.add('hidden');
  DialogueSystem.close();
  Voyage3D.setMood(s.mood);

  switch (s.id) {
    case 2:
      DialogueSystem.start('harbor', showNextButton);
      break;
    case 3:
      DialogueSystem.start('meet', showNextButton);
      break;
    case 4:
      DialogueSystem.start('boarding', () => {
        document.getElementById('boarding-pass-modal').classList.add('active');
      });
      break;
    case 5:
      DialogueSystem.start('departure', showNextButton);
      break;
    case 6:
      DialogueSystem.start('floating', () => {
        MiniGames.startGame1(showNextButton);
      });
      break;
    case 7:
      DialogueSystem.start('golden', showNextButton);
      break;
    case 8:
      DialogueSystem.start('starlit', () => {
        MiniGames.startGame2(showNextButton);
      });
      break;
    case 9:
      DialogueSystem.start('secret', showNextButton);
      break;
    case 10:
      document.getElementById('final-surprise-modal').classList.add('active');
      break;
  }
}

function showNextButton() {
  document.getElementById('next-scene-bar').classList.remove('hidden');
}

function renderMap() {
  const list = document.getElementById('map-list');
  list.innerHTML = '';
  VOYAGE_SCENES.forEach((s, i) => {
    const li = document.createElement('li');
    if (i < currentSceneIdx) li.classList.add('done');
    if (i === currentSceneIdx) li.classList.add('current');
    li.innerHTML = `<span>${s.id}. ${s.title}</span><span>${i < currentSceneIdx ? '✅' : i === currentSceneIdx ? '⛵' : '🔒'}</span>`;
    list.appendChild(li);
  });
  document.getElementById('map-modal').classList.add('active');
}
