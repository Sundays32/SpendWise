
import { z } from 'zod';

// Expense Category ID Validation
const categoryIdSchema = z
  .string()
  .regex(
    /^[0-9a-fA-F]{24}$/,
    'Invalid category ID'
  );

// Payment Method Validation
const paymentMethodSchema = z.enum([
  'cash',
  'card',
  'upi',
  'bank_transfer',
  'other',
]);

// Create Expense Validation
export const createExpenseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Expense title must contain at least 2 characters')
    .max(100, 'Expense title cannot exceed 100 characters'),

  amount: z
    .number()
    .positive('Expense amount must be greater than zero')
    .finite('Expense amount must be a valid number'),

  category: categoryIdSchema,

  subcategory: z
    .string()
    .trim()
    .min(2, 'Subcategory must contain at least 2 characters')
    .max(50, 'Subcategory cannot exceed 50 characters')
    .optional(),

  date: z
    .string()
    .datetime({
      message: 'Please provide a valid ISO date',
    })
    .optional(),

  notes: z
    .string()
    .trim()
    .max(500, 'Notes cannot exceed 500 characters')
    .optional(),

  paymentMethod: paymentMethodSchema.default('other'),
});

// Update Expense Validation
export const updateExpenseSchema = createExpenseSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: 'At least one field must be provided for an update',
    }
  );

// TypeScript Types
export type CreateExpenseInput = z.infer<
  typeof createExpenseSchema
>;

export type UpdateExpenseInput = z.infer<
  typeof updateExpenseSchema
>;
