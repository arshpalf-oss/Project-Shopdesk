import mongoose from 'mongoose';

const stockMovementSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  delta: { type: Number, required: true },
  reason: { type: String, required: true },
  ref: { type: String } // invoice_no, purchase_no, etc.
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

const StockMovement = mongoose.model('StockMovement', stockMovementSchema);
export default StockMovement;
