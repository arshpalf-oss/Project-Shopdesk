import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  color: { type: String, default: '#b7f04f' }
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

const Category = mongoose.model('Category', categorySchema);
export default Category;
