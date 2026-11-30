import React from 'react';
import { Card, Button, Input, Pill } from '../components/ui.jsx';
import { store } from '../store.jsx';

export default function Dashboard() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
      <Card>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Today's Revenue</h2>
        <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--lime)', fontFamily: 'JetBrains Mono, monospace' }}>₹0.00</div>
        <div style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>+0% vs yesterday</div>
      </Card>
      <Card>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Bills Count</h2>
        <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--teal)', fontFamily: 'JetBrains Mono, monospace' }}>0</div>
      </Card>
      <Card>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Items Sold</h2>
        <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--amber)', fontFamily: 'JetBrains Mono, monospace' }}>0</div>
      </Card>
      <Card>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Tax Collected</h2>
        <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--violet)', fontFamily: 'JetBrains Mono, monospace' }}>₹0.00</div>
      </Card>
      
      <Card style={{ gridColumn: '1 / -1' }}>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', marginBottom: '1rem' }}>Recent Bills</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>INV-0000</td>
              <td>—</td>
              <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>₹0.00</td>
              <td><Pill status="unpaid">Unpaid</Pill></td>
              <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>—</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}
