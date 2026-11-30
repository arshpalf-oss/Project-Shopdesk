import mongoose from 'mongoose';

const purchaseItemSchema = new mongoose.Schema({
  purchase_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Purchase', required: true },
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  cost: { type: Number, required: true },
  line_total: { type: Number, required: true }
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

const PurchaseItem = mongoose.model('PurchaseItem', purchaseItemSchema);
export default PurchaseItem;
