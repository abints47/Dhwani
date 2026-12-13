import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ICartItem {
  productId: Types.ObjectId;
  size: string;
  quantity: number;
}

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  cart: ICartItem[];
  wishlist: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const CartItemSchema = new Schema<ICartItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    size: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 1, max: 20, default: 1 }
  },
  { _id: false }
);

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    passwordHash: {
      type: String,
      required: true,
      select: false
    },
    cart: {
      type: [CartItemSchema],
      default: []
    },
    wishlist: {
      type: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
      default: []
    }
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
