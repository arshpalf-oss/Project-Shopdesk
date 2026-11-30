import mongoose from 'mongoose';

const purchaseSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  purchase_no: { type: String, required: true },
  supplier_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' },
  supplier_name: { type: String },
  date: { type: String, required: true }, // 'YYYY-MM-DD HH:MM:SS'
  subtotal: { type: Number, default: 0 },
  tax_total: { type: Number, default: 0 },
  grand_total: { type: Number, default: 0 },
  paid: { type: Boolean, default: true },
  status: { type: String, enum: ['received'], default: 'received' }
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

const Purchase = mongoose.model('Purchase', purchaseSchema);
export default Purchase;
