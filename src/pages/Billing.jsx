import React from 'react';
import { Card, Button, Input, Pill } from '../components/ui.jsx';
import { store } from '../store.jsx';

export default function Billing() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Billing (POS)</h1>
      <Card>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Input placeholder="Search product or SKU..." style={{ flex: 1 }} />
          <Button primary>Add</Button>
        </div>
      </Card>
      <Card>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.25rem' }}>Cart is empty</div>
      </Card>
    </div>
  );
}
