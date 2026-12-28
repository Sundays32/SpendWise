
import express, {
  type ErrorRequestHandler,
} from 'express';
import cors from 'cors';
import helmet from 'helmet';

import authRoutes from './modules/auth/auth.routes.js';

const app = express();

// --------------------------------------------------
// Security middleware
// --------------------------------------------------

app.use(helmet());

app.use(
  cors({
    origin: process.env['CLIENT_ORIGIN'] || 'http://localhost:4200',
    credentials: true,
  })
);

// --------------------------------------------------
// Request middleware
// --------------------------------------------------

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// --------------------------------------------------
// Health check
// --------------------------------------------------

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'SpendWise API is healthy',
    timestamp: new Date().toISOString(),
  });
});

// --------------------------------------------------
// API routes
// --------------------------------------------------

app.use('/api/v1/auth', authRoutes);

// --------------------------------------------------
// Not found handler
// --------------------------------------------------

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
  });
});

// --------------------------------------------------
// Global error handler
// --------------------------------------------------

const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  next
) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  console.error('API Error:', error);

  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
};

app.use(errorHandler);

export default app;
