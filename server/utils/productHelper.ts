import mongoose from 'mongoose';
import { IProduct, Product } from '../models/Product';
import { IUser } from '../models/User';

export interface ClientProduct {
  _id: string;
  id: number;
  legacyId: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  sizes: { size: string; stock: number }[];
  featured: boolean;
}

export function serializeProduct(doc: IProduct): ClientProduct {
  return {
    _id: String(doc._id),
    id: doc.legacyId,
    legacyId: doc.legacyId,
    name: doc.name,
    description: doc.description,
    price: doc.price,
    category: doc.category,
    image: doc.image,
    sizes: doc.sizes.map((s) => ({ size: s.size, stock: s.stock })),
    featured: doc.featured
  };
}

export async function findProductByIdentifier(identifier: string | number): Promise<IProduct | null> {
  if (typeof identifier === 'number' || /^\d+$/.test(String(identifier))) {
    return Product.findOne({ legacyId: Number(identifier) });
  }
  if (mongoose.Types.ObjectId.isValid(String(identifier))) {
    return Product.findById(identifier);
  }
  return null;
}

export function getDefaultSizeForProduct(product: IProduct): string {
  const inStock = product.sizes.find((s) => s.stock > 0);
  if (inStock) return inStock.size;
  return product.sizes[0]?.size || 'One Size';
}

export function getSizeStock(product: IProduct, size: string): number {
  const match = product.sizes.find((s) => s.size === size);
  return match ? match.stock : 0;
}

export interface GuestCartInput {
  id?: number | string;
  productId?: string;
  size?: string;
  quantity?: number;
}

export async function mergeGuestDataIntoUser(
  user: IUser,
  guestCart?: GuestCartInput[],
  guestWishlist?: (number | string)[]
): Promise<void> {
  let dirty = false;

  if (Array.isArray(guestCart) && guestCart.length > 0) {
    for (const raw of guestCart.slice(0, 50)) {
      const identifier = raw.productId || raw.id;
      if (!identifier) continue;
      const product = await findProductByIdentifier(identifier);
      if (!product) continue;

      const size = raw.size && product.sizes.some((s) => s.size === raw.size)
        ? raw.size
        : getDefaultSizeForProduct(product);
      const maxStock = getSizeStock(product, size);
      if (maxStock <= 0) continue;

      const qtyToAdd = Math.max(1, Math.min(20, Number(raw.quantity) || 1));
      const existing = user.cart.find(
        (item) => String(item.productId) === String(product._id) && item.size === size
      );

      if (existing) {
        existing.quantity = Math.min(maxStock, existing.quantity + qtyToAdd);
      } else {
        user.cart.push({
          productId: product._id as mongoose.Types.ObjectId,
          size,
          quantity: Math.min(maxStock, qtyToAdd)
        });
      }
      dirty = true;
    }
  }

  if (Array.isArray(guestWishlist) && guestWishlist.length > 0) {
    const existingSet = new Set(user.wishlist.map((id) => String(id)));
    for (const identifier of guestWishlist.slice(0, 50)) {
      const product = await findProductByIdentifier(identifier);
      if (!product) continue;
      const idStr = String(product._id);
      if (!existingSet.has(idStr)) {
        user.wishlist.push(product._id as mongoose.Types.ObjectId);
        existingSet.add(idStr);
        dirty = true;
      }
    }
  }

  if (dirty) {
    await user.save();
  }
}
