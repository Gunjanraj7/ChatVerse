import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '4000', 10),
  mongoUri: process.env.MONGO_URI ?? '',
  geminiApiKey: process.env.GEMINI_API_KEY ?? '',
};

export function assertEnv(): void {
  const missing: string[] = [];
  if (!env.mongoUri) missing.push('MONGO_URI');
  if (!env.geminiApiKey) missing.push('GEMINI_API_KEY');
  if (missing.length > 0) {
    // Fail fast with clear message
    throw new Error(`Missing required env vars: ${missing.join(', ')}`);
  }
}


