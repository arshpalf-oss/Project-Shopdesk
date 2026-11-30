import { createStore } from 'react'; // placeholder, we'll use context/state
// We'll implement a simple context store in App.jsx or a dedicated store file
export const initialState = {
  theme: 'system',
  accent: 'lime',
  density: 'comfortable',
  motion: 'full',
  sounds: true,
  volume: 0.5,
  business: null,
  user: null,
  cart: [],
  collapsed: localStorage.getItem('shopdesk-collapsed') === 'true'
};

// Simple event-based store
export class ShopdeskStore {
  constructor() {
    this.state = { ...initialState };
    const stored = localStorage.getItem('shopdesk-appearance');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        this.state = { ...this.state, ...parsed };
      } catch(e) {}
    }
    this.listeners = [];
  }
  subscribe(fn) { this.listeners.push(fn); return () => { this.listeners = this.listeners.filter(l => l !== fn); }; }
  setState(patch, persist = false) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach(l => l(this.state));
    if (persist) {
      const appearance = {
        theme: this.state.theme,
        accent: this.state.accent,
        density: this.state.density,
        motion: this.state.motion,
        sounds: this.state.sounds,
        volume: this.state.volume
      };
      localStorage.setItem('shopdesk-appearance', JSON.stringify(appearance));
      document.documentElement.setAttribute('data-theme', this.state.theme);
      document.documentElement.setAttribute('data-accent', this.state.accent);
      document.documentElement.setAttribute('data-density', this.state.density);
      document.documentElement.setAttribute('data-motion', this.state.motion);
    }
  }
}

export const store = new ShopdeskStore();
