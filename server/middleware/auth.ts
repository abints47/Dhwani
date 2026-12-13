import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env';

export const AUTH_COOKIE_NAME = 'dhwani_token';

export interface AuthRequest extends Request {
  userId?: string;
}

interface JwtPayload {
  sub: string;
}

export function setAuthCookie(res: Response, userId: string): void {
  const token = jwt.sign({ sub: userId }, ENV.JWT_SECRET, { expiresIn: '7d' });
  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: ENV.IS_PROD,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/'
  });
}

export function clearAuthCookie(res: Response): void {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    secure: ENV.IS_PROD,
    sameSite: 'lax',
    path: '/'
  });
}

function extractUserIdFromCookie(req: Request): string | null {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (!token || typeof token !== 'string') return null;
  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET) as JwtPayload;
    return decoded.sub || null;
  } catch {
    return null;
  }
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  const userId = extractUserIdFromCookie(req);
  if (!userId) {
    res.status(401).json({ error: 'Authentication required. Please log in.' });
    return;
  }
  req.userId = userId;
  next();
}

export function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction): void {
  const userId = extractUserIdFromCookie(req);
  if (userId) req.userId = userId;
  next();
}
