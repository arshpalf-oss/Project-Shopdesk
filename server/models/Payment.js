import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  invoice_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice', required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['cash', 'upi', 'card', 'bank', 'credit'], required: true },
  date: { type: String, required: true }, // 'YYYY-MM-DD HH:MM:SS'
  notes: { type: String }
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

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
