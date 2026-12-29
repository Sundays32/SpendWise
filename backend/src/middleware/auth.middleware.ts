
import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import jwt, {
  type JwtPayload,
} from 'jsonwebtoken';

import { Types } from 'mongoose';

import { AppError } from '../utils/app-errors.utils.js';

// Extend Express Request with authenticated user ID.
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

// Authenticate User
export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;

    // Check Authorization Header
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError(
        401,
        'Authentication token is required'
      );
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      throw new AppError(
        401,
        'Invalid authentication token'
      );
    }

    // Validate JWT Secret
    const secret = process.env['JWT_SECRET'];

    if (
      !secret ||
      secret === 'your-long-random-secret-here'
    ) {
      throw new Error(
        'JWT_SECRET is not configured correctly'
      );
    }

    // Verify JWT
    let decoded: string | JwtPayload;

    try {
      decoded = jwt.verify(
        token,
        secret,
        {
          algorithms: ['HS256'],
        }
      );
    } catch {
      throw new AppError(
        401,
        'Invalid or expired authentication token'
      );
    }

    // Validate JWT Payload
    if (
      typeof decoded === 'string' ||
      typeof decoded.userId !== 'string' ||
      !Types.ObjectId.isValid(decoded.userId)
    ) {
      throw new AppError(
        401,
        'Invalid authentication token payload'
      );
    }

    // Attach authenticated user ID to request.
    req.userId = decoded.userId;

    next();
  } catch (error) {
    next(error);
  }
};
