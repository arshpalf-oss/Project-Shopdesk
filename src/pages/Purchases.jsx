import React from 'react';
import { Card, Button, Input, Pill } from '../components/ui.jsx';
import { store } from '../store.jsx';

export default function Purchases() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Purchases</h1>
      <Card>
        <div style={{ color: 'var(--muted)' }}>No purchases yet.</div>
        <Button primary style={{ marginTop: '1rem' }}>New Purchase</Button>
      </Card>
    </div>
  );
}
