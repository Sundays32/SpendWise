
import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from './category.service.js';

import {
  createCategorySchema,
  updateCategorySchema,
} from './category.validation.js';

import { AppError } from '../../utils/app-errors.utils.js';

// Get authenticated user ID
const getAuthenticatedUserId = (req: Request): string => {
  if (!req.userId) {
    throw new AppError(
      401,
      'Authentication is required'
    );
  }

  return req.userId;
};

// Create Category
export const createCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);

    const validation = createCategorySchema.safeParse(
      req.body
    );

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const category = await createCategory(
      userId,
      validation.data
    );

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: {
        category,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get All Categories
export const getCategoriesController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);

    const categories = await getCategories(userId);

    res.status(200).json({
      success: true,
      message: 'Categories retrieved successfully',
      data: {
        categories,
        count: categories.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Category
export const getCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);
    const categoryId = req.params['id'];

    if (typeof categoryId !== 'string') {
      throw new AppError(400, 'Invalid category ID');
    }

    const category = await getCategoryById(
      userId,
      categoryId
    );

    res.status(200).json({
      success: true,
      message: 'Category retrieved successfully',
      data: {
        category,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update Category
export const updateCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);
    const categoryId = req.params['id'];

    if (typeof categoryId !== 'string') {
      throw new AppError(400, 'Invalid category ID');
    }

    const validation = updateCategorySchema.safeParse(
      req.body
    );

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const category = await updateCategory(
      userId,
      categoryId,
      validation.data
    );

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: {
        category,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete Category
export const deleteCategoryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = getAuthenticatedUserId(req);
    const categoryId = req.params['id'];

    if (typeof categoryId !== 'string') {
      throw new AppError(400, 'Invalid category ID');
    }

    await deleteCategory(userId, categoryId);

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
