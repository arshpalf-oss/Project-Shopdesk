import mongoose from 'mongoose';

const invoiceItemSchema = new mongoose.Schema({
  invoice_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice', required: true },
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  price: { type: Number, required: true },
  cost: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  tax_rate: { type: Number, default: 0 },
  taxable: { type: Number, default: 0 },
  tax_amount: { type: Number, default: 0 },
  line_total: { type: Number, default: 0 },
  date: { type: String, required: true } // 'YYYY-MM-DD HH:MM:SS'
}, {
  toJSON: {
    transform: (doc, ret) => {
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
      delete ret.businessId;
      return ret;
    }
  }
});

const InvoiceItem = mongoose.model('InvoiceItem', invoiceItemSchema);
export default InvoiceItem;
