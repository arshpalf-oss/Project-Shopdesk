import React from 'react';
import { Card, Button, Input, Pill } from '../components/ui.jsx';
import { store } from '../store.jsx';

export default function Expenses() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Expenses</h1>
      <Card>
        <div style={{ color: 'var(--muted)' }}>No expenses yet.</div>
        <Button primary style={{ marginTop: '1rem' }}>Add Expense</Button>
      </Card>
    </div>
  );
}
