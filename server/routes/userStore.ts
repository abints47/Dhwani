import { Router, Response } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { AuthRequest, requireAuth } from '../middleware/auth';
import { IProduct } from '../models/Product';
import { User } from '../models/User';
import {
  findProductByIdentifier,
  getDefaultSizeForProduct,
  getSizeStock,
  mergeGuestDataIntoUser,
  serializeProduct
} from '../utils/productHelper';

const router = Router();
router.use(requireAuth);

async function getFormattedUserStore(userId: string) {
  const user = await User.findById(userId)
    .populate('cart.productId')
    .populate('wishlist');

  if (!user) return null;

  const cartItems = user.cart
    .map((entry) => {
      const product = entry.productId as unknown as IProduct | null;
      if (!product || !product._id) return null;
      const maxStock = getSizeStock(product, entry.size);
      return {
        id: product.legacyId,
        productId: String(product._id),
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        size: entry.size,
        quantity: entry.quantity,
        maxStock
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const wishlistItems = (user.wishlist as unknown as IProduct[])
    .filter((p) => p && p._id)
    .map(serializeProduct);

  return { cart: cartItems, wishlist: wishlistItems };
}

const cartAddSchema = z.object({
  productId: z.union([z.string(), z.number()]),
  size: z.string().trim().optional(),
  quantity: z.number().int().min(1).max(20).optional()
});

const cartUpdateSchema = z.object({
  productId: z.union([z.string(), z.number()]),
  size: z.string().trim().min(1),
  quantity: z.number().int().min(0).max(20)
});

router.get('/cart', async (req: AuthRequest, res: Response) => {
  try {
    const store = await getFormattedUserStore(req.userId!);
    if (!store) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    res.json({ items: store.cart });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ error: 'Unable to load cart.' });
  }
});

router.post('/cart', async (req: AuthRequest, res: Response) => {
  try {
    const parsed = cartAddSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid cart item payload.' });
      return;
    }

    const user = await User.findById(req.userId);
    const product = await findProductByIdentifier(parsed.data.productId);
    if (!user || !product) {
      res.status(404).json({ error: 'Product or user not found.' });
      return;
    }

    const size = parsed.data.size && product.sizes.some((s) => s.size === parsed.data.size)
      ? parsed.data.size
      : getDefaultSizeForProduct(product);

    const stock = getSizeStock(product, size);
    if (stock <= 0) {
      res.status(409).json({ error: `Size ${size} is currently out of stock.` });
      return;
    }

    const qtyToAdd = parsed.data.quantity || 1;
    const existing = user.cart.find(
      (item) => String(item.productId) === String(product._id) && item.size === size
    );

    if (existing) {
      existing.quantity = Math.min(stock, existing.quantity + qtyToAdd);
    } else {
      user.cart.push({
        productId: product._id as mongoose.Types.ObjectId,
        size,
        quantity: Math.min(stock, qtyToAdd)
      });
    }

    await user.save();
    const store = await getFormattedUserStore(req.userId!);
    res.json({ items: store?.cart || [] });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Unable to update cart.' });
  }
});

router.patch('/cart/item', async (req: AuthRequest, res: Response) => {
  try {
    const parsed = cartUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid cart update payload.' });
      return;
    }

    const user = await User.findById(req.userId);
    const product = await findProductByIdentifier(parsed.data.productId);
    if (!user || !product) {
      res.status(404).json({ error: 'Product or user not found.' });
      return;
    }

    const { size, quantity } = parsed.data;
    const index = user.cart.findIndex(
      (item) => String(item.productId) === String(product._id) && item.size === size
    );

    if (index === -1) {
      res.status(404).json({ error: 'Item not found in cart.' });
      return;
    }

    if (quantity <= 0) {
      user.cart.splice(index, 1);
    } else {
      const stock = getSizeStock(product, size);
      if (stock <= 0) {
        user.cart.splice(index, 1);
      } else {
        user.cart[index].quantity = Math.min(stock, quantity);
      }
    }

    await user.save();
    const store = await getFormattedUserStore(req.userId!);
    res.json({ items: store?.cart || [] });
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({ error: 'Unable to update quantity.' });
  }
});

router.delete('/cart/:productId', async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId);
    const product = await findProductByIdentifier(String(req.params.productId));
    if (!user || !product) {
      res.status(404).json({ error: 'Item not found.' });
      return;
    }

    const size = typeof req.query.size === 'string' ? req.query.size : '';
    user.cart = user.cart.filter((item) => {
      const sameProduct = String(item.productId) === String(product._id);
      if (!sameProduct) return true;
      return size ? item.size !== size : false;
    });

    await user.save();
    const store = await getFormattedUserStore(req.userId!);
    res.json({ items: store?.cart || [] });
  } catch (error) {
    console.error('Remove cart item error:', error);
    res.status(500).json({ error: 'Unable to remove item.' });
  }
});

router.delete('/cart', async (req: AuthRequest, res: Response) => {
  try {
    await User.findByIdAndUpdate(req.userId, { $set: { cart: [] } });
    res.json({ items: [] });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ error: 'Unable to clear cart.' });
  }
});

router.get('/wishlist', async (req: AuthRequest, res: Response) => {
  try {
    const store = await getFormattedUserStore(req.userId!);
    if (!store) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    res.json({ items: store.wishlist });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({ error: 'Unable to load wishlist.' });
  }
});

router.post('/wishlist/toggle', async (req: AuthRequest, res: Response) => {
  try {
    const productId = req.body?.productId;
    if (!productId) {
      res.status(400).json({ error: 'productId is required.' });
      return;
    }

    const user = await User.findById(req.userId);
    const product = await findProductByIdentifier(productId);
    if (!user || !product) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    const idx = user.wishlist.findIndex((id) => String(id) === String(product._id));
    let saved = false;
    if (idx >= 0) {
      user.wishlist.splice(idx, 1);
    } else {
      user.wishlist.push(product._id as mongoose.Types.ObjectId);
      saved = true;
    }

    await user.save();
    const store = await getFormattedUserStore(req.userId!);
    res.json({ items: store?.wishlist || [], saved });
  } catch (error) {
    console.error('Toggle wishlist error:', error);
    res.status(500).json({ error: 'Unable to update wishlist.' });
  }
});

router.delete('/wishlist', async (req: AuthRequest, res: Response) => {
  try {
    await User.findByIdAndUpdate(req.userId, { $set: { wishlist: [] } });
    res.json({ items: [] });
  } catch (error) {
    console.error('Clear wishlist error:', error);
    res.status(500).json({ error: 'Unable to clear wishlist.' });
  }
});

router.post('/store/merge', async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    await mergeGuestDataIntoUser(user, req.body?.guestCart, req.body?.guestWishlist);
    const store = await getFormattedUserStore(req.userId!);
    res.json(store || { cart: [], wishlist: [] });
  } catch (error) {
    console.error('Merge store error:', error);
    res.status(500).json({ error: 'Unable to sync guest items.' });
  }
});

export default router;
