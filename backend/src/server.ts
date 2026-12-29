
import 'dotenv/config';

import * as dns from 'node:dns';

import app from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';

// DNS configuration for MongoDB Atlas connectivity.
dns.setServers(['1.1.1.1', '1.0.0.1']);

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      console.log(
        `SpendWise API running on port ${env.PORT}`
      );

      console.log(`Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
};

void startServer();
