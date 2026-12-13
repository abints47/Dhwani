import crypto from 'crypto';
import { Router, Response } from 'express';
import Razorpay from 'razorpay';
import { z } from 'zod';
import { ENV } from '../config/env';
import { AuthRequest, requireAuth } from '../middleware/auth';
import { IOrderItem, Order } from '../models/Order';
import { IProduct, Product } from '../models/Product';
import { User } from '../models/User';
import { getSizeStock } from '../utils/productHelper';

const router = Router();
router.use(requireAuth);

export const FREE_SHIPPING_THRESHOLD = 1999;
export const STANDARD_SHIPPING_FEE = 99;

const shippingAddressSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,15}$/, 'Enter a valid phone number'),
  line1: z.string().trim().min(5, 'Street address is required').max(200),
  line2: z.string().trim().max(200).optional().default(''),
  city: z.string().trim().min(2, 'City is required').max(80),
  state: z.string().trim().min(2, 'State is required').max(80),
  postalCode: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9\s-]{4,10}$/, 'Enter a valid postal / PIN code'),
  country: z.string().trim().min(2).max(60).optional().default('India')
});

function isRealRazorpayConfigured(): boolean {
  const id = ENV.RAZORPAY_KEY_ID.trim();
  const secret = ENV.RAZORPAY_KEY_SECRET.trim();
  return (
    Boolean(id) &&
    Boolean(secret) &&
    id.startsWith('rzp_') &&
    id !== 'rzp_test_your_key_id' &&
    secret !== 'your_test_key_secret'
  );
}

function getRazorpayClient(): Razorpay | null {
  if (!isRealRazorpayConfigured()) return null;
  return new Razorpay({
    key_id: ENV.RAZORPAY_KEY_ID,
    key_secret: ENV.RAZORPAY_KEY_SECRET
  });
}

function getSigningSecret(provider: 'razorpay' | 'sandbox'): string {
  if (provider === 'razorpay' && isRealRazorpayConfigured()) {
    return ENV.RAZORPAY_KEY_SECRET;
  }
  return ENV.JWT_SECRET;
}

function generateOrderNumber(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `DHW-${year}-${suffix}`;
}

export function verifyRazorpaySignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  signature: string,
  secret: string
): boolean {
  const payload = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  const expectedBuf = Buffer.from(expected, 'utf8');
  const providedBuf = Buffer.from(signature, 'utf8');
  if (expectedBuf.length !== providedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({
      userId: req.userId,
      'payment.status': 'paid'
    }).sort({ createdAt: -1 });

    res.json({
      orders: orders.map((order) => ({
        id: String(order._id),
        orderNumber: order.orderNumber,
        items: order.items,
        shippingAddress: order.shippingAddress,
        subtotal: order.subtotal,
        shippingFee: order.shippingFee,
        totalAmount: order.totalAmount,
        orderStatus: order.orderStatus,
        paymentProvider: order.payment.provider,
        paymentStatus: order.payment.status,
        razorpayPaymentId: order.payment.razorpayPaymentId,
        createdAt: order.createdAt
      }))
    });
  } catch (error) {
    console.error('List orders error:', error);
    res.status(500).json({ error: 'Unable to load order history.' });
  }
});

router.post('/create-payment', async (req: AuthRequest, res: Response) => {
  try {
    const parsedAddress = shippingAddressSchema.safeParse(req.body?.shippingAddress);
    if (!parsedAddress.success) {
      res.status(400).json({
        error: parsedAddress.error.issues[0]?.message || 'Please complete your shipping address.'
      });
      return;
    }

    const user = await User.findById(req.userId).populate('cart.productId');
    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    if (user.cart.length === 0) {
      res.status(400).json({ error: 'Your cart is empty.' });
      return;
    }

    const orderItems: IOrderItem[] = [];
    let subtotal = 0;

    for (const entry of user.cart) {
      const product = entry.productId as unknown as IProduct | null;
      if (!product || !product._id) {
        res.status(400).json({ error: 'One of the products in your cart is no longer available.' });
        return;
      }

      const available = getSizeStock(product, entry.size);
      if (available < entry.quantity) {
        res.status(409).json({
          error: `Only ${available} left in stock for ${product.name} (Size ${entry.size}).`
        });
        return;
      }

      subtotal += product.price * entry.quantity;
      orderItems.push({
        productId: product._id as IOrderItem['productId'],
        legacyId: product.legacyId,
        name: product.name,
        price: product.price,
        image: product.image,
        size: entry.size,
        quantity: entry.quantity
      });
    }

    const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const totalAmount = subtotal + shippingFee;
    const amountPaise = Math.round(totalAmount * 100);
    const orderNumber = generateOrderNumber();

    const razorpay = getRazorpayClient();
    let provider: 'razorpay' | 'sandbox' = 'sandbox';
    let gatewayOrderId = `order_sim_${crypto.randomBytes(6).toString('hex')}`;

    if (razorpay) {
      const rzpOrder = await razorpay.orders.create({
        amount: amountPaise,
        currency: 'INR',
        receipt: orderNumber,
        notes: {
          userId: String(user._id),
          orderNumber
        }
      });
      provider = 'razorpay';
      gatewayOrderId = rzpOrder.id;
    }

    const order = await Order.create({
      orderNumber,
      userId: user._id,
      items: orderItems,
      shippingAddress: parsedAddress.data,
      subtotal,
      shippingFee,
      totalAmount,
      payment: {
        provider,
        razorpayOrderId: gatewayOrderId,
        status: 'pending'
      },
      orderStatus: 'processing'
    });

    res.status(201).json({
      mode: provider,
      orderId: String(order._id),
      orderNumber: order.orderNumber,
      razorpayOrderId: gatewayOrderId,
      amount: amountPaise,
      totalAmount,
      currency: 'INR',
      keyId: provider === 'razorpay' ? ENV.RAZORPAY_KEY_ID : undefined,
      prefill: {
        name: parsedAddress.data.fullName,
        email: user.email,
        contact: parsedAddress.data.phone
      }
    });
  } catch (error) {
    console.error('Create payment order error:', error);
    res.status(500).json({ error: 'Unable to initiate checkout right now.' });
  }
});

const sandboxAuthorizeSchema = z.object({
  orderId: z.string().min(1),
  method: z.enum(['upi', 'card', 'netbanking']),
  upiId: z.string().trim().optional(),
  cardNumber: z.string().trim().optional(),
  bankName: z.string().trim().optional()
});

router.post('/sandbox-authorize', async (req: AuthRequest, res: Response) => {
  try {
    const parsed = sandboxAuthorizeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid payment method details.' });
      return;
    }

    const { orderId, method, upiId, cardNumber, bankName } = parsed.data;
    const order = await Order.findOne({ _id: orderId, userId: req.userId });

    if (!order || order.payment.provider !== 'sandbox') {
      res.status(404).json({ error: 'Sandbox order not found.' });
      return;
    }

    if (order.payment.status === 'paid') {
      res.status(409).json({ error: 'Order is already paid.' });
      return;
    }

    if (method === 'upi') {
      const normalizedUpi = (upiId || '').toLowerCase();
      if (!/^[\w.-]{2,}@[a-z]{2,}$/i.test(normalizedUpi)) {
        res.status(400).json({ error: 'Enter a valid UPI ID (e.g. success@dhwani).' });
        return;
      }
      if (normalizedUpi.startsWith('fail')) {
        res.status(402).json({ error: 'Simulated UPI decline: transaction rejected by test bank.' });
        return;
      }
    } else if (method === 'card') {
      const digits = (cardNumber || '').replace(/\s+/g, '');
      if (!/^\d{13,19}$/.test(digits)) {
        res.status(400).json({ error: 'Enter a valid 16-digit test card number.' });
        return;
      }
      if (digits.endsWith('0000')) {
        res.status(402).json({ error: 'Simulated card decline: insufficient test funds.' });
        return;
      }
    } else if (method === 'netbanking') {
      if (!bankName) {
        res.status(400).json({ error: 'Please select a bank.' });
        return;
      }
    }

    const paymentId = `pay_sim_${crypto.randomBytes(6).toString('hex')}`;
    const signature = crypto
      .createHmac('sha256', getSigningSecret('sandbox'))
      .update(`${order.payment.razorpayOrderId}|${paymentId}`)
      .digest('hex');

    res.json({
      razorpay_order_id: order.payment.razorpayOrderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature
    });
  } catch (error) {
    console.error('Sandbox authorize error:', error);
    res.status(500).json({ error: 'Unable to authorize sandbox payment.' });
  }
});

const verifySchema = z.object({
  orderId: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1)
});

router.post('/verify-payment', async (req: AuthRequest, res: Response) => {
  try {
    const parsed = verifySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Missing payment verification details.' });
      return;
    }

    const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;

    const order = await Order.findOne({ _id: orderId, userId: req.userId });
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }

    if (order.payment.status === 'paid') {
      res.json({ success: true, orderNumber: order.orderNumber });
      return;
    }

    if (order.payment.razorpayOrderId !== razorpay_order_id) {
      res.status(400).json({ error: 'Order ID mismatch.' });
      return;
    }

    const secret = getSigningSecret(order.payment.provider);
    const isValid = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      secret
    );

    if (!isValid) {
      order.payment.status = 'failed';
      await order.save();
      res.status(400).json({ error: 'Invalid payment signature.' });
      return;
    }

    // Atomically decrement stock for each ordered size.
    for (const item of order.items) {
      await Product.updateOne(
        {
          _id: item.productId,
          sizes: { $elemMatch: { size: item.size, stock: { $gte: item.quantity } } }
        },
        { $inc: { 'sizes.$.stock': -item.quantity } }
      );
    }

    order.payment.status = 'paid';
    order.payment.razorpayPaymentId = razorpay_payment_id;
    order.payment.razorpaySignature = razorpay_signature;
    order.orderStatus = 'confirmed';
    await order.save();

    await User.findByIdAndUpdate(req.userId, { $set: { cart: [] } });

    res.json({
      success: true,
      orderNumber: order.orderNumber
    });
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ error: 'Payment verification failed.' });
  }
});

export default router;
