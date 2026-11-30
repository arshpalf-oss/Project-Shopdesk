import React from 'react';

export default function PrintInvoice({ params }) {
  const id = params.id;
  return (
    <div id="invoice-print" style={{
      background: '#fff', color: '#000', padding: '2rem', fontFamily: 'Inter, sans-serif', width: '210mm', minHeight: '297mm', boxSizing: 'border-box'
    }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', borderBottom: '2px solid #000', paddingBottom: '0.5rem' }}>GST TAX INVOICE</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
        <div>
          <div style={{ fontWeight: 'bold' }}>Invoice No: INV-{id || '1042'}</div>
          <div style={{ fontWeight: 'bold' }}>Date: {new Date().toLocaleDateString('en-IN')}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>₹0.00</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace' }}>Amount in words: Zero rupees only</div>
        </div>
      </div>
      
      <div style={{ marginTop: '2rem', border: '1px solid #000', padding: '1rem' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>UPI QR</div>
        <div style={{ width: '150px', height: '150px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #ccc' }}>
          [UPI QR DATA-URL]
        </div>
      </div>
      
      <div style={{ marginTop: '2rem', fontSize: '0.875rem', color: '#555' }}>
        Terms & Conditions apply. Thank you for choosing shopdesk.
      </div>
    </div>
  );
}
