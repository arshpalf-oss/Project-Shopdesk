import React from 'react';
import { Card, Button, Input, Pill } from '../components/ui.jsx';
import { store } from '../store.jsx';

export default function Invoices() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Invoices</h1>
      <Card>
        <table className="table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>INV-0000</td>
              <td>—</td>
              <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>₹0.00</td>
              <td><Pill status="unpaid">Unpaid</Pill></td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}
