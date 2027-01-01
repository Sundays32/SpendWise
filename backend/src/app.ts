
import express, {
  type ErrorRequestHandler,
} from 'express';

import type { Error as MongooseError } from 'mongoose';

import cors from 'cors';
import helmet from 'helmet';

import authRoutes from './modules/auth/auth.routes.js';
import categoryRoutes from './modules/categories/category.routes.js';
import expenseRoutes from './modules/expenses/expense.routes.js';
import reportRoutes from './modules/reports/report.routes.js';

import {
  apiRateLimiter,
} from './middleware/rate-limit.middleware.js';

import { AppError } from './utils/app-errors.utils.js';

import { env } from './config/env.js';

const app = express();
app.set('trust proxy', 1);

// Security Middleware
app.use(helmet());

const allowedOrigins = [
  env.CLIENT_ORIGIN,
  'http://localhost:4200',
  // 'https://sundays32.github.io'
];

app.use(
  cors({
    origin: allowedOrigins,
  })
);

// Request Middleware
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'SpendWise API is healthy',
    timestamp: new Date().toISOString(),
  });
});

// Apply general API rate limiting.
app.use('/api/v1', apiRateLimiter);

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/expenses', expenseRoutes);
app.use('/api/v1/reports', reportRoutes);

// Not Found Handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
  });
});

// Global Error Handler
const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _req,
  res,
  next
) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  // Custom Application Errors
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
    return;
  }

  // Mongoose Validation Errors
  if (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    error.name === 'ValidationError'
  ) {
    const mongooseError = error as MongooseError.ValidationError;

    const errors = Object.values(mongooseError.errors).map(
      (item) => item.message
    );

    res.status(400).json({
      success: false,
      message: 'Database validation failed',
      errors,
    });
    return;
  }

  // Duplicate MongoDB Records
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 11000
  ) {
    res.status(409).json({
      success: false,
      message: 'A record with this information already exists',
    });
    return;
  }

  // Invalid MongoDB ObjectId
  if (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    error.name === 'CastError'
  ) {
    res.status(400).json({
      success: false,
      message: 'Invalid resource ID',
    });
    return;
  }

  // JWT Errors
  if (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    (
      error.name === 'JsonWebTokenError' ||
      error.name === 'TokenExpiredError'
    )
  ) {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token',
    });
    return;
  }

  // Unexpected Errors
  console.error('Unexpected API Error:', error);

  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
};

app.use(errorHandler);

export default app;
