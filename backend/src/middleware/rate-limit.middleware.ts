
import { rateLimit } from 'express-rate-limit';

// General API Rate Limiter
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 100,

  standardHeaders: 'draft-8',
  legacyHeaders: false,

  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});

// Authentication Rate Limiter
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 10,

  standardHeaders: 'draft-8',
  legacyHeaders: false,

  skipSuccessfulRequests: false,

  message: {
    success: false,
    message:
      'Too many authentication attempts. Please try again after 15 minutes.',
  },
});
