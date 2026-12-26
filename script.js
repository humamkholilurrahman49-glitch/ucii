const VoyageFX = {
  audioEnabled: true,
  audioCtx: null,
  bgm: null,

  initBgm() {
    if (!this.bgm) {
      this.bgm = new Audio('assets/music/background.mp3');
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
