import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import path from 'path';
import { assertRequiredEnv, ENV } from './config/env';
import { connectDB } from './config/db';
import authRoutes from './routes/auth';
import productRoutes from './routes/products';
import userStoreRoutes from './routes/userStore';
import orderRoutes from './routes/orders';

export function createApp() {
  const app = express();
  const rootDir = process.cwd();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false
    })
  );
  app.use(express.json({ limit: '100kb' }));
  app.use(cookieParser());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'dhwani-store', mode: ENV.NODE_ENV });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api', userStoreRoutes);
  app.use('/api/orders', orderRoutes);

  // Serve only public storefront directories (never expose server/, .env, or package.json).
  app.use('/assets', express.static(path.join(rootDir, 'assets')));
  app.use('/dist', express.static(path.join(rootDir, 'dist')));
  app.use('/pages', express.static(path.join(rootDir, 'pages')));

  app.get(['/', '/index.html'], (_req, res) => {
    res.sendFile(path.join(rootDir, 'index.html'));
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  return app;
}

async function startServer(): Promise<void> {
  assertRequiredEnv();
  await connectDB();

  const app = createApp();
  app.listen(ENV.PORT, () => {
    console.log(`Dhwani server running at http://localhost:${ENV.PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
