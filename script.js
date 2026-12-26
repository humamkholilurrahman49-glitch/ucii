// Data percakapan interaktif Lilul & Ucii untuk setiap scene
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
    speakerEl.textContent = current.speaker;
    speakerEl.className = `speaker-badge ${current.cls}`;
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
