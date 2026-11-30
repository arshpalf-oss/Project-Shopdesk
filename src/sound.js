// WebAudio synth kit
let ctx = null;
function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
  }
  return ctx;
}

function playTone(freq, type, duration, volume = 0.5, envelope = 'linear') {
  const c = getCtx();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime);
  gain.gain.setValueAtTime(volume, c.currentTime);
  
  if (envelope === 'linear') {
    gain.gain.linearRampToValueAtTime(0, c.currentTime + duration);
  } else {
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
  }
  
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + duration);
}

export function play(name, volume = 0.5) {
  const v = Math.max(0, Math.min(1, volume));
  try {
    switch(name) {
      case 'tab': playTone(660, 'triangle', 0.06, v); break;
      case 'open': playTone(340, 'sine', 0.1, v); setTimeout(() => playTone(620, 'sine', 0.1, v), 50); break;
      case 'close': playTone(620, 'sine', 0.1, v); setTimeout(() => playTone(330, 'sine', 0.1, v), 50); break;
      case 'add': playTone(880, 'sine', 0.1, v); setTimeout(() => playTone(1320, 'sine', 0.1, v), 20); break;
      case 'remove': playTone(420, 'sine', 0.1, v); setTimeout(() => playTone(240, 'sine', 0.1, v), 20); break;
      case 'success': 
        playTone(523.25, 'sine', 0.1, v); // C5
        setTimeout(() => playTone(783.99, 'sine', 0.1, v), 50); // G5
        setTimeout(() => playTone(1046.50, 'sine', 0.1, v), 100); // C6
        break;
      case 'pay':
        playTone(1568, 'square', 0.04, v);
        setTimeout(() => playTone(2093, 'square', 0.04, v), 30);
        setTimeout(() => playTone(2637, 'square', 0.04, v), 60);
        break;
      case 'error':
        playTone(196, 'sawtooth', 0.08, v);
        setTimeout(() => playTone(147, 'sawtooth', 0.08, v), 40);
        break;
      case 'info': playTone(740, 'triangle', 0.1, v); break;
      case 'undo': playTone(500, 'sine', 0.1, v); setTimeout(() => playTone(760, 'sine', 0.1, v), 50); break;
      case 'alarm': playTone(880, 'sine', 0.5, v); break;
    }
  } catch(e) {
    // silent on error
  }
}
