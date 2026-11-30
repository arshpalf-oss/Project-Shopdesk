import mongoose from 'mongoose';

const invoiceSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  invoice_no: { type: String, required: true },
  customer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', default: null },
  customer_name: { type: String },
  is_interstate: { type: Boolean, default: false },
  date: { type: String, required: true }, // 'YYYY-MM-DD HH:MM:SS'
  subtotal: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  taxable: { type: Number, default: 0 },
  cgst: { type: Number, default: 0 },
  sgst: { type: Number, default: 0 },
  igst: { type: Number, default: 0 },
  tax_total: { type: Number, default: 0 },
  grand_total: { type: Number, default: 0 },
  paid: { type: Boolean, default: false },
  payment_method: { type: String, enum: ['cash', 'upi', 'card', 'bank', 'credit'], default: 'cash' },
  status: { type: String, enum: ['paid', 'partial', 'unpaid'], default: 'unpaid' },
  created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  created_at: { type: Date, default: Date.now }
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

const Invoice = mongoose.model('Invoice', invoiceSchema);
export default Invoice;
