
import type { Request, Response, NextFunction } from 'express';

import {
  registerUser,
  loginUser,
  getCurrentUser,
} from './auth.service.js';

import {
  registerSchema,
  loginSchema,
} from './auth.validation.js';

import { AppError } from '../../utils/app-errors.utils.js';

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const result = await registerUser(validation.data);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const result = await loginUser(validation.data);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.userId) {
      throw new AppError(
        401,
        'Authentication is required'
      );
    }

    const user = await getCurrentUser(req.userId);

    res.status(200).json({
      success: true,
      message: 'Authenticated user retrieved successfully',
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};
