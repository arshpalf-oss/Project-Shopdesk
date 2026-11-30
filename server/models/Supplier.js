import mongoose from 'mongoose';

const supplierSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  name: { type: String, required: true },
  phone: { type: String },
  email: { type: String },
  gstin: { type: String },
  address: { type: String }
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

const Supplier = mongoose.model('Supplier', supplierSchema);
export default Supplier;
