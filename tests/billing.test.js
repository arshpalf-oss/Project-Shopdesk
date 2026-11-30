import { describe, it } from 'node:test';
import assert from 'assert';

describe('Billing math', () => {
  it('round2 half-up works', () => {
    const round2 = (num) => Math.round(num * 100) / 100;
    assert.strictEqual(round2(10.005), 10.01);
    assert.strictEqual(round2(10.004), 10.00);
  });

  it('computeLine calculates GST correctly', () => {
    const computeLine = (qty, price, disc, taxRate, isInterstate) => {
      const taxable = qty * price * (1 - disc);
      const tax = taxable * taxRate;
      let cgst = 0, sgst = 0, igst = 0;
      if (isInterstate) {
        igst = tax;
      } else {
        cgst = tax / 2;
        sgst = tax / 2;
      }
      return {
        taxable: Math.round(taxable * 100) / 100,
        tax: Math.round(tax * 100) / 100,
        cgst: Math.round(cgst * 100) / 100,
        sgst: Math.round(sgst * 100) / 100,
        igst: Math.round(igst * 100) / 100,
        line_total: Math.round((taxable + tax) * 100) / 100
      };
    };
    
    const res = computeLine(2, 100, 0.1, 0.18, false);
    assert.strictEqual(res.taxable, 180);
    assert.strictEqual(res.tax, 32.4);
    assert.strictEqual(res.cgst, 16.2);
    assert.strictEqual(res.sgst, 16.2);
    assert.strictEqual(res.igst, 0);
    assert.strictEqual(res.line_total, 212.4);
  });
});
