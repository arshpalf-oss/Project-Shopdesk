import mongoose from 'mongoose';

const counterSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  key: { type: String, required: true }, // 'invoice' or 'purchase'
  value: { type: Number, default: 0 }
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

// Unique index on businessId + key
counterSchema.index({ businessId: 1, key: 1 }, { unique: true });

const Counter = mongoose.model('Counter', counterSchema);
export default Counter;
