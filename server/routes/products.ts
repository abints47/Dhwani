import { Router, Request, Response } from 'express';
import { Product } from '../models/Product';
import { findProductByIdentifier, serializeProduct } from '../utils/productHelper';

const router = Router();

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.get('/', async (req: Request, res: Response) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.toLowerCase() : '';
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const featured = req.query.featured === 'true';
    const sortParam = typeof req.query.sort === 'string' ? req.query.sort : '';

    const filter: Record<string, unknown> = {};
    if (category && ['men', 'women', 'accessories'].includes(category)) {
      filter.category = category;
    }
    if (featured) {
      filter.featured = true;
    }
    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ name: regex }, { description: regex }, { category: regex }];
    }

    let sortObj: Record<string, 1 | -1> = { legacyId: 1 };
    if (sortParam === 'price_asc') sortObj = { price: 1, legacyId: 1 };
    else if (sortParam === 'price_desc') sortObj = { price: -1, legacyId: 1 };
    else if (sortParam === 'newest') sortObj = { createdAt: -1 };

    const docs = await Product.find(filter).sort(sortObj);
    res.json({ products: docs.map(serializeProduct) });
  } catch (error) {
    console.error('List products error:', error);
    res.status(500).json({ error: 'Unable to load products.' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const doc = await findProductByIdentifier(String(req.params.id));
    if (!doc) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ product: serializeProduct(doc) });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Unable to load product.' });
  }
});

export default router;
