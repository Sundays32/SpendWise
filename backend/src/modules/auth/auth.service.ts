
import jwt, { type SignOptions } from 'jsonwebtoken';

import { User } from '../../models/user.model.js';

import {
  hashPassword,
  comparePassword,
} from '../../utils/password.util.js';

import { AppError } from '../../utils/app-errors.utils.js';

import type {
  RegisterInput,
  LoginInput,
} from './auth.validation.js';

import { env } from '../../config/env.js';

// Generate JWT Token
const generateToken = (userId: string): string => {
  const secret = env.JWT_SECRET;
  const expiresIn = env.JWT_EXPIRES_IN;

  if (!secret || secret === 'your-long-random-secret-here') {
    throw new Error('A valid JWT_SECRET must be configured');
  }

  // Accept values such as 15m, 30s, 2h, and 7d.
  if (!/^\d+[smhd]$/.test(expiresIn)) {
    throw new Error(
      'Invalid JWT_EXPIRES_IN configuration. Use values such as 15m, 2h, or 7d.'
    );
  }

  // The validated value is guaranteed to be a non-empty string.
  const options: SignOptions = {
    expiresIn: expiresIn as NonNullable<SignOptions['expiresIn']>,
    algorithm: 'HS256',
  };

  return jwt.sign(
    { userId },
    secret,
    options
  );
};

// Register User
export const registerUser = async (input: RegisterInput) => {
  const existingUser = await User.findOne({
    email: input.email,
  });

  if (existingUser) {
    throw new AppError(
      409,
      'An account with this email already exists'
    );
  }

  const hashedPassword = await hashPassword(input.password);

  try {
    const user = await User.create({
      name: input.name,
      email: input.email,
      password: hashedPassword,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user.id),
    };
  } catch (error: unknown) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      throw new AppError(
        409,
        'An account with this email already exists'
      );
    }

    throw error;
  }
};

// Login User
export const loginUser = async (input: LoginInput) => {
  const user = await User.findOne({
    email: input.email,
  }).select('+password');

  if (!user) {
    throw new AppError(
      401,
      'Invalid email or password'
    );
  }

  const isPasswordValid = await comparePassword(
    input.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new AppError(
      401,
      'Invalid email or password'
    );
  }

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    token: generateToken(user.id),
  };
};

// Get Current User
export const getCurrentUser = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError(
      401,
      'User account no longer exists'
    );
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
};
