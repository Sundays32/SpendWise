
import mongoose from 'mongoose';

import { Category } from '../../models/category.model.js';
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

  const updateData = {
    ...(input.name !== undefined && {
      name: input.name,
    }),

    ...(input.description !== undefined && {
      description: input.description,
    }),

    ...(input.icon !== undefined && {
      icon: input.icon,
    }),

    ...(input.color !== undefined && {
      color: input.color,
    }),

    ...(input.image !== undefined && {
      image: {
        url: input.image.url,
        publicId: input.image.publicId,
      },
    }),

    ...(input.subcategories !== undefined && {
      subcategories: input.subcategories,
    }),
  };

  try {
    const category = await Category.findOneAndUpdate(
      {
        _id: categoryId,
        user: userId,
      },
      {
        $set: updateData,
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

  const category = await Category.findOneAndDelete({
    _id: categoryId,
    user: userId,
  });

  if (!category) {
    throw new AppError(404, 'Category not found');
  }

  return category;
};
