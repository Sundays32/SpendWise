
import mongoose from 'mongoose';

import { Category } from '../../models/category.model.js';
import { Expense } from '../../models/expense.model.js';
import { AppError } from '../../utils/app-errors.utils.js';

import type {
  CreateCategoryInput,
  UpdateCategoryInput,
} from './category.validation.js';

// Create Category
export const createCategory = async (
  userId: string,
  input: CreateCategoryInput
) => {
  try {
    const category = await Category.create({
      user: new mongoose.Types.ObjectId(userId),

      name: input.name,
      icon: input.icon,
      color: input.color,
      subcategories: input.subcategories,

      ...(input.description !== undefined && {
        description: input.description,
      }),

      ...(input.image !== undefined && {
        image: {
          url: input.image.url,
          publicId: input.image.publicId,
        },
      }),
    });

    return category;
  } catch (error: unknown) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      throw new AppError(
        409,
        'A category with this name already exists'
      );
    }

    throw error;
  }
};

// Get All Categories
export const getCategories = async (userId: string) => {
  return Category.find({
    user: userId,
  }).sort({
    createdAt: -1,
  });
};

// Get Single Category
export const getCategoryById = async (
  userId: string,
  categoryId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    throw new AppError(400, 'Invalid category ID');
  }

  const category = await Category.findOne({
    _id: categoryId,
    user: userId,
  });

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  return category;
};

// Update Category
export const updateCategory = async (
  userId: string,
  categoryId: string,
  input: UpdateCategoryInput
) => {
  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    throw new AppError(400, 'Invalid category ID');
  }

  try {
    const category = await Category.findOneAndUpdate(
      {
        _id: categoryId,
        user: userId,
      },
      {
        $set: input,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!category) {
      throw new AppError(404, 'Category not found');
    }

    return category;
  } catch (error: unknown) {
    if (error instanceof AppError) {
      throw error;
    }

    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      throw new AppError(
        409,
        'A category with this name already exists'
      );
    }

    throw error;
  }
};

// Delete Category
export const deleteCategory = async (
  userId: string,
  categoryId: string
) => {
  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    throw new AppError(400, 'Invalid category ID');
  }

  // Verify that the category belongs to the logged-in user.
  const category = await Category.findOne({
    _id: categoryId,
    user: userId,
  });

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  // Check whether expenses are associated with this category.
  const associatedExpenses = await Expense.countDocuments({
    user: userId,
    category: category._id,
  });

  if (associatedExpenses > 0) {
    throw new AppError(
      409,
      `Cannot delete this category because ${associatedExpenses} expense(s) are associated with it. Please reassign or delete those expenses first.`
    );
  }

  // Delete category only when no expenses are associated.
  await Category.deleteOne({
    _id: category._id,
    user: userId,
  });

  return category;
};
