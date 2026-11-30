import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin', 'staff'], default: 'admin' }
}, {
  toJSON: {
    transform: (doc, ret) => {
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
      delete ret.businessId;
      delete ret.password_hash; // default select:false but ensure
      return ret;
    }
  }
});

const User = mongoose.model('User', userSchema);
export default User;
