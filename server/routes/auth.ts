import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { User } from '../models/User';
import { AuthRequest, clearAuthCookie, requireAuth, setAuthCookie } from '../middleware/auth';
import { mergeGuestDataIntoUser } from '../utils/productHelper';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again in 15 minutes.' }
});

const guestCartItemSchema = z.object({
  id: z.union([z.number(), z.string()]).optional(),
  productId: z.string().optional(),
  size: z.string().optional(),
  quantity: z.number().optional()
});

const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100)
    .regex(/[A-Za-z]/, 'Password must include at least one letter')
    .regex(/\d/, 'Password must include at least one number'),
  guestCart: z.array(guestCartItemSchema).optional(),
  guestWishlist: z.array(z.union([z.number(), z.string()])).optional()
});

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
  guestCart: z.array(guestCartItemSchema).optional(),
  guestWishlist: z.array(z.union([z.number(), z.string()])).optional()
});

router.post('/signup', authLimiter, async (req: Request, res: Response) => {
  try {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid input' });
      return;
    }

    const { name, email, password, guestCart, guestWishlist } = parsed.data;

    const existing = await User.findOne({ email });
    if (existing) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash });

    await mergeGuestDataIntoUser(user, guestCart, guestWishlist);
    setAuthCookie(res, String(user._id));

    res.status(201).json({
      user: { id: String(user._id), name: user.name, email: user.email }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Unable to create account right now.' });
  }
});

router.post('/login', authLimiter, async (req: Request, res: Response) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid credentials' });
      return;
    }

    const { email, password, guestCart, guestWishlist } = parsed.data;
    const user = await User.findOne({ email }).select('+passwordHash');

    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    await mergeGuestDataIntoUser(user, guestCart, guestWishlist);
    setAuthCookie(res, String(user._id));

    res.json({
      user: { id: String(user._id), name: user.name, email: user.email }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Unable to sign in right now.' });
  }
});

router.post('/logout', (_req: Request, res: Response) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

router.get('/me', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select('name email createdAt');
    if (!user) {
      clearAuthCookie(res);
      res.status(401).json({ error: 'Session expired. Please log in again.' });
      return;
    }
    res.json({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Auth me error:', error);
    res.status(500).json({ error: 'Failed to load profile.' });
  }
});

export default router;
