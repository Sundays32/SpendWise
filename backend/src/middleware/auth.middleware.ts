
import type { Request, Response, NextFunction } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';

import { AppError } from '../utils/app-errors.utils.js';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    // Get the Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError(
        401,
        'Authentication token is required'
      );
    }

    // Extract the JWT
    const token = authHeader.split(' ')[1];

    if (!token) {
      throw new AppError(
        401,
        'Invalid authentication token'
      );
    }

    // Get JWT secret
    const secret = process.env['JWT_SECRET'];

    if (!secret) {
      throw new Error('JWT_SECRET is not configured');
    }

    // Verify JWT
    let decoded: string | JwtPayload;

    try {
      decoded = jwt.verify(token, secret);
    } catch {
      throw new AppError(
        401,
        'Invalid or expired authentication token'
      );
    }

    // Validate token payload
    if (
      typeof decoded === 'string' ||
      typeof decoded.userId !== 'string' ||
      !decoded.userId
    ) {
      throw new AppError(
        401,
        'Invalid authentication token payload'
      );
    }

    // Attach authenticated user ID to request
    req.userId = decoded.userId;

    next();
  } catch (error) {
    next(error);
  }
};
