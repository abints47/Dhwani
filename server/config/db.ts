import mongoose from 'mongoose';
import { ENV } from './env';

export async function connectDB(): Promise<void> {
  if (!ENV.MONGODB_URI) {
    throw new Error('MONGODB_URI is not configured in .env');
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(ENV.MONGODB_URI);
  console.log('Connected to MongoDB');
}
