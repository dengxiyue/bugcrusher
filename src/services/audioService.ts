
class AudioService {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  public toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number = 0.1) {
    if (this.muted) return;
    this.init();
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);
    
    gain.gain.setValueAtTime(volume, this.ctx!.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx!.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx!.destination);

    osc.start();
    osc.stop(this.ctx!.currentTime + duration);
  }

  private playNoise(duration: number, volume: number = 0.1, lowPass: boolean = false) {
    if (this.muted) return;
    this.init();
    const bufferSize = this.ctx!.sampleRate * duration;
    const buffer = this.ctx!.createBuffer(1, bufferSize, this.ctx!.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx!.createBufferSource();
    noise.buffer = buffer;

    const gain = this.ctx!.createGain();
    gain.gain.setValueAtTime(volume, this.ctx!.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx!.currentTime + duration);

    let lastNode: AudioNode = noise;
    if (lowPass) {
      const filter = this.ctx!.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, this.ctx!.currentTime);
      noise.connect(filter);
      lastNode = filter;
    }

    lastNode.connect(gain);
    gain.connect(this.ctx!.destination);

    noise.start();
  }

  public playHammer() {
    this.playTone(150, 'sine', 0.2, 0.3);
    this.playNoise(0.1, 0.2, true);
  }

  public playBurn() {
    this.playNoise(0.4, 0.15);
  }

  public playBomb() {
    this.playTone(100, 'square', 0.5, 0.3);
    this.playNoise(0.6, 0.4, true);
  }

  public playDelete() {
    this.playTone(880, 'triangle', 0.1, 0.2);
    setTimeout(() => this.playTone(440, 'triangle', 0.1, 0.2), 50);
  }

  public playSelect() {
    this.playTone(600, 'sine', 0.05, 0.1);
  }

  public playStart() {
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'sine', 0.3, 0.1), i * 100);
    });
  }

  public playReview() {
    [880, 659.25, 554.37, 440].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'sine', 0.5, 0.1), i * 150);
    });
  }

  public playRoast() {
    this.playTone(1200, 'sine', 0.1, 0.05);
  }
}

export const audio = new AudioService();
