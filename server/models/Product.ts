import mongoose, { Document, Schema } from 'mongoose';

export type ProductCategory = 'men' | 'women' | 'accessories';

export interface IProductSize {
  size: string;
  stock: number;
}

export interface IProduct extends Document {
  legacyId: number;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  sizes: IProductSize[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSizeSchema = new Schema<IProductSize>(
  {
    size: { type: String, required: true, trim: true },
    stock: { type: Number, required: true, min: 0, default: 0 }
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>(
  {
    legacyId: { type: Number, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      enum: ['men', 'women', 'accessories'],
      required: true,
      index: true
    },
    image: { type: String, required: true, trim: true },
    sizes: { type: [ProductSizeSchema], required: true, default: [] },
    featured: { type: Boolean, default: false, index: true }
  },
  { timestamps: true }
);

ProductSchema.index({ name: 'text', description: 'text', category: 'text' });

export const Product = mongoose.model<IProduct>('Product', ProductSchema);
