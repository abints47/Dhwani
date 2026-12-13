import mongoose from 'mongoose';
import { assertRequiredEnv } from './config/env';
import { connectDB } from './config/db';
import { Product } from './models/Product';
import { CATALOG_SEED } from './data/catalog';

async function seed(): Promise<void> {
  assertRequiredEnv();
  await connectDB();

  for (const item of CATALOG_SEED) {
    await Product.findOneAndUpdate(
      { legacyId: item.legacyId },
      { $set: item },
      { upsert: true, new: true, runValidators: true }
    );
  }

  const total = await Product.countDocuments();
  console.log(`Seeded ${CATALOG_SEED.length} catalog items. Total products in DB: ${total}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
