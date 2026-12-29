
import { z } from 'zod';

// ==========================================
// Category Image Validation
// ==========================================

const categoryImageSchema = z.object({
  url: z.string().url('Invalid category image URL'),
  publicId: z.string().trim().min(1, 'Image public ID is required'),
});

// ==========================================
// Subcategory Validation
// ==========================================

const subcategorySchema = z
  .string()
  .trim()
  .min(2, 'Subcategory name must contain at least 2 characters')
  .max(50, 'Subcategory name cannot exceed 50 characters');

// ==========================================
// Create Category Validation
// ==========================================

export const createCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Category name must contain at least 2 characters')
    .max(50, 'Category name cannot exceed 50 characters'),

  description: z
    .string()
    .trim()
    .max(250, 'Description cannot exceed 250 characters')
    .optional(),

  icon: z
    .string()
    .trim()
    .min(1, 'Category icon is required')
    .max(50)
    .default('receipt'),

  color: z
    .string()
    .trim()
    .regex(
      /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,
      'Please provide a valid hex color'
    )
    .default('#A87945'),

  image: categoryImageSchema.optional(),

  subcategories: z
    .array(subcategorySchema)
    .max(30, 'A category cannot have more than 30 subcategories')
    .default([]),
});

// ==========================================
// Update Category Validation
// ==========================================

export const updateCategorySchema = createCategorySchema
  .omit({
    icon: true,
    color: true,
    subcategories: true,
  })
  .extend({
    icon: z.string().trim().min(1).max(50).optional(),

    color: z
      .string()
      .trim()
      .regex(
        /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,
        'Please provide a valid hex color'
      )
      .optional(),

    subcategories: z
      .array(subcategorySchema)
      .max(30, 'A category cannot have more than 30 subcategories')
      .optional(),
  })
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: 'At least one field must be provided for an update',
    }
  );

// ==========================================
// TypeScript Types
// ==========================================

export type CreateCategoryInput = z.infer<
  typeof createCategorySchema
>;

export type UpdateCategoryInput = z.infer<
  typeof updateCategorySchema
>;
