import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  sku: { type: String, required: true },
  barcode: { type: String },
  name: { type: String, required: true },
  category_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  unit: { type: String, default: 'pcs' },
  price: { type: Number, default: 0 },
  cost: { type: Number, default: 0 },
  tax_rate: { type: Number, default: 0 }, // 0, 0.05, 0.12, 0.18, 0.28
  stock: { type: Number, default: 0 },
  reorder_level: { type: Number, default: 10 },
  favorite: { type: Boolean, default: false }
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

// Compound unique index on (businessId, sku)
productSchema.index({ businessId: 1, sku: 1 }, { unique: true });

const Product = mongoose.model('Product', productSchema);
export default Product;
