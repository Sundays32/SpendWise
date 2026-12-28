import 'dotenv/config';

import app from './app.js';
import { connectDatabase } from './config/database.js';
import * as dns from 'node:dns';

dns.setServers(['1.1.1.1', '1.0.0.1']);

const PORT = Number(process.env['PORT']) || 3000;

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB before starting the API server
    await connectDatabase();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`SpendWise API running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
};

void startServer();
