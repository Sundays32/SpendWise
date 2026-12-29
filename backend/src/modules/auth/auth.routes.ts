
import { Router } from 'express';

import {
  register,
  login,
  getMe,
} from './auth.controller.js';

import { authenticate } from '../../middleware/auth.middleware.js';

import {
  authRateLimiter,
} from '../../middleware/rate-limit.middleware.js';

const router = Router();

// Public routes with authentication rate limiting
router.post('/register', authRateLimiter, register);
router.post('/login', authRateLimiter, login);

// Protected route
router.get('/me', authenticate, getMe);

export default router;
