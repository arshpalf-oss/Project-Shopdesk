import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: String, required: true }, // 'YYYY-MM-DD HH:MM:SS'
  payment_method: { type: String, enum: ['cash', 'upi', 'card', 'bank'], required: true },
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

const Expense = mongoose.model('Expense', expenseSchema);
export default Expense;
