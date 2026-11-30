import React from 'react';
import { Card, Button, Input, Pill } from '../components/ui.jsx';
import { store } from '../store.jsx';
import { play } from '../sound.js';

export default function Settings() {
  const [appearance, setAppearance] = React.useState({
    theme: store.state.theme,
    accent: store.state.accent,
    density: store.state.density,
    motion: store.state.motion,
    sounds: store.state.sounds,
    volume: store.state.volume
  });

  const updateAppearance = (patch) => {
    const next = { ...appearance, ...patch };
    setAppearance(next);
    store.setState(next, true);
    play('tab', store.state.volume);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Settings</h1>
      
      <Card>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Appearance & feel</h2>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <Button onClick={() => updateAppearance({ theme: 'system' })} style={appearance.theme === 'system' ? { background: 'var(--lime)', color: '#000' } : {}}>System</Button>
          <Button onClick={() => updateAppearance({ theme: 'dark' })} style={appearance.theme === 'dark' ? { background: 'var(--lime)', color: '#000' } : {}}>Dark</Button>
          <Button onClick={() => updateAppearance({ theme: 'light' })} style={appearance.theme === 'light' ? { background: 'var(--lime)', color: '#000' } : {}}>Light</Button>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          {['lime', 'amber', 'violet', 'cyan', 'rose'].map(a => (
            <Button 
              key={a}
              onClick={() => updateAppearance({ accent: a })}
              style={{ 
                background: a === 'lime' ? 'var(--grad-brand)' : `linear-gradient(135deg, var(--${a}), var(--${a}-deep))`,
                color: '#000',
                border: appearance.accent === a ? '2px solid var(--lime)' : '1px solid var(--line)',
                width: '32px', height: '32px', padding: 0, borderRadius: '50%'
              }}
            />
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <Button onClick={() => updateAppearance({ density: 'comfortable' })} style={appearance.density === 'comfortable' ? { background: 'var(--lime)', color: '#000' } : {}}>Comfortable</Button>
          <Button onClick={() => updateAppearance({ density: 'compact' })} style={appearance.density === 'compact' ? { background: 'var(--lime)', color: '#000' } : {}}>Compact</Button>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <Button onClick={() => updateAppearance({ motion: 'full' })} style={appearance.motion === 'full' ? { background: 'var(--lime)', color: '#000' } : {}}>Full motion</Button>
          <Button onClick={() => updateAppearance({ motion: 'reduced' })} style={appearance.motion === 'reduced' ? { background: 'var(--lime)', color: '#000' } : {}}>Reduced</Button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" checked={appearance.sounds} onChange={e => updateAppearance({ sounds: e.target.checked })} />
            Sounds
          </label>
          <input 
            type="range" min="0" max="1" step="0.1" 
            value={appearance.volume} 
            onChange={e => updateAppearance({ volume: parseFloat(e.target.value) })}
            style={{ accentColor: 'var(--lime)', flex: 1 }}
          />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', width: '40px' }}>{Math.round(appearance.volume * 100)}%</span>
          <Button onClick={() => play('info', appearance.volume)}>Test chime</Button>
        </div>
      </Card>

      <Card>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Business profile</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          <Input placeholder="Business name" />
          <Input placeholder="Owner name" />
          <Input placeholder="Phone" />
          <Input placeholder="Email" />
          <Input placeholder="GSTIN" />
          <Input placeholder="Address" />
          <Input placeholder="City" />
          <Input placeholder="State" />
          <Input placeholder="Pincode" />
        </div>
        <Button primary style={{ marginTop: '1rem' }}>Save profile</Button>
      </Card>

      <Card>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Danger zone</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
          Every bill, product, customer, supplier, purchase, expense and stock movement… permanently deleted. Your business profile and logins stay.
        </p>
        <Button style={{ background: 'var(--rose)', color: '#000' }}>Clear all data</Button>
      </Card>
    </div>
  );
}
