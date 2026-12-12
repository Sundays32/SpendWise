import 'dotenv/config';

import * as dns from 'node:dns';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { connectDatabase } from './config/database.js';

// Use Cloudflare DNS for Node.js DNS resolution
dns.setServers(['1.1.1.1', '1.0.0.1']);

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:4200'
}));

app.use(express.json());

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'SpendWise API is running'
  });
});

const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`SpendWise API running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
}

startServer();