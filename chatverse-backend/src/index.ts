import express from 'express';
import cors from 'cors';
import { env, assertEnv } from './config/env';
import { connectToDatabase } from './config/db';
import chatRoutes from './routes/chatRoutes';

async function bootstrap(): Promise<void> {
  assertEnv();
  await connectToDatabase();

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api', chatRoutes);

  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', err);
  process.exit(1);
});


