import mongoose from 'mongoose';

const businessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner_name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  city: { type: String },
  state: { type: String },
  pincode: { type: String },
  gstin: { type: String },
  invoice_prefix: { type: String, default: 'INV' },
  purchase_prefix: { type: String, default: 'PUR' },
  upi_id: { type: String },
  currency: { type: String, default: 'INR' },
  footer_note: { type: String },
  terms: { type: String },
  plan: { type: String, default: 'trial' },
  trial_ends_at: { type: Date, default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) }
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

const Business = mongoose.model('Business', businessSchema);
export default Business;
