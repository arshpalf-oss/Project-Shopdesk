import React from 'react';
import { Card, Button, Input, Pill } from '../components/ui.jsx';
import { store } from '../store.jsx';

export default function Products() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Products</h1>
      <Card>
        <div style={{ color: 'var(--muted)' }}>No products yet. Add your first product.</div>
        <Button primary style={{ marginTop: '1rem' }}>Add Product</Button>
      </Card>
    </div>
  );
}
