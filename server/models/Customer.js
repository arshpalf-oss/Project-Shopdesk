import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  name: { type: String, required: true },
  phone: { type: String },
  email: { type: String },
  gstin: { type: String },
  address: { type: String },
  city: { type: String }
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

const Customer = mongoose.model('Customer', customerSchema);
export default Customer;
